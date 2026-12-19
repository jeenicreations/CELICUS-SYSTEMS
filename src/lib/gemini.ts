import type { LiftModel } from '../data/lifts';

export type GeminiImageModel =
  | 'gemini-nano-banana-2.1'
  | 'gemini-nano-banana-3'
  | 'gemini-3-pro-image';

export const GEMINI_MODELS: Array<{
  id: GeminiImageModel;
  label: string;
  badge: string;
  note: string;
}> = [
  {
    id: 'gemini-nano-banana-2.1',
    label: 'Nano Banana 2.1',
    badge: 'Recommended',
    note: 'Best balance of speed, photorealism & reference accuracy',
  },
  {
    id: 'gemini-nano-banana-3',
    label: 'Nano Banana 3',
    badge: 'Ultra Precision',
    note: 'Highest architectural fidelity (paid tier API key)',
  },
  {
    id: 'gemini-3-pro-image',
    label: 'Nano Banana Pro',
    badge: 'Studio Quality',
    note: 'Advanced reasoning for complex reflections & lighting',
  },
];

const API_KEY_STORAGE = 'celcius_gemini_api_key';
const MODEL_STORAGE = 'celcius_gemini_model';

export function getSavedApiKey(): string {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

export function saveApiKey(key: string): void {
  try {
    if (key.trim()) {
      localStorage.setItem(API_KEY_STORAGE, key.trim());
    } else {
      localStorage.removeItem(API_KEY_STORAGE);
    }
  } catch {
    // ignore storage errors
  }
}

export function getSavedModel(): GeminiImageModel {
  try {
    const val = localStorage.getItem(MODEL_STORAGE) as GeminiImageModel | null;
    if (val && GEMINI_MODELS.some((m) => m.id === val)) return val;
  } catch {
    // ignore
  }
  return 'gemini-nano-banana-2.1';
}

export function saveModel(model: GeminiImageModel): void {
  try {
    localStorage.setItem(MODEL_STORAGE, model);
  } catch {
    // ignore
  }
}

export async function checkServerKeyStatus(): Promise<boolean> {
  try {
    const res = await fetch('/api/visualize/status');
    if (!res.ok) return false;
    const data = (await res.json()) as { configured?: boolean };
    return Boolean(data.configured);
  } catch {
    return false;
  }
}

export function buildLiftPrompt(lift: LiftModel): string {
  return `Place the selected ${lift.name} (${lift.colorFinish}) realistically inside the provided home interior photo. Use the second reference image showing the exact ${lift.promptDetail} so the design, frame color, glass tint, doors, and floor match authentically. Match room perspective, floor reflections, natural lighting, shadows, and ceiling height seamlessly while keeping the rest of the room unchanged.`;
}

export async function urlToBase64(url: string): Promise<{ base64: string; mimeType: string }> {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Unable to load lift reference image.');
  const blob = await res.blob();
  return blobToBase64(blob);
}

export function blobToBase64(blob: Blob): Promise<{ base64: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const match = result.match(/^data:([^;]+);base64,(.+)$/);
      if (!match) return reject(new Error('Invalid image encoding.'));
      resolve({ mimeType: match[1], base64: match[2] });
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(blob);
  });
}

/**
 * Downscales large uploaded photos (max 1280px) so Gemini uploads are crisp & fast.
 */
export function compressImageFile(file: File | Blob, maxDim = 1280): Promise<{
  dataUrl: string;
  base64: string;
  mimeType: string;
}> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = maxDim / Math.max(width, height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Canvas context unavailable.'));
      ctx.drawImage(img, 0, 0, width, height);
      const mimeType = 'image/jpeg';
      const dataUrl = canvas.toDataURL(mimeType, 0.88);
      const base64 = dataUrl.split(',')[1] || '';
      resolve({ dataUrl, base64, mimeType });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not decode the selected image.'));
    };
    img.src = url;
  });
}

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

export interface VisualizeResult {
  dataUrl: string;
  model: string;
  source: 'server' | 'client';
}

export async function generateLiftVisualization(params: {
  roomBase64: string;
  roomMimeType: string;
  lift: LiftModel;
  apiKey?: string;
  model: GeminiImageModel;
  useServerProxy: boolean;
}): Promise<VisualizeResult> {
  const prompt = buildLiftPrompt(params.lift);
  const liftRef = await urlToBase64(params.lift.image);

  // 1. Prefer server proxy if server GEMINI_API_KEY is configured and user hasn't overridden with a custom key
  if (params.useServerProxy && !params.apiKey) {
    const res = await fetch('/api/visualize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt,
        roomImageBase64: params.roomBase64,
        roomMimeType: params.roomMimeType,
        liftImageBase64: liftRef.base64,
        liftMimeType: liftRef.mimeType,
        model: params.model,
      }),
    });

    const data = (await res.json()) as {
      imageBase64?: string;
      mimeType?: string;
      error?: string;
      code?: string;
    };
    if (!res.ok || !data.imageBase64) {
      throw new Error(data.error || 'Server Gemini visualization failed.');
    }
    return {
      dataUrl: `data:${data.mimeType || 'image/png'};base64,${data.imageBase64}`,
      model: params.model,
      source: 'server',
    };
  }

  // 2. Direct browser call with user-supplied API key
  const key = params.apiKey?.trim();
  if (!key) {
    const err = new Error('NO_API_KEY');
    err.name = 'NoApiKeyError';
    throw err;
  }

  const upstream = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/interactions',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': key,
        'Api-Revision': '2026-05-20',
      },
      body: JSON.stringify({
        model: params.model,
        input: [
          { type: 'text', text: prompt },
          { type: 'image', mime_type: params.roomMimeType, data: params.roomBase64 },
          { type: 'image', mime_type: liftRef.mimeType, data: liftRef.base64 },
        ],
      }),
    }
  );

  const data = (await upstream.json()) as Record<string, unknown>;
  if (!upstream.ok) {
    const msg =
      (data?.error as { message?: string } | undefined)?.message ||
      `Gemini API error (${upstream.status}). Check your API key and model tier.`;
    throw new Error(msg);
  }

  const output = extractOutputImage(data);
  if (!output) {
    throw new Error(
      'Gemini responded without an image. Please try another photo or switch to Nano Banana 2.1 in Settings.'
    );
  }

  return {
    dataUrl: `data:${output.mimeType};base64,${output.data}`,
    model: params.model,
    source: 'client',
  };
}

/**
 * Generates an instant client-side draft composite (for quick placement preview without an API key)
 * by knocking out pure white outer background via flood-fill and adding realistic shadow + reflection.
 */
export async function renderInstantDraftComposite(params: {
  roomDataUrl: string;
  liftImageUrl: string;
  offsetX?: number; // 0..1 relative horizontal center
  offsetY?: number; // 0..1 relative bottom baseline
  scale?: number; // height ratio vs room height
}): Promise<string> {
  const { roomDataUrl, liftImageUrl, offsetX = 0.34, offsetY = 0.87, scale = 0.72 } = params;

  const loadImg = (src: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Failed to load image for draft preview.'));
      img.src = src;
    });

  const [roomImg, liftImg] = await Promise.all([loadImg(roomDataUrl), loadImg(liftImageUrl)]);

  const canvas = document.createElement('canvas');
  canvas.width = roomImg.naturalWidth || roomImg.width;
  canvas.height = roomImg.naturalHeight || roomImg.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable.');

  ctx.drawImage(roomImg, 0, 0, canvas.width, canvas.height);

  // Extract lift cutout by flood-filling near-white background connected to edges
  const off = document.createElement('canvas');
  off.width = Math.min(liftImg.naturalWidth || 600, 720);
  off.height = Math.round(off.width * (liftImg.naturalHeight / liftImg.naturalWidth));
  const octx = off.getContext('2d');
  if (!octx) throw new Error('Offscreen canvas unavailable.');
  octx.drawImage(liftImg, 0, 0, off.width, off.height);

  const imgData = octx.getImageData(0, 0, off.width, off.height);
  const d = imgData.data;
  const w = off.width;
  const h = off.height;
  const visited = new Uint8Array(w * h);
  const stack: number[] = [];

  const isBg = (idx: number) => {
    const r = d[idx * 4];
    const g = d[idx * 4 + 1];
    const b = d[idx * 4 + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return r > 228 && g > 228 && b > 226 && maxC - minC < 26;
  };

  for (let x = 0; x < w; x++) {
    stack.push(x);
    stack.push((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    stack.push(y * w);
    stack.push(y * w + (w - 1));
  }

  while (stack.length) {
    const cur = stack.pop()!;
    if (visited[cur]) continue;
    visited[cur] = 1;
    if (!isBg(cur)) continue;
    d[cur * 4 + 3] = 0;
    const x = cur % w;
    const y = (cur - x) / w;
    if (x > 0 && !visited[cur - 1]) stack.push(cur - 1);
    if (x < w - 1 && !visited[cur + 1]) stack.push(cur + 1);
    if (y > 0 && !visited[cur - w]) stack.push(cur - w);
    if (y < h - 1 && !visited[cur + w]) stack.push(cur + w);
  }

  // Softly feather edge pixels touching transparent background for crisp edges
  octx.putImageData(imgData, 0, 0);

  // Measure opaque bounding box
  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (d[(y * w + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const cropW = Math.max(1, maxX - minX);
  const cropH = Math.max(1, maxY - minY);

  const drawH = canvas.height * scale;
  const drawW = drawH * (cropW / cropH);
  const drawX = canvas.width * offsetX - drawW / 2;
  const drawY = canvas.height * offsetY - drawH;

  // Floor contact shadow
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(
    drawX + drawW / 2,
    drawY + drawH - 2,
    drawW * 0.08,
    drawX + drawW / 2,
    drawY + drawH - 2,
    drawW * 0.72
  );
  shadowGrad.addColorStop(0, 'rgba(15, 23, 42, 0.36)');
  shadowGrad.addColorStop(0.5, 'rgba(15, 23, 42, 0.14)');
  shadowGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.translate(0, 0);
  ctx.scale(1, 1);
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(drawX + drawW / 2, drawY + drawH - 4, drawW * 0.68, drawW * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle floor reflection
  ctx.save();
  ctx.globalAlpha = 0.14;
  ctx.translate(drawX, drawY + drawH * 2 - 4);
  ctx.scale(1, -0.35);
  ctx.drawImage(off, minX, minY, cropW, cropH, 0, 0, drawW, drawH);
  ctx.restore();

  // Main lift image
  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetX = 12;
  ctx.shadowOffsetY = 6;
  ctx.drawImage(off, minX, minY, cropW, cropH, drawX, drawY, drawW, drawH);
  ctx.restore();

  // Subtle badge watermark noting draft composite vs AI render
  ctx.save();
  const padX = Math.max(14, canvas.width * 0.015);
  const padY = Math.max(10, canvas.height * 0.014);
  const fontSize = Math.max(13, Math.round(canvas.width * 0.015));
  ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
  const text = 'DRAFT PLACEMENT PREVIEW • Add Gemini Key for Photorealistic AI Blend';
  const tw = ctx.measureText(text).width;
  const bw = tw + padX * 2;
  const bh = fontSize + padY * 1.4;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.76)';
  ctx.beginPath();
  ctx.roundRect(padX, canvas.height - bh - padY, bw, bh, 999);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(text, padX * 2, canvas.height - padY - bh * 0.34);
  ctx.restore();

  return canvas.toDataURL('image/jpeg', 0.92);
}
