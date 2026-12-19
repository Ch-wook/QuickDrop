import 'dotenv/config';
import { connectionAccess } from '../shared/connection-url';

function numberEnv(env: NodeJS.ProcessEnv, name: string, fallback: number, min = 1, max = Number.MAX_SAFE_INTEGER) {
  const value = Number(env[name] ?? fallback);
  if (!Number.isSafeInteger(value) || value < min || value > max) throw new Error(`Invalid ${name}`);
  return value;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env) {
  const rawPublicUrl = env.PUBLIC_URL || env.RENDER_EXTERNAL_URL || '';
  const publicUrl = rawPublicUrl ? new URL(rawPublicUrl).origin : '';
  const turnSecret = env.TURN_SECRET || '';
  const turnUrls = (env.TURN_URL || '').split(',').map(url => url.trim()).filter(Boolean);
  if (turnUrls.some(url => !/^turns?:[^\s]+$/.test(url))) throw new Error('TURN_URL must contain turn: or turns: URLs');
  if (turnSecret && (turnSecret.length < 32 || !turnUrls.length)) throw new Error('TURN_SECRET requires at least 32 characters and TURN_URL');
  if (turnUrls.length && !turnSecret && (!env.TURN_USERNAME || !env.TURN_PASSWORD)) throw new Error('TURN_URL requires TURN_SECRET or TURN_USERNAME and TURN_PASSWORD');
  if (publicUrl && !/^https?:\/\//.test(publicUrl)) throw new Error('PUBLIC_URL must use HTTP(S)');
  if (publicUrl && connectionAccess(publicUrl) !== 'ready') throw new Error('PUBLIC_URL must be an HTTPS origin reachable from both devices, not localhost or an HTTP LAN address.');
  return {
    port: numberEnv(env, 'PORT', 3000, 0, 65535),
    host: env.HOST || '0.0.0.0',
    roomTtl: numberEnv(env, 'ROOM_TTL', 600000),
    trustProxy: numberEnv(env, 'TRUST_PROXY', 0, 0, 10),
    joinRateLimit: numberEnv(env, 'JOIN_RATE_LIMIT', 10, 1, 1000),
    publicUrl,
    turnSecret,
    turnCredentialTtl: numberEnv(env, 'TURN_CREDENTIAL_TTL', 3600, 600, 86400),
    maxFileSize: numberEnv(env, 'MAX_FILE_SIZE', 209715200, 1, 1073741824),
    maxSessionBytes: numberEnv(env, 'MAX_SESSION_BYTES', 209715200, 1, 2147483648),
    iceServers: [
      ...(env.STUN_URL === '' ? [] : [{
        urls: env.STUN_URL
          ? env.STUN_URL.split(',').map(url => url.trim()).filter(Boolean)
          : ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302', 'stun:stun.cloudflare.com:3478'],
      }]),
      ...(turnUrls.length ? [{ urls: turnUrls, username: turnSecret ? undefined : env.TURN_USERNAME, credential: turnSecret ? undefined : env.TURN_PASSWORD }] : []),
    ] as { urls: string | string[]; username?: string; credential?: string }[],
  };
}

export const config = loadConfig();
export type Config = typeof config;
