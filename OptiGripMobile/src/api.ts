import { CONFIG } from "./config";

export async function getStatus() {
  const r = await fetch(`${CONFIG.API_BASE_URL}/api/status`);
  if (!r.ok) throw new Error(`Status request failed: ${r.status}`);
  return r.json();
}

export async function uploadReading(imageUri: string) {
  const form = new FormData();
  form.append("image", { uri: imageUri, name: "document.jpg", type: "image/jpeg" } as any);
  const r = await fetch(`${CONFIG.API_BASE_URL}/api/reading/ocr`, {
    method: "POST", body: form,
  });
  if (!r.ok) throw new Error(`OCR request failed: ${r.status}`);
  return r.json();
}

export async function sendWritingSession(payload: any) {
  const r = await fetch(`${CONFIG.API_BASE_URL}/api/writing/strokes`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error(`Writing request failed: ${r.status}`);
  return r.json();
}

export async function saveSettings(payload: any) {
  const r = await fetch(`${CONFIG.API_BASE_URL}/api/settings`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error(`Settings request failed: ${r.status}`);
  return r.json();
}
