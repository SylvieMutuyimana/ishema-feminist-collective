import { spawn } from 'node:child_process';
import { createLocalServer } from './local-server.mjs';
const port=Number(process.env['LOCAL_API_PORT'] ?? 8787);
const server=createLocalServer();
server.listen(port,'127.0.0.1');
const vite=spawn('bun',['x','vite','dev','--host','127.0.0.1'],{stdio:'inherit',env:process.env});
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{vite.kill(signal);server.close();});
vite.on('exit',code=>{server.close();process.exitCode=code ?? 0;});
