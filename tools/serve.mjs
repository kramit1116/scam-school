// Serves the built app for the browser tests and the measuring scripts.
import { preview } from 'vite';

export async function serve(port = 0) {
  const server = await preview({ preview: { port, strictPort: false }, logLevel: 'silent' });
  return { url: server.resolvedUrls.local[0], close: () => server.close() };
}
