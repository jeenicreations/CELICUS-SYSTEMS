import { defineConfig, loadEnv } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';

function readJsonBody(req: IncomingMessage, maxBytes = 15 * 1024 * 1024): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > maxBytes) {
        req.destroy();
        return reject(new Error('Request payload too large.'));
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? (JSON.parse(text) as Record<string, unknown>) : {});
      } catch {
        reject(new Error('Invalid JSON body.'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, payload: Record<string, unknown>) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function parseDataUrl(raw: string, fallbackMime = 'image/jpeg') {
  const m = raw.match(/^data:([^;]+);base64,(.+)$/);
  if (m) return { mime: m[1], buffer: Buffer.from(m[2], 'base64') };
  return { mime: fallbackMime, buffer: Buffer.from(raw, 'base64') };
}

function copyDirSync(src: string, dest: string) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirSync(from, to);
    else fs.copyFileSync(from, to);
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    publicDir: false,
    plugins: [
      {
        name: 'celcius-static-assets-and-openai-proxy',
        configureServer(server) {
          // Serve ./assets cleanly during Vite dev without exposing dotfiles
          server.middlewares.use('/assets', (req, res, next) => {
            const rel = decodeURIComponent((req.url || '/').split('?')[0]);
            const filePath = path.resolve(process.cwd(), 'assets', '.' + rel);
            if (!filePath.startsWith(path.resolve(process.cwd(), 'assets')) || !fs.existsSync(filePath)) {
              return next();
            }
            const ext = path.extname(filePath).toLowerCase();
            const map: Record<string, string> = {
              '.png': 'image/png',
              '.jpg': 'image/jpeg',
              '.jpeg': 'image/jpeg',
              '.webp': 'image/webp',
              '.mp4': 'video/mp4',
              '.svg': 'image/svg+xml',
            };
            res.setHeader('Content-Type', map[ext] || 'application/octet-stream');
            fs.createReadStream(filePath).pipe(res);
          });

          server.middlewares.use('/api/visualize-lift/status', (req, res, next) => {
            if (req.method !== 'GET') return next();
            const configured = Boolean(env.OPENAI_API_KEY || process.env.OPENAI_API_KEY);
            sendJson(res, 200, { configured, provider: 'openai' });
          });

          server.middlewares.use('/api/visualize-lift', async (req, res, next) => {
            if (req.method !== 'POST') return next();
            const apiKey = env.OPENAI_API_KEY || process.env.OPENAI_API_KEY;
            if (!apiKey) {
              return sendJson(res, 503, {
                code: 'OPENAI_NOT_CONFIGURED',
                error:
                  'OPENAI_API_KEY is not configured in .env. Add it to unlock watermark-free AI placement.',
              });
            }

            try {
              const body = await readJsonBody(req);
              const liftName = String(body.liftName || 'Selected Home Lift');
              const liftFinish = String(body.liftFinish || '');
              const customPrompt = String(body.prompt || '');
              const rawRoom = String(body.roomImage || body.roomImageBase64 || '');
              const roomMime = String(body.roomMimeType || 'image/jpeg');
              const liftImagePath = String(body.liftImagePath || '');

              if (!rawRoom) {
                return sendJson(res, 400, { error: 'Missing home interior image.' });
              }

              const room = parseDataUrl(rawRoom, roomMime);
              const prompt =
                customPrompt ||
                `Place the selected ${liftName}${liftFinish ? ` (${liftFinish})` : ''} realistically inside the provided home interior photo. Match room perspective, floor reflections, natural lighting, shadows, and ceiling height seamlessly while keeping the rest of the room unchanged.`;

              const form = new FormData();
              form.append('model', env.OPENAI_IMAGE_MODEL || 'gpt-image-1');
              form.append('prompt', prompt);
              form.append('size', '1024x1536');
              form.append('quality', 'medium');
              form.append('image[]', new Blob([room.buffer], { type: room.mime }), 'room.jpg');

              if (liftImagePath) {
                const normalized = path.normalize(liftImagePath).replace(/^(\.\.(\/|\\|$))+/, '');
                const fullLiftPath = path.resolve(process.cwd(), normalized);
                const allowedDir = path.resolve(process.cwd(), 'assets', 'lifts');
                if (fullLiftPath.startsWith(allowedDir) && fs.existsSync(fullLiftPath)) {
                  const liftBuf = fs.readFileSync(fullLiftPath);
                  form.append('image[]', new Blob([liftBuf], { type: 'image/jpeg' }), 'lift-ref.jpg');
                }
              }

              const upstream = await fetch('https://api.openai.com/v1/images/edits', {
                method: 'POST',
                headers: { Authorization: `Bearer ${apiKey}` },
                body: form,
              });

              const data = (await upstream.json()) as {
                data?: Array<{ b64_json?: string }>;
                error?: { message?: string };
              };
              if (!upstream.ok) {
                return sendJson(res, upstream.status, {
                  error: data?.error?.message || 'OpenAI image edit request failed.',
                });
              }

              const b64 = data?.data?.[0]?.b64_json;
              if (!b64) {
                return sendJson(res, 502, { error: 'OpenAI returned no generated image data.' });
              }

              return sendJson(res, 200, {
                imageBase64: b64,
                mimeType: 'image/png',
                provider: 'openai',
                model: env.OPENAI_IMAGE_MODEL || 'gpt-image-1',
              });
            } catch (err) {
              return sendJson(res, 500, {
                error: err instanceof Error ? err.message : 'Unexpected server error',
              });
            }
          });
        },
        closeBundle() {
          copyDirSync(path.resolve(process.cwd(), 'assets'), path.resolve(process.cwd(), 'dist', 'assets'));
        },
      },
    ],
    server: {
      port: 4173,
      open: false,
    },
  };
});
