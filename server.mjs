import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';

// Lightweight .env loader (no external dependencies)
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(__dirname, '.env'));
loadEnvFile(path.join(__dirname, '.env.local'));

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = 15 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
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
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error('Invalid JSON body.'));
      }
    });
    req.on('error', reject);
  });
}

function parseDataUrl(dataUrlOrBase64, fallbackMime = 'image/jpeg') {
  const s = String(dataUrlOrBase64 || '');
  const match = s.match(/^data:([^;]+);base64,(.+)$/);
  if (match) {
    return { mime: match[1], buffer: Buffer.from(match[2], 'base64') };
  }
  return { mime: fallbackMime, buffer: Buffer.from(s, 'base64') };
}

async function handleVisualizeLift(req, res) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return sendJson(res, 503, {
      code: 'OPENAI_NOT_CONFIGURED',
      error:
        'OPENAI_API_KEY is not configured in .env on the server. Add OPENAI_API_KEY to enable watermark-free AI placement.',
    });
  }

  try {
    const body = await readJsonBody(req);
    const liftName = String(body.liftName || 'Selected Home Lift').trim();
    const liftFinish = String(body.liftFinish || '').trim();
    const customPrompt = String(body.prompt || '').trim();
    const rawRoom = body.roomImage || body.roomImageBase64 || '';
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
    form.append('model', process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1');
    form.append('prompt', prompt);
    form.append('size', '1024x1536');
    form.append('quality', 'medium');
    form.append(
      'image[]',
      new Blob([room.buffer], { type: room.mime }),
      'room.jpg'
    );

    // Attach selected lift reference photo if it resolves safely inside ./assets/lifts
    if (liftImagePath) {
      const normalized = path.normalize(liftImagePath).replace(/^(\.\.(\/|\\|$))+/, '');
      const fullLiftPath = path.resolve(__dirname, normalized);
      const allowedDir = path.resolve(__dirname, 'assets', 'lifts');
      if (fullLiftPath.startsWith(allowedDir) && fs.existsSync(fullLiftPath)) {
        const liftBuf = fs.readFileSync(fullLiftPath);
        form.append('image[]', new Blob([liftBuf], { type: 'image/jpeg' }), 'lift-ref.jpg');
      }
    }

    const upstream = await fetch('https://api.openai.com/v1/images/edits', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
      body: form,
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return sendJson(res, upstream.status, {
        error: data?.error?.message || 'OpenAI image edit request failed.',
      });
    }

    const b64 = data?.data?.[0]?.b64_json;
    if (!b64) {
      return sendJson(res, 502, {
        error: 'OpenAI returned no generated image data.',
      });
    }

    return sendJson(res, 200, {
      imageBase64: b64,
      mimeType: 'image/png',
      provider: 'openai',
      model: process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1',
    });
  } catch (err) {
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Unexpected visualization error.',
    });
  }
}

function serveStatic(req, res) {
  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  let pathname = decodeURIComponent(reqUrl.pathname);
  if (pathname === '/') pathname = '/index.html';

  // Prevent directory traversal & never serve dotfiles (.env, .git, etc.)
  const segments = pathname.split('/').filter(Boolean);
  if (segments.some((s) => s.startsWith('.') || s === '..')) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const filePath = path.resolve(__dirname, '.' + path.sep + segments.join(path.sep));
  if (!filePath.startsWith(__dirname) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const stat = fs.statSync(filePath);

  // Support HTTP Range requests so mobile browsers stream & loop hero-video.mp4 cleanly
  const range = req.headers.range;
  if (range && ext === '.mp4') {
    const match = range.match(/bytes=(\d*)-(\d*)/);
    if (match) {
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(parseInt(match[2], 10), stat.size - 1) : stat.size - 1;
      if (start >= stat.size || start > end) {
        res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
        res.end();
        return;
      }
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400',
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }
  }

  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Accept-Ranges': ext === '.mp4' ? 'bytes' : 'none',
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=86400',
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  if (reqUrl.pathname === '/api/visualize-lift/status' && req.method === 'GET') {
    return sendJson(res, 200, {
      configured: Boolean(process.env.OPENAI_API_KEY),
      provider: 'openai',
    });
  }
  if (reqUrl.pathname === '/api/visualize-lift' && req.method === 'POST') {
    return void handleVisualizeLift(req, res);
  }
  return serveStatic(req, res);
});

server.listen(PORT, HOST, () => {
  console.log(`Celcius Systems server running at http://${HOST}:${PORT}/`);
  console.log(`OpenAI /api/visualize-lift configured: ${Boolean(process.env.OPENAI_API_KEY)}`);
});
