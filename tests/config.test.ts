import { describe, expect, it } from 'vitest';
import { loadConfig } from '../server/config';

describe('server config', () => {
  it('falls back to Render RENDER_EXTERNAL_URL when PUBLIC_URL is unset', () => {
    const loaded = loadConfig({
      PORT: '10000',
      TRUST_PROXY: '1',
      RENDER_EXTERNAL_URL: 'https://quickdrop-demo.onrender.com/',
    });
    expect(loaded.port).toBe(10000);
    expect(loaded.trustProxy).toBe(1);
    expect(loaded.publicUrl).toBe('https://quickdrop-demo.onrender.com');
  });

  it('prefers explicit PUBLIC_URL over RENDER_EXTERNAL_URL', () => {
    const loaded = loadConfig({
      PUBLIC_URL: 'https://drop.example.com/path',
      RENDER_EXTERNAL_URL: 'https://quickdrop-demo.onrender.com',
    });
    expect(loaded.publicUrl).toBe('https://drop.example.com');
  });

  it('rejects non-HTTPS RENDER_EXTERNAL_URL values', () => {
    expect(() => loadConfig({ RENDER_EXTERNAL_URL: 'http://quickdrop-demo.onrender.com' })).toThrow();
  });
});
