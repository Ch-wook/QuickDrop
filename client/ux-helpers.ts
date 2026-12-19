import type { Transfer } from '../shared/protocol';

export type HistoryFilter = 'all' | 'files' | 'messages';

export function normalizeJoinCode(raw: string) {
  return raw.replace(/\D/g, '').slice(0, 6);
}

export function formatRemaining(expiresAt: number, now = Date.now()) {
  const seconds = Math.max(0, Math.ceil((expiresAt - now) / 1000));
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${String(remainder).padStart(2, '0')}`;
}

export function formatTransferSpeed(bytes: number, startedAt: number, now = Date.now()) {
  const elapsedMs = now - startedAt;
  if (bytes <= 0 || elapsedMs < 400) return '';
  const bytesPerSec = bytes / (elapsedMs / 1000);
  if (bytesPerSec < 1024) return `${Math.round(bytesPerSec)} B/s`;
  if (bytesPerSec < 1048576) return `${(bytesPerSec / 1024).toFixed(1)} KB/s`;
  return `${(bytesPerSec / 1048576).toFixed(1)} MB/s`;
}

export function filterTransfers(items: Transfer[], filter: HistoryFilter, query: string) {
  const normalized = query.trim().toLowerCase();
  return items.filter(item => {
    if (filter === 'files' && item.kind !== 'file') return false;
    if (filter === 'messages' && item.kind === 'file') return false;
    if (!normalized) return true;
    const haystack = item.kind === 'file' ? (item.name || '') : (item.text || '');
    return haystack.toLowerCase().includes(normalized);
  });
}
