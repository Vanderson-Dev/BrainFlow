import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  
  base: '/absproxy/5173/', // 1. Define a base para bater com o proxy absoluto do code-server
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    hmr: {
      host: 'coder.darknode.com.br',
      path: '/absproxy/5173/' // 2. Define o caminho por onde o WebSocket deve se conectar
    }
  }
});