import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const AUTH_TOKENS_URL = 'https://api.devrev.ai/auth-tokens.create';

/** Default Plug app id for Serena Health demo (also in public/config.json). */
export const DEFAULT_PLUG_APP_ID =
  'DvRvStPZG9uOmNvcmU6ZHZydi11cy0xOmRldm8vMUxMUUdKVmxycjpwbHVnX3NldHRpbmcvMV9ffHxfXzIwMjYtMDEtMDcgMTY6Mzg6MzUuMjQ5MjU2NDgzICswMDAwIFVUQw==';

function sanitizeAppId(id) {
  if (!id || typeof id !== 'string') return '';
  return id.split('xlxendsDvRv')[0].trim();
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
  const raw =
    process.env.DEVREV_APP_ID ||
    process.env.PLUG_WIDGET_APP_ID ||
    process.env.DEVREV_PLUG_APP_ID ||
    cfg.plugAppId ||
    '';
  return sanitizeAppId(raw) || DEFAULT_PLUG_APP_ID;
}

function getPlugAat() {
  return process.env.DEVREV_AAT || process.env.PLUG_AAT || '';
}

/** rev_info for auth-tokens.create — https://developer.devrev.ai/sdks/web/user-identity */
export function buildRevInfo(overrides = {}) {
  const cfg = getPublicConfig();
  const demo = cfg.revInfo || {};

  const userRef =
    overrides.user_ref ||
    process.env.DEVREV_USER_REF ||
    demo.user_ref ||
    'patient@serenahealth.demo';

  const accountRef =
    overrides.account_ref ||
    process.env.DEVREV_ACCOUNT_REF ||
    demo.account_ref ||
    'serenahealth.demo';

  const workspaceRef =
    overrides.workspace_ref ||
    process.env.DEVREV_WORKSPACE_REF ||
    demo.workspace_ref;

  const revInfo = {
    user_ref: userRef,
    account_ref: accountRef,
    user_traits: {
      email: overrides.email || demo.email || userRef,
      display_name:
        overrides.display_name ||
        demo.display_name ||
        'Serena Health Demo Patient'
    },
    account_traits: {
      display_name: demo.account_display_name || 'Serena Health',
      domains: demo.domains || ['serenahealth.demo']
    }
  };

  if (workspaceRef) {
    revInfo.workspace_ref = workspaceRef;
    revInfo.workspace_traits = {
      display_name: demo.workspace_display_name || 'Serena Health App',
      custom_fields: {}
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
      body: {
        success: false,
        error: 'Set DEVREV_APP_ID in Vercel environment variables.'
      }
    };
  }

  if (!aat) {
    return {
      ok: false,
      status: 503,
      body: {
        success: false,
        error:
          'Set DEVREV_AAT (Application Access Token from DevRev → Settings → Support → Plug Tokens). Session tokens must be created on the server.'
      }
    };
  }

  const response = await fetch(AUTH_TOKENS_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json, text/plain, */*',
      'Content-Type': 'application/json',
      Authorization: aat
    },
    body: JSON.stringify({ rev_info: buildRevInfo(overrides) })
  });

  const data = await response.json();

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      body: {
        success: false,
        error: data.message || data.error || 'Failed to create DevRev session'
      }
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
