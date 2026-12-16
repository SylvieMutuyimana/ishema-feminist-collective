// Standalone build: no Lovable account, service or configuration package required.
import { defineConfig } from 'vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { nitro } from 'nitro/vite';
export default defineConfig({plugins:[
  tanstackStart({spa:{enabled:true},server:{entry:'server'}}),
  react(),tailwindcss(),tsconfigPaths(),nitro({preset:'node-server'}),
]});