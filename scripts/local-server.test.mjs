import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { createLocalServer } from './local-server.mjs';
import { createStore, hashPassword } from './local-store.mjs';
const root=process.cwd();
async function fixture() {
 const directory=mkdtempSync(path.join(os.tmpdir(),'ishema-test-'));
 const password=randomBytes(24).toString('hex');const email='local-test@example.test';
 const store=createStore(root,directory);const privateData=store.private();privateData.account={email,...hashPassword(password)};store.writePrivate(privateData);
 let server=createLocalServer({root,directory});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let url=`http://127.0.0.1:${server.address().port}`;let cookie='';
 const call=(endpoint,value,options={})=>fetch(`${url}/api/local/${endpoint}`,{...(value===undefined?{}:{method:'POST',body:JSON.stringify(value)}),headers:{'Content-Type':'application/json',...(cookie?{Cookie:cookie}:{}),...options.headers}});
 return {directory,store,password,email,call,
  async login(){const result=await call('login',{email,password});assert.equal(result.status,200);cookie=result.headers.get('set-cookie').split(';')[0];},
  async restart(){await new Promise(resolve=>server.close(resolve));server=createLocalServer({root,directory});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));url=`http://127.0.0.1:${server.address().port}`;},
  async close(){await new Promise(resolve=>server.close(resolve));rmSync(directory,{recursive:true,force:true});},
  fetchMedia:name=>fetch(`${url}${name}`),
  upload:body=>fetch(`${url}/api/local/upload`,{method:'POST',headers:{Cookie:cookie},body}),
 };
}
test('staff saves are refused when signed out',async()=>{const f=await fixture();try{const before=f.store.read();const res=await f.call('page',{page:'/about',kind:'text',key:'Our story',value:'Changed'});assert.equal(res.status,401);assert.deepEqual(f.store.read(),before);}finally{await f.close();}});
test('page wording survives service restart and is returned to public visitors',async()=>{const f=await fixture();try{await f.login();assert.equal((await f.call('page',{page:'/about',kind:'text',key:'Our story',value:'Our collective story'})).status,200);await f.restart();const res=await f.call('content');assert.equal((await res.json()).pages['/about'].text['Our story'],'Our collective story');}finally{await f.close();}});
test('pictures are saved as files and remain available after restart',async()=>{const f=await fixture();try{await f.login();const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aBn0AAAAASUVORK5CYII=','base64');const result=await f.upload(png);assert.equal(result.status,200);const {url}=await result.json();assert.deepEqual(readFileSync(path.join(f.directory,url)),png);await f.call('page',{page:'/about',kind:'images',key:'main>svg',value:url});await f.restart();assert.deepEqual(Buffer.from(await (await f.fetchMedia(url)).arrayBuffer()),png);assert.equal((await (await f.call('content')).json()).pages['/about'].images['main>svg'],url);}finally{await f.close();}});
test('public content never includes drafts or private staff data',async()=>{const f=await fixture();try{const c=f.store.read();c.stories[0].is_published=false;c.events[0].is_published=false;f.store.write(c);const data=await (await f.call('content')).json();assert.equal(data.stories.length,5);assert.equal(data.events.length,4);assert.equal('account' in data,false);assert.equal('contacts' in data,false);assert.equal('sessions' in data,false);}finally{await f.close();}});
test('cross-site content saves are refused even for a signed-in staff session',async()=>{const f=await fixture();try{await f.login();const res=await f.call('page',{page:'/about',kind:'text',key:'Story',value:'Changed'},{headers:{Origin:'https://untrusted.example'}});assert.equal(res.status,403);}finally{await f.close();}});
test('contact enquiries remain in the local staff inbox after restart',async()=>{const f=await fixture();try{const message='Local enquiry about collective work.';assert.equal((await f.call('contact',{topic:'General',name:'Test',email:'sender@example.test',message,consent:true})).status,200);await f.login();await f.restart();const d=await(await f.call('dashboard')).json();assert.equal(d.contacts[0].message,message);}finally{await f.close();}});
test('uploaded scripts are rejected',async()=>{const f=await fixture();try{await f.login();assert.equal((await f.upload(Buffer.from('<svg onload="alert(1)"></svg>'))).status,400);}finally{await f.close();}});
test('publication endpoints require staff authentication and cross-site confirmation is refused',async()=>{const f=await fixture();try{assert.equal((await f.call('publish-status')).status,401);assert.equal((await f.call('publish',{confirm:true,digest:'a'.repeat(64)})).status,401);await f.login();assert.equal((await f.call('publish',{confirm:true,digest:'a'.repeat(64)},{headers:{Origin:'https://untrusted.example'}})).status,403);}finally{await f.close();}});
test('incorrect login, logout, and account preservation',async()=>{const f=await fixture();try{const account=f.store.private().account;assert.equal((await f.call('login',{email:f.email,password:'incorrect-password'})).status,401);await f.login();await f.restart();assert.deepEqual(f.store.private().account,account);assert.equal((await f.call('session')).status,200);assert.equal((await f.call('logout',{})).status,200);assert.equal((await f.call('dashboard')).status,401);}finally{await f.close();}});
test('password change requires the old password and invalidates other sessions',async()=>{const f=await fixture();try{await f.login();const next=randomBytes(24).toString('hex');assert.equal((await f.call('password',{currentPassword:'wrong',password:next})).status,400);assert.equal((await f.call('password',{currentPassword:f.password,password:next})).status,200);await f.call('logout',{});assert.equal((await f.call('login',{email:f.email,password:f.password})).status,401);assert.equal((await f.call('login',{email:f.email,password:next})).status,200);}finally{await f.close();}});
test('story add, edit, restart, and delete persist without replacing the account',async()=>{const f=await fixture();try{await f.login();const account=f.store.private().account;const story={title:'Staff test story',slug:'staff-test-story',category:'Community',date_label:'2026',art:0,excerpt:'Test summary',body:'Test body',is_published:true};const response=await f.call('save',{table:'stories',value:story});assert.equal(response.status,200);const {id}=await response.json();assert.equal((await f.call('save',{table:'stories',value:{...story,id,title:'Revised staff story'}})).status,200);await f.restart();assert.equal(f.store.read().stories.find(s=>s.id===id).title,'Revised staff story');assert.equal((await f.call('delete',{table:'stories',id})).status,200);await f.restart();assert.equal(f.store.read().stories.some(s=>s.id===id),false);assert.deepEqual(f.store.private().account,account);}finally{await f.close();}});
test('eight failed logins trigger the local rate limit',async()=>{const f=await fixture();try{for(let i=0;i<8;i++)assert.equal((await f.call('login',{email:f.email,password:'incorrect-password'})).status,401);assert.equal((await f.call('login',{email:f.email,password:f.password})).status,429);}finally{await f.close();}});

for (const table of ['stories','events','resources','opportunities','instagram_posts']) {
 test(`${table}: dashboard CRUD is authoritative after logout and restart, including deleting all defaults`,async()=>{
  const f=await fixture();try{
   await f.login();if(table==='instagram_posts' && !f.store.read()[table].length)f.store.save(table,{url:'https://www.instagram.com/p/audit-original/',caption:'Original caption'});const defaults=f.store.read()[table];const original=defaults[0];
   const value={...original};delete value.id;delete value.created_at;
   if(table==='stories')value.slug='consistency-test';
   if(table==='instagram_posts')value.caption='Added consistency caption';else value.title='Added consistency title';
   const added=await f.call('save',{table,value});assert.equal(added.status,200);const {id}=await added.json();
   const edit={...value,id};if(table==='instagram_posts')edit.caption='Edited consistency caption';else edit.title='Edited consistency title';
   assert.equal((await f.call('save',{table,value:edit})).status,200);
   const dashboard=await(await f.call('dashboard')).json();const key=table==='instagram_posts'?'socialPosts':table;
   assert.equal(dashboard[key].find(row=>row.id===id)[table==='instagram_posts'?'caption':'title'],table==='instagram_posts'?edit.caption:edit.title);
   await f.call('logout',{});await f.restart();
   const publicRows=(await(await f.call('content')).json())[table];assert.equal(publicRows.find(row=>row.id===id)[table==='instagram_posts'?'caption':'title'],table==='instagram_posts'?edit.caption:edit.title);
   await f.login();for(const row of [...defaults,{id}])assert.equal((await f.call('delete',{table,id:row.id})).status,200);
   await f.call('logout',{});await f.restart();assert.deepEqual((await(await f.call('content')).json())[table],[]);
  }finally{await f.close();}
 });
}
test('story overrides follow slug edits, stay private for drafts, and disappear on deletion',async()=>{
 const f=await fixture();try{await f.login();const story=f.store.read().stories[0];const page=`/stories/${story.slug}`;
  await f.call('page',{page,kind:'text',key:'Original',value:'Private draft override'});
  await f.call('save',{table:'stories',value:{...story,slug:'renamed-consistency-story',is_published:false}});
  const next='/stories/renamed-consistency-story';assert.equal(f.store.read().pages[page],undefined);assert.equal(f.store.read().pages[next].text.Original,'Private draft override');
  const pub=await(await f.call('content')).json();assert.equal(pub.pages[next],undefined);assert.equal(pub.stories.some(s=>s.id===story.id),false);
  await f.call('save',{table:'stories',value:{...story,slug:'renamed-consistency-story',is_published:true}});
  assert.equal((await(await f.call('content')).json()).pages[next].text.Original,'Private draft override');
  await f.call('delete',{table:'stories',id:story.id});await f.restart();assert.equal(f.store.read().pages[next],undefined);assert.equal((await(await f.call('content')).json()).pages[next],undefined);
 }finally{await f.close();}
});
test('all static pages and shared text/image overrides save, restore and persist through logout/restart',async()=>{
 const f=await fixture();try{await f.login();const scopes=['/','/about','/about/team','/work',...['capacity-building','safe-spaces','health-wellbeing','mentorship-youth','advocacy-visibility','economic-justice'].map(s=>`/work/${s}`),'/stories','/events','/resources','/opportunities','/visibility','/contact','/donate','shared'];
  const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aBn0AAAAASUVORK5CYII=','base64');const {url}=await(await f.upload(png)).json();
  for(const page of scopes){assert.equal((await f.call('page',{page,kind:'text',key:'Audit original',value:`Approved ${page}`})).status,200);assert.equal((await f.call('page',{page,kind:'images',key:'audit-art',value:url})).status,200);}
  await f.call('logout',{});await f.restart();const data=await(await f.call('content')).json();for(const page of scopes){assert.equal(data.pages[page].text['Audit original'],`Approved ${page}`);assert.equal(data.pages[page].images['audit-art'],url);}
  await f.login();for(const page of scopes)await f.call('page',{page,kind:'text',key:'Audit original',value:''});await f.restart();for(const page of scopes)assert.equal((await(await f.call('content')).json()).pages[page].text['Audit original'],undefined);
 }finally{await f.close();}
});
