const AUTH_TOKENS_URL = 'https://api.devrev.ai/auth-tokens.create';

export const DEMO_IDENTITY = {
  user_ref: 'adam@demo.com',
  account_ref: 'demo.com',
  user_traits: {
    email: 'adam@demo.com',
    display_name: 'Adam Richardson'
  },
  account_traits: {
    display_name: 'VitalLink Demo',
    domains: ['demo.com']
  }
};

export async function createDevRevSession(overrides = {}) {
  const appId = process.env.DEVREV_APP_ID;
  const aat = process.env.DEVREV_AAT;

  if (!appId || !aat) {
    return {
      ok: false,
      status: 503,
      body: {
        success: false,
        error: 'DevRev not configured. Set DEVREV_APP_ID and DEVREV_AAT environment variables.'
      }
    };
  }

  const userRef = overrides.user_ref || process.env.DEVREV_USER_REF || DEMO_IDENTITY.user_ref;
  const accountRef = overrides.account_ref || process.env.DEVREV_ACCOUNT_REF || DEMO_IDENTITY.account_ref;

  const response = await fetch(AUTH_TOKENS_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json, text/plain, */*',
      Authorization: aat,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      rev_info: {
        user_ref: userRef,
        account_ref: accountRef,
        user_traits: {
          ...DEMO_IDENTITY.user_traits,
          email: userRef,
          ...overrides.user_traits
        },
        account_traits: {
          ...DEMO_IDENTITY.account_traits,
          ...overrides.account_traits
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
      access_token: data.access_token,
      user_ref: userRef,
      account_ref: accountRef
    }
  };
}
