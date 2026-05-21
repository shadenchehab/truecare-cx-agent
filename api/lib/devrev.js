import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PLUG_APP_ID, PLUG_AAT } from './devrev.credentials.js';

const AUTH_TOKENS_URL = 'https://api.devrev.ai/auth-tokens.create';

function normalizeAppId(id) {
  if (!id || typeof id !== 'string') return '';
  return id.trim();
}

let cachedPublicConfig = null;

function getPublicConfig() {
  if (cachedPublicConfig !== null) return cachedPublicConfig;
  const paths = [
    join(process.cwd(), 'public', 'config.json'),
    join(process.cwd(), 'config.json')
  ];
  for (const p of paths) {
    try {
      cachedPublicConfig = JSON.parse(readFileSync(p, 'utf8'));
      return cachedPublicConfig;
    } catch {
      /* try next path */
    }
  }
  cachedPublicConfig = {};
  return cachedPublicConfig;
}

export function getPlugAppId() {
  const cfg = getPublicConfig();
  return normalizeAppId(cfg.widgetAppId || PLUG_APP_ID || cfg.plugAppId || '');
}

function getPlugAat() {
  return PLUG_AAT || '';
}

/** Decode JWT payload to inspect token type (no signature verify). */
function getAatTokenType(aat) {
  try {
    const part = aat.split('.')[1];
    if (!part) return null;
    const json = Buffer.from(part.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString(
      'utf8'
    );
    const payload = JSON.parse(json);
    return payload['http://devrev.ai/token_type'] || payload.token_type || null;
  } catch {
    return null;
  }
}

/** rev_info for auth-tokens.create — https://developer.devrev.ai/sdks/web/user-identity */
export function buildRevInfo(overrides = {}) {
  const cfg = getPublicConfig();
  const demo = cfg.revInfo || {};

  const userRef = overrides.user_ref || demo.user_ref || 'adam@demo.com';
  const accountRef = overrides.account_ref || demo.account_ref || 'demo.com';

  /* Minimal shape (banking / playground pattern) — extra traits can trigger 400 in some orgs */
  const revInfo = {
    user_ref: userRef,
    account_ref: accountRef
  };

  if (demo.email || overrides.email) {
    revInfo.user_traits = {
      email: overrides.email || demo.email,
      display_name: overrides.display_name || demo.display_name || 'Adam'
    };
  }

  if (demo.domains?.length) {
    revInfo.account_traits = {
      display_name: demo.account_display_name || 'Demo',
      domains: demo.domains
    };
  }

  return revInfo;
}

export async function createDevRevSession(overrides = {}) {
  const appId = getPlugAppId();
  const aat = getPlugAat();

  if (!appId) {
    return {
      ok: false,
      status: 503,
      body: { success: false, error: 'Set PLUG_APP_ID in api/lib/devrev.credentials.js' }
    };
  }

  if (!aat) {
    return {
      ok: false,
      status: 503,
      body: {
        success: false,
        error: 'Set PLUG_AAT in api/lib/devrev.credentials.js (DevRev → Plug Tokens).'
      }
    };
  }

  const tokenType = getAatTokenType(aat);
  if (tokenType && String(tokenType).includes('public')) {
    return {
      ok: false,
      status: 400,
      body: {
        success: false,
        error:
          'PLUG_AAT is a public token (aat:public). It cannot create server sessions. In DevRev → Settings → Support → Plug Tokens, create a private Application Access Token (not public) and replace PLUG_AAT.',
        token_type: tokenType
      }
    };
  }

  let response;
  try {
    response = await fetch(AUTH_TOKENS_URL, {
      method: 'POST',
      headers: {
        Accept: 'application/json, text/plain, */*',
        'Content-Type': 'application/json',
        Authorization: aat
      },
      body: JSON.stringify({ rev_info: buildRevInfo(overrides) })
    });
  } catch (err) {
    const hint =
      err.cause?.code === 'ENOTFOUND'
        ? 'Cannot reach api.devrev.ai — check internet, VPN, or DNS.'
        : 'Network error calling DevRev.';
    return {
      ok: false,
      status: 503,
      body: { success: false, error: hint, detail: err.message }
    };
  }

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    const msg =
      data.message ||
      data.error ||
      (typeof data.debug === 'string' ? data.debug : null) ||
      data.type ||
      'Failed to create DevRev session';
    let hint = msg;
    if (response.status === 401) {
      hint =
        'Plug AAT expired or invalid — use a private Application Access Token from Plug Tokens (not public).';
    } else if (response.status === 400) {
      hint =
        'DevRev rejected auth-tokens.create (400). Use a private Plug AAT (not public). ' +
        'rev_info: adam@demo.com / demo.com. Details: ' +
        msg;
    }
    return {
      ok: false,
      status: response.status,
      body: { success: false, error: hint, devrev: data }
    };
  }

  return {
    ok: true,
    status: 200,
    body: {
      success: true,
      app_id: appId,
      access_token: data.access_token
    }
  };
}
