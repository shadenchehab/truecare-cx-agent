#!/usr/bin/env node
/**
 * Run: npm run test:session
 */
import { createDevRevSession, getPlugAppId } from '../api/lib/devrev.js';
import { PLUG_AAT } from '../api/lib/devrev.credentials.js';

function tokenTypeFromJwt(aat) {
  try {
    const part = aat.split('.')[1];
    const json = Buffer.from(part.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString(
      'utf8'
    );
    return JSON.parse(json)['http://devrev.ai/token_type'] || 'unknown';
  } catch {
    return 'unknown';
  }
}

const appId = getPlugAppId();
console.log('Plug App ID:', appId ? `${appId.slice(0, 24)}…` : '(missing)');
console.log('Token type:', tokenTypeFromJwt(PLUG_AAT));

const result = await createDevRevSession();
if (result.ok) {
  console.log('OK — session token created (adam@demo.com / demo.com)');
  console.log('access_token:', `${result.body.access_token?.slice(0, 20)}…`);
  process.exit(0);
}

console.error('FAILED:', result.body.error);
if (result.body.token_type) console.error('token_type:', result.body.token_type);
if (result.body.devrev) {
  console.error('DevRev response:', JSON.stringify(result.body.devrev, null, 2));
}
console.error('\nFix:');
console.error('  DevRev → Plug Tokens → New token → private Application Access Token (session:rev)');
console.error('  Paste into api/lib/devrev.credentials.js as PLUG_AAT');
console.error('  Widget still works without session if widgetAppId + allowed domains are set.');
process.exit(1);
