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
