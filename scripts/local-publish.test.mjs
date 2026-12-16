import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createStore, atomicJson } from './local-store.mjs';
import { publicationPlan, createPublisher } from './local-publish.mjs';
function fixture(options={}) {
 const root=mkdtempSync(path.join(os.tmpdir(),'ishema-publish-'));mkdirSync(path.join(root,'src/data'),{recursive:true});
 atomicJson(path.join(root,'src/data/site-content.json'),JSON.parse(readFileSync('src/data/site-content.json','utf8')));
 const store=createStore(root);const calls=[];let head='a'.repeat(40);let staged=[];let ahead=0;let dirty='';let failPush=options.failPush??false;let failBuild=options.failBuild??false;
 const runGit=async args=>{calls.push(args);
  const command=args.join(' ');
  if(command==='rev-parse --show-toplevel')return root;
  if(command==='symbolic-ref --short HEAD')return 'main';
  if(command==='config --get branch.main.remote')return 'origin';
  if(command==='config --get branch.main.merge')return 'refs/heads/main';
  if(command==='remote get-url --push origin')return options.remote??'https://github.com/owner/ishema.git';
  if(args[0]==='ls-files')return options.trackedPrivate?'data/private.json':'';
  if(command==='diff --cached --name-only')return options.stagedUnrelated?'README.md':staged.join('\n');
  if(args[0]==='status')return options.unrelated?' M README.md':dirty;
  if(command==='rev-parse HEAD')return head;
  if(args[0]==='rev-list')return `${ahead}\t${options.behind??0}`;
  if(args[0]==='add'){staged=args.slice(2);return '';}
  if(args[0]==='commit'){head='b'.repeat(40);ahead=1;staged=[];dirty='';return '';}
  if(args[0]==='push'){if(failPush)throw new Error('Secret helper failure');ahead=0;return '';}
  return '';
 };
 const publisher=createPublisher({root,store,runGit,build:async()=>{dirty=' M src/data/site-content.json';if(failBuild)throw new Error('Build failure');}});
 return {root,store,calls,publisher,change(){const c=store.read();c.pages['/about'].text['Our story']='Approved new words';store.write(c);},confirm(){return {confirm:true,digest:publicationPlan(root,store).digest};},setPushFailure(v){failPush=v;},setBuildFailure(v){failBuild=v;},close(){rmSync(root,{recursive:true,force:true});}};
}
test('unchanged content produces no commit, build, or push',async()=>{const f=fixture();try{const r=await f.publisher.publish(f.confirm());assert.equal(r.pushed,false);assert.equal(f.calls.some(a=>['add','commit','push'].includes(a[0])),false);}finally{f.close();}});
test('explicit confirmation is mandatory before any Git action',async()=>{const f=fixture();try{await assert.rejects(()=>f.publisher.publish({confirm:false,digest:f.confirm().digest}));assert.equal(f.calls.length,0);}finally{f.close();}});
test('confirmation is bound to the approved content',async()=>{const f=fixture();try{const old=f.confirm();f.change();await assert.rejects(()=>f.publisher.publish(old),/Content changed/);assert.equal(f.calls.length,0);}finally{f.close();}});
test('publication contains no draft content or private fields, including draft page overrides',()=>{const f=fixture();try{const c=f.store.read();c.stories[0].is_published=false;c.events[0].is_published=false;c.pages[`/stories/${c.stories[0].slug}`]={text:{secret:'DRAFT_ONLY'},images:{}};c.contacts=[{message:'PRIVATE_ONLY'}];f.store.write(c);const p=publicationPlan(f.root,f.store);assert.equal(p.content.stories.length,c.stories.length-1);assert.equal(p.content.events.length,c.events.length-1);assert.equal(p.snapshot.includes('DRAFT_ONLY'),false);assert.equal(p.snapshot.includes('PRIVATE_ONLY'),false);assert.equal('account' in p.content,false);}finally{f.close();}});
test('referenced images and PDFs are copied with stable production URLs; orphan uploads stay private',async()=>{const f=fixture();try{const c=f.store.read();mkdirSync(path.join(f.store.directory,'media'));writeFileSync(path.join(f.store.directory,'media','image.png'),Buffer.from([137,80,78,71,13,10,26,10]));writeFileSync(path.join(f.store.directory,'media','document.pdf'),'%PDF-1.4');writeFileSync(path.join(f.store.directory,'media','unused.pdf'),'%PDF-1.4 PRIVATE');c.pages['/about'].images['main>svg']='/media/image.png';c.resources[0].file_url='/media/document.pdf';f.store.write(c);const r=await f.publisher.publish(f.confirm());assert.equal(r.pushed,true);assert.equal(existsSync(path.join(f.root,'public/media/image.png')),true);assert.equal(existsSync(path.join(f.root,'public/media/document.pdf')),true);assert.equal(existsSync(path.join(f.root,'public/media/unused.pdf')),false);const publicSeed=JSON.parse(readFileSync(path.join(f.root,'src/data/site-content.json'),'utf8'));assert.equal(publicSeed.resources[0].file_url,'/media/document.pdf');const staged=f.calls.find(a=>a[0]==='add').slice(2);assert.deepEqual(staged.sort(),['src/data/site-content.json','public/media/image.png','public/media/document.pdf'].sort());assert.equal(f.calls.filter(a=>a[0]==='commit').length,1);}finally{f.close();}});
test('missing media aborts without modifying local edits or the seed',()=>{const f=fixture();try{const seed=readFileSync(path.join(f.root,'src/data/site-content.json'));const c=f.store.read();c.resources[0].file_url='/media/missing.pdf';f.store.write(c);assert.throws(()=>publicationPlan(f.root,f.store),/missing/);assert.deepEqual(readFileSync(path.join(f.root,'src/data/site-content.json')),seed);assert.equal(f.store.read().resources[0].file_url,'/media/missing.pdf');}finally{f.close();}});
for(const [name,options,pattern] of [['tracked private records',{trackedPrivate:true},/Private root/],['unrelated staged files',{stagedUnrelated:true},/Other changes/],['unrelated working files',{unrelated:true},/Unrelated/],['non-GitHub remote',{remote:'https://other.example/repo.git'},/Publishing needs/],['remote changes',{behind:1},/GitHub has/]])test(`publication refuses ${name}`,async()=>{const f=fixture(options);try{f.change();const local=readFileSync(path.join(f.store.directory,'content.json'));await assert.rejects(()=>f.publisher.publish(f.confirm()),pattern);assert.equal(f.calls.some(a=>a[0]==='push'),false);assert.deepEqual(readFileSync(path.join(f.store.directory,'content.json')),local);}finally{f.close();}});
test('GitHub push failure preserves edits and retries the same commit without duplicate publication',async()=>{const f=fixture({failPush:true});try{f.change();await assert.rejects(()=>f.publisher.publish(f.confirm()),/local changes are safe/);assert.equal(f.store.read().pages['/about'].text['Our story'],'Approved new words');f.setPushFailure(false);const result=await f.publisher.publish(f.confirm());assert.equal(result.pushed,true);assert.equal(f.calls.filter(a=>a[0]==='commit').length,1);assert.match(result.message,/Deployment pending/);}finally{f.close();}});
test('build failure can be retried even after the seed has been prepared',async()=>{const f=fixture({failBuild:true});try{f.change();await assert.rejects(()=>f.publisher.publish(f.confirm()),/local changes are safe/);f.setBuildFailure(false);assert.equal((await f.publisher.publish(f.confirm())).pushed,true);assert.equal(f.calls.filter(a=>a[0]==='commit').length,1);}finally{f.close();}});
test('only one publication can run at a time',async()=>{const f=fixture();try{f.change();const first=f.publisher.publish(f.confirm());await assert.rejects(()=>f.publisher.publish(f.confirm()),/already running/);await first;}finally{f.close();}});
test('renamed scripts cannot be published as approved media',()=>{const f=fixture();try{mkdirSync(path.join(f.store.directory,'media'));writeFileSync(path.join(f.store.directory,'media','script.png'),'<script>private</script>');const c=f.store.read();c.pages['/about'].images['main>svg']='/media/script.png';f.store.write(c);assert.throws(()=>publicationPlan(f.root,f.store),/Unsafe media file/);}finally{f.close();}});

test('publication uses latest edits and deletions from every collection, never seed rows or orphan overrides',async()=>{
 const f=fixture();try{
  const tables=['stories','events','resources','opportunities','instagram_posts'];const removed={};
  if(!f.store.read().instagram_posts.length)f.store.save('instagram_posts',{url:'https://www.instagram.com/p/audit-original/',caption:'Original caption'});
  for(const table of tables){const c=f.store.read();const first=c[table][0];removed[table]=first.id;c[table]=c[table].slice(1);if(table==='stories')c.pages[`/stories/${first.slug}`]={text:{removed:'DELETED_OVERRIDE'},images:{}};f.store.write(c);
   const value={...first};delete value.id;delete value.created_at;if(table==='stories')value.slug='approved-replacement';if(table==='instagram_posts')value.caption='LATEST_APPROVED_CAPTION';else value.title=`LATEST_APPROVED_${table}`;
   f.store.save(table,value);
  }
  const expected=publicationPlan(f.root,f.store).content;assert.equal(JSON.stringify(expected).includes('DELETED_OVERRIDE'),false);
  assert.equal((await f.publisher.publish(f.confirm())).pushed,true);
  const snapshot=JSON.parse(readFileSync(path.join(f.root,'src/data/site-content.json'),'utf8'));assert.deepEqual(snapshot,expected);
  for(const table of tables){assert.equal(snapshot[table].some(row=>row.id===removed[table]),false);assert.equal(snapshot[table][0][table==='instagram_posts'?'caption':'title'],table==='instagram_posts'?'LATEST_APPROVED_CAPTION':`LATEST_APPROVED_${table}`);}
 }finally{f.close();}
});
test('a fresh downloaded copy initializes approved media without reseeding existing deletions',()=>{
 const f=fixture();try{mkdirSync(path.join(f.root,'public/media'),{recursive:true});const png=Buffer.from([137,80,78,71,13,10,26,10]);writeFileSync(path.join(f.root,'public/media','approved.png'),png);
  const seed=JSON.parse(readFileSync(path.join(f.root,'src/data/site-content.json'),'utf8'));seed.pages['/about'].images.art='/media/approved.png';atomicJson(path.join(f.root,'src/data/site-content.json'),seed);
  const directory=path.join(f.root,'new-local');const local=createStore(f.root,directory);assert.deepEqual(readFileSync(path.join(directory,'media/approved.png')),png);
  const c=local.read();c.resources=[];local.write(c);assert.deepEqual(createStore(f.root,directory).read().resources,[]);assert.equal(publicationPlan(f.root,local).media.has('approved.png'),true);
 }finally{f.close();}
});
