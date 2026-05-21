const AUTH_TOKENS_URL = 'https://api.devrev.ai/auth-tokens.create';

function sanitizeAppId(id) {
  if (!id || typeof id !== 'string') return '';
  // Strip common copy-paste corruption from Plug Unique App ID
  return id.split('xlxendsDvRv')[0].trim();
}

export function getPlugAppId() {
  const raw =
    process.env.DEVREV_APP_ID ||
    process.env.PLUG_WIDGET_APP_ID ||
    process.env.DEVREV_PLUG_APP_ID ||
    '';
  return sanitizeAppId(raw);
}

function getPlugAat() {
  return process.env.DEVREV_AAT || process.env.PLUG_AAT || '';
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
        error: 'Set DEVREV_APP_ID (or PLUG_WIDGET_APP_ID) in Vercel environment variables.'
      }
    };
  }

  if (!aat) {
    return {
      ok: true,
      status: 200,
      body: { success: true, app_id: appId, anonymous: true }
    };
  }

  const userRef = overrides.user_ref || process.env.DEVREV_USER_REF || 'patient@serenahealth.demo';
  const accountRef = overrides.account_ref || process.env.DEVREV_ACCOUNT_REF || 'serenahealth.demo';

  const response = await fetch(AUTH_TOKENS_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: aat
    },
    body: JSON.stringify({
      rev_info: {
        user_ref: userRef,
        account_ref: accountRef,
        user_traits: {
          email: userRef,
          display_name: overrides.display_name || 'Demo Patient'
        },
        account_traits: {
          display_name: 'Serena Health',
          domains: ['serenahealth.demo']
        }
      }
    })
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
