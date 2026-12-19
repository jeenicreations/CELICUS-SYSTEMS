import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { IncomingMessage, ServerResponse } from 'node:http';

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, payload: Record<string, unknown>) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'celcius-gemini-api-proxy',
        configureServer(server) {
          server.middlewares.use('/api/visualize/status', (req, res, next) => {
            if (req.method !== 'GET') return next();
            const hasKey = Boolean(env.GEMINI_API_KEY || process.env.GEMINI_API_KEY);
            sendJson(res, 200, { configured: hasKey });
          });

          server.middlewares.use('/api/visualize', async (req, res, next) => {
            if (req.method !== 'POST') return next();
            const apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY;
            if (!apiKey) {
              return sendJson(res, 400, {
                error: 'GEMINI_API_KEY is not configured on the server. Paste your key in the API Settings modal.',
                code: 'NO_SERVER_KEY',
              });
            }

            try {
              const body = await readJsonBody(req);
              const prompt = String(body.prompt || '');
              const roomData = String(body.roomImageBase64 || '');
              const roomMime = String(body.roomMimeType || 'image/jpeg');
              const liftData = body.liftImageBase64 ? String(body.liftImageBase64) : '';
              const liftMime = String(body.liftMimeType || 'image/jpeg');
              const model = String(body.model || 'gemini-nano-banana-2.1');

              if (!prompt || !roomData) {
                return sendJson(res, 400, { error: 'Missing prompt or room image data.' });
              }

              const input: Array<Record<string, unknown>> = [
                { type: 'text', text: prompt },
                { type: 'image', mime_type: roomMime, data: roomData },
              ];
              if (liftData) {
                input.push({ type: 'image', mime_type: liftMime, data: liftData });
              }

              const upstream = await fetch(
                'https://generativelanguage.googleapis.com/v1beta/interactions',
                {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    'x-goog-api-key': apiKey,
                    'Api-Revision': '2026-05-20',
                  },
                  body: JSON.stringify({ model, input }),
                }
              );

              const data = (await upstream.json()) as Record<string, unknown>;
              if (!upstream.ok) {
                return sendJson(res, upstream.status, {
                  error:
                    (data?.error as { message?: string } | undefined)?.message ||
                    'Gemini API request failed.',
                  details: data,
                });
              }

              const outputImage = extractOutputImage(data);
              if (!outputImage) {
                return sendJson(res, 502, {
                  error: 'Gemini returned a response without an image. Please try again or switch model.',
                  details: data,
                });
              }

              return sendJson(res, 200, {
                imageBase64: outputImage.data,
                mimeType: outputImage.mimeType,
                model,
              });
            } catch (err) {
              const message = err instanceof Error ? err.message : 'Unexpected server error';
              return sendJson(res, 500, { error: message });
            }
          });
        },
      },
    ],
    server: {
      port: 5173,
      open: false,
    },
  };
});

function extractOutputImage(
  response: Record<string, unknown>
): { data: string; mimeType: string } | null {
  const direct = response.output_image as { data?: string; mime_type?: string } | undefined;
  if (direct?.data) {
    return { data: direct.data, mimeType: direct.mime_type || 'image/png' };
  }
  const outputs = response.outputs as Array<Record<string, unknown>> | undefined;
  if (Array.isArray(outputs)) {
    for (let i = outputs.length - 1; i >= 0; i--) {
      const part = outputs[i];
      if (part.type === 'image' && typeof part.data === 'string') {
        return { data: part.data, mimeType: String(part.mime_type || 'image/png') };
      }
    }
  }
  const steps = response.steps as Array<Record<string, unknown>> | undefined;
  if (Array.isArray(steps)) {
    for (let i = steps.length - 1; i >= 0; i--) {
      const content = steps[i].content as Array<Record<string, unknown>> | undefined;
      if (Array.isArray(content)) {
        for (let j = content.length - 1; j >= 0; j--) {
          const item = content[j];
          if (item.type === 'image' && typeof item.data === 'string') {
            return { data: item.data, mimeType: String(item.mime_type || 'image/png') };
          }
        }
      }
    }
  }
  return null;
}
