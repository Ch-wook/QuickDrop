import { describe, expect, it } from 'vitest';
import type { Transfer } from '../shared/protocol';
import { filterTransfers, formatRemaining, formatTransferSpeed, normalizeJoinCode } from '../client/ux-helpers';

const base: Transfer = {
  id: '1',
  kind: 'text',
  direction: 'sent',
  time: 1000,
  status: 'complete',
  bytes: 0,
};

describe('UX helpers', () => {
  it('normalizes pasted 6-digit codes with spaces or separators', () => {
    expect(normalizeJoinCode('123 456')).toBe('123456');
    expect(normalizeJoinCode(' 98-76-54 ')).toBe('987654');
    expect(normalizeJoinCode('12ab345678')).toBe('123456');
  });

  it('formats waiting room remaining countdown cleanly', () => {
    expect(formatRemaining(61000, 1000)).toBe('1:00');
    expect(formatRemaining(9500, 1000)).toBe('0:09');
    expect(formatRemaining(500, 1000)).toBe('0:00');
  });

  it('formats active transfer speed after initial warmup', () => {
    expect(formatTransferSpeed(5000, 1000, 1200)).toBe('');
    expect(formatTransferSpeed(0, 1000, 3000)).toBe('');
    expect(formatTransferSpeed(512, 1000, 2000)).toBe('512 B/s');
    expect(formatTransferSpeed(1024 * 50, 1000, 2000)).toBe('50.0 KB/s');
    expect(formatTransferSpeed(1048576 * 5, 1000, 3000)).toBe('2.5 MB/s');
  });

  it('filters transfers by category and search keyword', () => {
    const items: Transfer[] = [
      { ...base, id: '1', kind: 'text', text: '회의 메모 정리' },
      { ...base, id: '2', kind: 'link', text: 'https://render.com/docs' },
      { ...base, id: '3', kind: 'file', name: 'Report_Final.PDF', size: 100 },
    ];
    expect(filterTransfers(items, 'all', '')).toHaveLength(3);
    expect(filterTransfers(items, 'files', '').map(item => item.id)).toEqual(['3']);
    expect(filterTransfers(items, 'messages', '').map(item => item.id)).toEqual(['1', '2']);
    expect(filterTransfers(items, 'all', 'render').map(item => item.id)).toEqual(['2']);
    expect(filterTransfers(items, 'all', 'report').map(item => item.id)).toEqual(['3']);
    expect(filterTransfers(items, 'messages', 'report')).toEqual([]);
  });
});
