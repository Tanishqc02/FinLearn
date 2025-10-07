// backend/utils/hashing.js
import crypto from 'crypto';

export function identityHash(email='', phone='') {
  const text = (email||'').trim().toLowerCase() + '|' + (phone||'').trim();
  return crypto.createHash('sha256').update(text).digest('hex');
}
