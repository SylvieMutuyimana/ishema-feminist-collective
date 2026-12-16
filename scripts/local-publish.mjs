import path from 'node:path';
import { existsSync, readFileSync, mkdirSync, copyFileSync, readdirSync, unlinkSync, lstatSync, realpathSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { z } from 'zod';
import { collections, schemas, publicContent, atomicJson } from './local-store.mjs';
const exec = promisify(execFile);
const seedPath = 'src/data/site-content.json';
const mediaName = /^[a-z0-9-]+\.(png|jpg|webp|gif|pdf)$/;
const pagesSchema = z.record(z.string().max(200).regex(/^\/(?!\/)[^?#]*$|^shared$/), z.object({text:z.record(z.string().max(3000),z.string().max(20000)),images:z.record(z.string().max(3000),z.string().regex(/^\/media\/[a-z0-9-]+\.(png|jpg|webp|gif)$/))}));
function canonical(value) {
 if (Array.isArray(value)) return value.map(canonical);
 if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));
 return value;
}
const bytes = value => JSON.stringify(canonical(value),null,2)+'\n';
const digest = value => createHash('sha256').update(value).digest('hex');
export function publicationPlan(root,store) {
 const input=store.read(); const validated={};
 for (const table of collections) validated[table]=z.array(schemas[table].extend({id:z.string().uuid(),created_at:z.string().optional()})).max(10000).parse(input[table]);
 validated.pages=pagesSchema.parse(input.pages ?? {});
 const content=publicContent(validated);
 // Overrides for a draft article must not leak its wording into the static snapshot.
 for(const s of validated.stories.filter(s=>!s.is_published)) delete content.pages[`/stories/${s.slug}`];
 const media=new Map();
 const inspect=value=>{
  if(typeof value==='string') {
   for(const match of value.matchAll(/\/media\/([a-z0-9-]+\.(?:png|jpg|webp|gif|pdf))/g)) {
    const name=match[1];const file=path.join(store.directory,'media',name);
    if(!existsSync(file) || lstatSync(file).isSymbolicLink() || !lstatSync(file).isFile()) throw new Error('A published picture or document is missing. Upload it again before publishing.');
    if(!realpathSync(file).startsWith(realpathSync(store.directory)+path.sep))throw new Error('Unsafe media path.');
    const buffer=readFileSync(file);const ext=path.extname(name);
    const valid=ext==='.png'?buffer.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])):
     ext==='.jpg'?buffer[0]===255&&buffer[1]===216&&buffer[2]===255:
     ext==='.gif'?buffer.subarray(0,6).toString().startsWith('GIF8'):
     ext==='.webp'?buffer.subarray(0,4).toString()==='RIFF'&&buffer.subarray(8,12).toString()==='WEBP':buffer.subarray(0,5).toString()==='%PDF-';
    if(!valid || buffer.length>12*1024*1024)throw new Error('Unsafe media file. Upload a supported picture or PDF again.');
    media.set(name,{file,hash:digest(buffer)});
   }
  } else if(Array.isArray(value))value.forEach(inspect);
  else if(value && typeof value==='object')Object.values(value).forEach(inspect);
 };
 inspect(content);
 const snapshot=bytes(content);const current=existsSync(path.join(root,seedPath))?bytes(JSON.parse(readFileSync(path.join(root,seedPath),'utf8'))):'';
 const folder=path.join(root,'public/media');
 const obsolete=existsSync(folder)?readdirSync(folder).filter(n=>mediaName.test(n)&&!media.has(n)):[];
 const changed=snapshot!==current || obsolete.length>0 || [...media].some(([name,asset])=>!existsSync(path.join(folder,name)) || digest(readFileSync(path.join(folder,name)))!==asset.hash);
 return {content,snapshot,media,obsolete,changed,digest:digest(snapshot+bytes([...media].map(([name,a])=>[name,a.hash]).sort()))};
}
export function createPublisher({root,store,runGit,build}={}) {
 const git=runGit ?? (async args=>{const result=await exec('git',args,{cwd:root,timeout:120000,maxBuffer:1024*1024,env:{...process.env,GIT_TERMINAL_PROMPT:'0'}});return args[0]==='status'?result.stdout.trimEnd():result.stdout.trim();});
 const buildPublic=build ?? (()=>exec(process.platform==='win32'?'bun.exe':'bun',['run','build:public'],{cwd:root,timeout:300000,maxBuffer:4*1024*1024}));
 let busy=false;
 const receiptFile=path.join(store.directory,'publication.json');
 const receipt=()=>existsSync(receiptFile)?JSON.parse(readFileSync(receiptFile,'utf8')):null;
 async function repository() {
  try {
   if(path.resolve(await git(['rev-parse','--show-toplevel']))!==realpathSync(root))throw new Error();
   const branch=await git(['symbolic-ref','--short','HEAD']);
   const remote=await git(['config','--get',`branch.${branch}.remote`]);
   const target=await git(['config','--get',`branch.${branch}.merge`]);
   const url=await git(['remote','get-url','--push',remote]);
   if(!/^(https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(?:\.git)?|git@github\.com:[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(?:\.git)?)$/.test(url) || !target.startsWith('refs/heads/') || !remote || remote==='.')throw new Error();
   if(await git(['ls-files','--','data']))throw new Error('Private root data is tracked. Ask the repository owner to remove it from Git before publishing.');
   if(await git(['diff','--cached','--name-only']))throw new Error('Other changes are staged. Ask the repository owner to finish them before publishing.');
   const changes=(await git(['status','--porcelain','--untracked-files=all'])).split('\n').filter(Boolean);
   if(changes.some(line=>{const file=line.slice(3);return file!==seedPath && !/^public\/media\/[a-z0-9-]+\.(png|jpg|webp|gif|pdf)$/.test(file);} ))throw new Error('Unrelated repository changes need to be saved by the owner before publishing. Your local content is safe.');
   const relative=path.relative(root,store.directory);
   if(relative && !relative.startsWith('..') && !path.isAbsolute(relative) && await git(['ls-files','--',relative]))throw new Error('Private root data is tracked. Ask the repository owner to remove it from Git before publishing.');
   return {remote,target,head:await git(['rev-parse','HEAD']),dirty:changes.length>0};
  } catch(e) {if(e.message.startsWith('Private root')||e.message.startsWith('Other changes')||e.message.startsWith('Unrelated'))throw e;throw new Error('Publishing needs Git, a clean GitHub checkout, and a configured upstream branch. Your local changes are safe.');}
 }
 async function status() {
  const plan=publicationPlan(root,store);let repo;
  try {repo=await repository();}catch(e){return {changed:plan.changed,ready:false,digest:plan.digest,message:e.message};}
  const pending=receipt();
  return {changed:plan.changed||repo.dirty,ready:true,digest:plan.digest,message:pending?.head===repo.head&&!pending.pushed?'Ready to retry the GitHub push.':plan.changed||repo.dirty?'You have unpublished changes. Ready to publish.':'No unpublished content changes.',deployment:pending?.pushed?'Deployment pending; check Vercel for this commit.':null,commit:pending?.pushed?pending.head:null};
 }
 async function publish(input) {
  if(busy)throw new Error('A publication is already running.');
  const confirmation=z.object({confirm:z.literal(true),digest:z.string().regex(/^[a-f0-9]{64}$/)}).parse(input);
  busy=true;
  try {
   const plan=publicationPlan(root,store);
   if(plan.digest!==confirmation.digest)throw new Error('Content changed since confirmation. Review it and confirm again.');
   const repo=await repository();
   // Fetch only after explicit confirmation, never merge/reset/force remote changes.
   await git(['fetch','--no-tags',repo.remote,repo.target]);
   const counts=(await git(['rev-list','--left-right','--count','HEAD...FETCH_HEAD'])).split(/\s+/).map(Number);
   const pending=receipt();
   if(counts.length!==2 || counts.some(n=>!Number.isSafeInteger(n)||n<0))throw new Error('Publishing needs a valid GitHub branch comparison. Your local changes are safe.');
   if(counts[1]>0)throw new Error('GitHub has newer changes. Ask the owner to reconcile them first. Your local edits are safe.');
   if(counts[0]>0 && !(counts[0]===1 && pending?.head===repo.head && pending.digest===plan.digest && !pending.pushed))throw new Error('The branch has unpublished source changes. Ask the owner to publish those first.');
   if(!plan.changed && !repo.dirty && counts[0]===0)return {message:'Nothing changed. No commit or deployment was triggered.',pushed:false};
   if(counts[0]>0 && plan.changed)throw new Error('Retry the pending publication before changing its public files. Your edits are safe.');
   let head=repo.head;
   if(plan.changed || repo.dirty) {
    // All validation and conflict checks finish before any public-file replacement.
    atomicJson(path.join(root,seedPath),plan.content);
    const folder=path.join(root,'public/media');mkdirSync(folder,{recursive:true});
    for(const [name,asset] of plan.media)copyFileSync(asset.file,path.join(folder,name));
    for(const name of plan.obsolete)unlinkSync(path.join(folder,name));
    await buildPublic();
    const after=publicationPlan(root,store);
    if(after.digest!==plan.digest)throw new Error('Content changed during preparation. Review and publish again.');
    const dirtyMedia=(await git(['status','--porcelain','--untracked-files=all'])).split('\n').filter(Boolean).map(line=>line.slice(3)).filter(file=>file.startsWith('public/media/'));
    const files=[seedPath,...new Set([...plan.media.keys(),...plan.obsolete].map(n=>`public/media/${n}`).concat(dirtyMedia))];
    await git(['add','--',...files]);
    const staged=(await git(['diff','--cached','--name-only'])).split('\n').filter(Boolean);
    if(staged.some(f=>!files.includes(f)))throw new Error('Unexpected staged files. Publication stopped for safety.');
    if(!staged.length)return {message:'Nothing changed. No commit or deployment was triggered.',pushed:false};
    await git(['commit','-m','Publish approved Ishema website content','--',...files]);
    head=await git(['rev-parse','HEAD']);atomicJson(receiptFile,{head,digest:plan.digest,pushed:false});
   }
   await git(['push',repo.remote,`HEAD:${repo.target}`]);
   atomicJson(receiptFile,{head,digest:plan.digest,pushed:true});
   return {message:'Changes successfully pushed to GitHub. Deployment pending; check Vercel for this commit.',commit:head,pushed:true};
  } catch(e) {
   // Never expose Git output: remotes, helper errors and build logs may contain credentials.
   const safe=/^(A published|Unsafe media|Publishing needs|Private root|Other changes|Unrelated repository|Content changed|GitHub has|The branch|Retry the|Unexpected staged)/.test(e.message);
   throw new Error(safe?e.message:'Publishing failed. Your local changes are safe. Check GitHub access, Git identity, and the production build, then retry.');
  } finally {busy=false;}
 }
 return {status,publish};
}
