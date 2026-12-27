import { isSafeHttpUrl } from '../data/portfolioData';

export interface StoredVideoMeta {
  name: string;
  size: number;
  type: string;
  updatedAt: number;
}

export interface StoredVideoRecord extends StoredVideoMeta {
  blob: Blob;
}

export interface ParsedVideoSource {
  kind: 'iframe' | 'video' | 'link';
  embedUrl: string;
  provider: string;
}

const DB_NAME = 'leonel_portfolio_media_v1';
const DB_VERSION = 1;
const STORE_NAME = 'videos';
const VIDEO_KEY = 'capstone_demo_video';

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not available in this browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Unable to open local video storage.'));
  });
}

export async function saveUploadedDemoVideo(file: File): Promise<StoredVideoRecord> {
  const db = await openMediaDb();
  const record: StoredVideoRecord = {
    name: file.name,
    size: file.size,
    type: file.type || 'video/mp4',
    updatedAt: Date.now(),
    blob: file,
  };

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record, VIDEO_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Unable to save video in this browser.'));
  });

  db.close();
  return record;
}

export async function loadUploadedDemoVideo(): Promise<StoredVideoRecord | null> {
  try {
    const db = await openMediaDb();
    const result = await new Promise<StoredVideoRecord | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(VIDEO_KEY);
      req.onsuccess = () => resolve((req.result as StoredVideoRecord | undefined) ?? null);
      req.onerror = () => reject(req.error ?? new Error('Unable to read saved video.'));
    });
    db.close();
    if (!result || !(result.blob instanceof Blob)) return null;
    return result;
  } catch {
    return null;
  }
}

export async function deleteUploadedDemoVideo(): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(VIDEO_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Unable to remove saved video.'));
    });
    db.close();
  } catch {
    // Ignore storage cleanup errors in restricted browsing modes
  }
}

export function formatVideoSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function parseVideoSource(rawUrl: string): ParsedVideoSource | null {
  const trimmed = rawUrl.trim();
  if (!isSafeHttpUrl(trimmed)) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
  const path = parsed.pathname;

  // Direct HTML5 video file
  if (/\.(mp4|webm|mov|m4v|ogg|ogv)$/i.test(path)) {
    return { kind: 'video', embedUrl: trimmed, provider: 'Direct Video' };
  }

  // Google Drive share link -> /preview embed
  if (host === 'drive.google.com') {
    const fileMatch = path.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const id = fileMatch?.[1] ?? parsed.searchParams.get('id');
    if (id && /^[a-zA-Z0-9_-]{10,}$/.test(id)) {
      return {
        kind: 'iframe',
        embedUrl: `https://drive.google.com/file/d/${id}/preview`,
        provider: 'Google Drive',
      };
    }
  }

  // YouTube
  if (host === 'youtu.be') {
    const id = path.replace('/', '').split('/')[0];
    if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        kind: 'iframe',
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
        provider: 'YouTube',
      };
    }
  }
  if (host === 'youtube.com' || host === 'm.youtube.com') {
    let id = parsed.searchParams.get('v');
    if (!id) {
      const altMatch = path.match(/\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{6,20})/);
      id = altMatch?.[1] ?? null;
    }
    if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        kind: 'iframe',
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
        provider: 'YouTube',
      };
    }
  }

  // Vimeo
  if (host === 'vimeo.com') {
    const match = path.match(/\/(\d{5,})/);
    if (match?.[1]) {
      return {
        kind: 'iframe',
        embedUrl: `https://player.vimeo.com/video/${match[1]}`,
        provider: 'Vimeo',
      };
    }
  }

  // Loom
  if (host === 'loom.com') {
    const match = path.match(/\/(?:share|embed)\/([a-zA-Z0-9]+)/);
    if (match?.[1]) {
      return {
        kind: 'iframe',
        embedUrl: `https://www.loom.com/embed/${match[1]}`,
        provider: 'Loom',
      };
    }
  }

  return { kind: 'link', embedUrl: trimmed, provider: 'External Link' };
}
