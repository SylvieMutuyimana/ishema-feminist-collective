import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync, existsSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { randomBytes, randomUUID } from 'node:crypto';
import { z } from 'zod';
import { createStore, collections, publicContent, tokenHash, verifyPassword, hashPassword } from './local-store.mjs';
import { createPublisher } from './local-publish.mjs';

export function createLocalServer({ root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), directory = process.env['LOCAL_DATA_DIR'], serveStatic = false } = {}) {
 const store = createStore(root, directory);
 const publisher = createPublisher({root,store});
 const failures = new Map();
 const json = (res, status, body) => { res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }); res.end(JSON.stringify(body)); };
 async function readBody(req, max = 12 * 1024 * 1024) {
  const chunks = []; let length = 0;
  for await (const chunk of req) { length += chunk.length; if (length > max) throw new Error('File or request is too large.'); chunks.push(chunk); }
  return Buffer.concat(chunks);
 }
 return http.createServer(async (req, res) => {
  try {
   const url = new URL(req.url ?? '/', 'http://localhost');
   const pathname = url.pathname;
   if (pathname.startsWith('/media/')) {
    const name = pathname.slice(7);
    if (!/^[a-z0-9-]+\.(png|jpg|webp|gif|pdf)$/.test(name)) return json(res, 404, { error: 'File not found.' });
    const file = path.join(store.directory, 'media', name);
    if (!existsSync(file)) return json(res, 404, { error: 'File not found.' });
    const mime = { png:'image/png', jpg:'image/jpeg', webp:'image/webp', gif:'image/gif', pdf:'application/pdf' }[name.split('.').at(-1)];
    res.writeHead(200, { 'Content-Type': mime, 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox" }); res.end(readFileSync(file)); return;
   }
   if (!pathname.startsWith('/api/local/')) {
    if (!serveStatic) return json(res, 404, { error: 'Not found.' });
    const dirs = ['.output/public', 'dist/client', 'dist'];
    for (const dir of dirs) {
     const base = path.resolve(root, dir); const file = path.resolve(base, '.' + decodeURIComponent(pathname));
     if (file.startsWith(base + path.sep) && existsSync(file) && statSync(file).isFile()) {
      const ext = path.extname(file); const mime = { '.js':'text/javascript', '.css':'text/css', '.html':'text/html', '.json':'application/json', '.png':'image/png', '.jpg':'image/jpeg', '.woff2':'font/woff2', '.woff':'font/woff', '.svg':'image/svg+xml', '.ttf':'font/ttf' }[ext] ?? 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': mime, 'X-Content-Type-Options': 'nosniff' }); res.end(readFileSync(file)); return;
     }
    }
    if (path.extname(pathname)) return json(res,404,{error:'File not found.'});
    for (const dir of dirs) for (const shell of ['index.html','_shell.html','_shell/index.html']) {
     const file = path.join(root, dir, shell);
     if (existsSync(file)) { res.writeHead(200, {'Content-Type':'text/html'}); res.end(readFileSync(file)); return; }
    }
    return json(res, 503, { error: 'Build the website first with bun run build.' });
   }
   if (req.method !== 'GET') {
    const origin = req.headers.origin;
    const forwarded = req.headers['x-forwarded-host'];
    const host = forwarded ?? req.headers.host;
    if (origin && new URL(origin).host !== host) return json(res,403,{error:'Cross-site request refused.'});
    if (req.headers['sec-fetch-site'] === 'cross-site') return json(res,403,{error:'Cross-site request refused.'});
   }
   const privateData = store.private();
   const rawToken = /(?:^|;\s*)ishema_session=([^;]+)/.exec(req.headers.cookie ?? '')?.[1];
   const session = rawToken ? privateData.sessions.find(s => s.hash === tokenHash(rawToken) && s.expires > Date.now()) : undefined;
   if (pathname === '/api/local/session' && req.method === 'GET') return json(res,200,{isAdmin:Boolean(session && privateData.account), email:session ? privateData.account?.email ?? '' : '', configured:Boolean(privateData.account)});
   if (pathname === '/api/local/content' && req.method === 'GET') return json(res,200,publicContent(store.read()));
   if (pathname === '/api/local/login' && req.method === 'POST') {
    const input = z.object({email:z.string().email().max(255),password:z.string().min(1).max(200)}).parse(JSON.parse((await readBody(req,4096)).toString()));
    const key = req.socket.remoteAddress ?? 'local';
    const attempts = failures.get(key);
    if (attempts && attempts.count >= 8 && attempts.until > Date.now()) return json(res,429,{error:'Too many attempts. Try again in 15 minutes.'});
    if (!privateData.account || input.email.toLowerCase() !== privateData.account.email.toLowerCase() || !verifyPassword(input.password, privateData.account)) {
     failures.set(key,{ count:(attempts?.until > Date.now() ? attempts.count : 0)+1, until:Date.now()+900000 });
     return json(res,401,{error:privateData.account ? 'Incorrect email or password.' : 'Create your local staff account with bun run staff:setup.'});
    }
    failures.delete(key);
    const token = randomBytes(32).toString('hex');
    privateData.sessions = [...privateData.sessions.filter(s => s.expires > Date.now()), {hash:tokenHash(token),expires:Date.now()+28800000}].slice(-20);
    privateData.logins.unshift({id:randomUUID(),user_id:'local-staff',email:privateData.account.email,ip:req.socket.remoteAddress ?? 'local',user_agent:String(req.headers['user-agent'] ?? '').slice(0,300),created_at:new Date().toISOString()});
    privateData.logins = privateData.logins.slice(0,500);
    store.writePrivate(privateData);
    res.setHeader('Set-Cookie',`ishema_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800${req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''}`);
    return json(res,200,{ok:true});
   }
   if (pathname === '/api/local/contact' && req.method === 'POST') {
    const input = z.object({topic:z.string().trim().min(1).max(60),name:z.string().trim().max(100).default(''),email:z.string().trim().email().max(255),message:z.string().trim().min(10).max(2000),consent:z.literal(true)}).parse(JSON.parse((await readBody(req,8192)).toString()));
    const row = {id:randomUUID(),topic:input.topic,name:input.name,email:input.email,message:input.message,created_at:new Date().toISOString()};
    privateData.contacts.unshift(row); store.writePrivate(privateData); return json(res,200,{ok:true,id:row.id});
   }
   if (!session || !privateData.account) return json(res,401,{error:'Staff sign-in required.'});
   if (pathname === '/api/local/publish-status' && req.method === 'GET') return json(res,200,await publisher.status());
   if (pathname === '/api/local/publish' && req.method === 'POST') {
    const input=JSON.parse((await readBody(req,4096)).toString());
    return json(res,200,await publisher.publish(input));
   }
   if (pathname === '/api/local/logout' && req.method === 'POST') {
    privateData.sessions = privateData.sessions.filter(s => s.hash !== session.hash); store.writePrivate(privateData);
    res.setHeader('Set-Cookie','ishema_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0'); return json(res,200,{ok:true});
   }
   if (pathname === '/api/local/dashboard' && req.method === 'GET') {
    const c=store.read(); return json(res,200,{stories:c.stories,events:c.events,resources:c.resources,opportunities:c.opportunities,socialPosts:c.instagram_posts,contacts:privateData.contacts,logins:privateData.logins});
   }
   if (pathname === '/api/local/export' && req.method === 'GET') {
    res.setHeader('Content-Disposition','attachment; filename="ishema-content.json"'); return json(res,200,store.read());
   }
   if (pathname === '/api/local/upload' && req.method === 'POST') {
    const buffer = await readBody(req); let ext;
    if (buffer.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) ext='png';
    else if (buffer[0]===255 && buffer[1]===216 && buffer[2]===255) ext='jpg';
    else if (buffer.subarray(0,6).toString().startsWith('GIF8')) ext='gif';
    else if (buffer.subarray(0,4).toString()==='RIFF' && buffer.subarray(8,12).toString()==='WEBP') ext='webp';
    else if (buffer.subarray(0,5).toString()==='%PDF-') ext='pdf';
    else return json(res,400,{error:'Upload a PNG, JPEG, WebP, GIF or PDF.'});
    const name=`${randomUUID()}.${ext}`; const folder=path.join(store.directory,'media'); mkdirSync(folder,{recursive:true}); writeFileSync(path.join(folder,name),buffer);
    return json(res,200,{url:`/media/${name}`});
   }
   const input=JSON.parse((await readBody(req,100000)).toString());
   if (pathname === '/api/local/save' && req.method === 'POST') return json(res,200,store.save(input.table,input.value));
   if (pathname === '/api/local/delete' && req.method === 'POST') {
    const value=z.object({table:z.enum([...collections,'contact_submissions']),id:z.string().uuid()}).parse(input);
    if(value.table==='contact_submissions') {privateData.contacts=privateData.contacts.filter(s=>s.id!==value.id);store.writePrivate(privateData);}
    else {const content=store.read();
     if(value.table==='stories') {const story=content.stories.find(s=>s.id===value.id);if(story)delete content.pages[`/stories/${story.slug}`];}
     content[value.table]=content[value.table].filter(s=>s.id!==value.id);store.write(content);}
    return json(res,200,{ok:true});
   }
   if (pathname === '/api/local/page' && req.method === 'POST') {
    const value=z.object({page:z.string().regex(/^\/(?!\/)[^?#]*$|^shared$/).max(200),key:z.string().min(1).max(3000).refine(key=>!['__proto__','constructor','prototype'].includes(key)),value:z.string().max(20000),kind:z.enum(['text','images'])}).parse(input);
    if(value.kind==='images' && value.value && !/^\/media\/[a-z0-9-]+\.(png|jpg|webp|gif)$/.test(value.value)) throw new Error('Upload a picture first.');
    const c=store.read();c.pages[value.page]??={text:{},images:{}};
    if(value.value) c.pages[value.page][value.kind][value.key]=value.value; else delete c.pages[value.page][value.kind][value.key];
    store.write(c);return json(res,200,{ok:true});
   }
   if (pathname === '/api/local/password' && req.method === 'POST') {
    const value=z.object({currentPassword:z.string().max(200),password:z.string().min(8).max(200)}).parse(input);
    if(!verifyPassword(value.currentPassword,privateData.account))return json(res,400,{error:'Current password is incorrect.'});
    privateData.account={...privateData.account,...hashPassword(value.password)}; privateData.sessions=privateData.sessions.filter(s=>s.hash===session.hash);store.writePrivate(privateData);return json(res,200,{ok:true});
   }
   return json(res,404,{error:'Not found.'});
  } catch(error) { json(res,400,{error:error instanceof z.ZodError ? error.issues[0]?.message ?? 'Invalid input.' : error.message ?? 'Request failed.'}); }
 });
}
if(process.argv[1] === fileURLToPath(import.meta.url)) {
 const port=Number(process.env['LOCAL_API_PORT'] ?? 8787);
 createLocalServer({serveStatic:process.argv.includes('--static')}).listen(port,process.env['LOCAL_HOST'] ?? '127.0.0.1',()=>console.log(`Local website service ready on port ${port}.`));
}
