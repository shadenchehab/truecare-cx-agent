import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PLUG_APP_ID, PLUG_AAT } from './devrev.credentials.js';

const AUTH_TOKENS_URL = 'https://api.devrev.ai/auth-tokens.create';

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
  return sanitizeAppId(PLUG_APP_ID || cfg.plugAppId || '');
}

function getPlugAat() {
  return PLUG_AAT || '';
}

/** rev_info for auth-tokens.create — https://developer.devrev.ai/sdks/web/user-identity */
export function buildRevInfo(overrides = {}) {
  const cfg = getPublicConfig();
  const demo = cfg.revInfo || {};

  const userRef = overrides.user_ref || demo.user_ref || 'patient@serenahealth.demo';
  const accountRef = overrides.account_ref || demo.account_ref || 'serenahealth.demo';
  const workspaceRef = overrides.workspace_ref || demo.workspace_ref;

  const revInfo = {
    user_ref: userRef,
    account_ref: accountRef,
    user_traits: {
      email: overrides.email || demo.email || userRef,
      display_name:
        overrides.display_name || demo.display_name || 'Serena Health Demo Patient'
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
