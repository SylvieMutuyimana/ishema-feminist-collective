import { spawn } from 'node:child_process';
import { createLocalServer } from './local-server.mjs';
import { existsSync } from 'node:fs';
const port=Number(process.env['LOCAL_API_PORT'] ?? 8787);
const server=createLocalServer();
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',resolve);});
const args=['x','vite','dev','--host','127.0.0.1'];
if(process.env['LOCAL_WEB_PORT'])args.push('--port',process.env['LOCAL_WEB_PORT'],'--strictPort');
const vite=spawn(process.platform==='win32'?'bun.exe':'bun',args,{stdio:'inherit',env:process.env});
let stopping=false;
const stopFile=process.env['LOCAL_STOP_FILE'];
const stopTimer=stopFile?setInterval(()=>{if(existsSync(stopFile))stop();},500):undefined;
function stop(signal='SIGTERM'){if(stopping)return;stopping=true;clearInterval(stopTimer);vite.kill(signal);server.close();}
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>stop(signal));
vite.on('error',error=>{console.error(error.message);stop();process.exitCode=1;});
vite.on('exit',code=>{clearInterval(stopTimer);server.close();process.exitCode=code ?? 0;});
