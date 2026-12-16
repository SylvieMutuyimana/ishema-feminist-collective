import readline from 'node:readline';
import { Writable } from 'node:stream';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createStore, hashPassword } from './local-store.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const store=createStore(root,process.env['LOCAL_DATA_DIR']);
if (store.private().account) {
 const confirmation=readline.createInterface({input:process.stdin,output:process.stdout});
 const answer=await new Promise(resolve=>confirmation.question('A staff account already exists. Type REPLACE to reset it and sign out sessions: ',resolve));
 confirmation.close();
 if(answer!=='REPLACE'){console.log('Cancelled. The existing staff account is unchanged.');process.exit(0);}
}
let email=process.env['LOCAL_STAFF_EMAIL'];let password=process.env['LOCAL_STAFF_PASSWORD'];
if(!email || !password) {
 let muted=false;
 const output=new Writable({write(chunk,encoding,callback){if(!muted)process.stdout.write(chunk,encoding);callback();}});
 const rl=readline.createInterface({input:process.stdin,output,terminal:true});
 const ask=prompt=>new Promise(resolve=>rl.question(prompt,resolve));
 email=await ask('Staff email: ');
 process.stdout.write('New staff password (at least 8 characters; hidden): ');muted=true;
 password=await ask('');muted=false;process.stdout.write('\n');rl.close();
}
if(!/^\S+@\S+\.\S+$/.test(email) || password.length<8)throw new Error('Use a valid email and at least 8 password characters.');
const data=store.private();data.account={email,...hashPassword(password)};data.sessions=[];store.writePrivate(data);
console.log('Local staff account saved. Existing sessions have been signed out.');
