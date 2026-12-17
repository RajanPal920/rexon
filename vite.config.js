import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function enquiryDevApiPlugin() {
  return {
    name: 'rexon-enquiry-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/enquiry', async (req, res) => {
        const { default: handler } = await import('./api/enquiry.js');
        return handler(req, res);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  for (const [k, v] of Object.entries(env)) {
    if (!(k in process.env)) {
      process.env[k] = v;
    }
  }
  return {
    plugins: [react(), tailwindcss(), enquiryDevApiPlugin()],
  };
});
