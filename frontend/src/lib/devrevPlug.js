const PLUG_SCRIPT_URL = 'https://plug-platform.devrev.ai/static/plug.js';
const AUTH_TOKENS_URL = 'https://api.devrev.ai/auth-tokens.create';

const DEFAULT_USER_REF = 'user@demo.com';
const DEFAULT_ACCOUNT_REF = 'demo.com';

function getConfig() {
  return {
    appId: import.meta.env.VITE_DEVREV_APP_ID,
    aat: import.meta.env.VITE_DEVREV_AAT,
    userRef: import.meta.env.VITE_DEVREV_USER_REF || DEFAULT_USER_REF,
    accountRef: import.meta.env.VITE_DEVREV_ACCOUNT_REF || DEFAULT_ACCOUNT_REF,
    enableSessionRecording:
      import.meta.env.VITE_DEVREV_SESSION_RECORDING !== 'false'
  };
}

export function initializeDevRevPlug(shouldOpen = false) {
  if (typeof window === 'undefined') return;

  const { appId, aat, userRef, accountRef, enableSessionRecording } = getConfig();

  if (!appId || !aat) {
    console.warn(
      'DevRev Plug: set VITE_DEVREV_APP_ID and VITE_DEVREV_AAT in .env (see .env.example)'
    );
    return;
  }

  if (!window.plugSDK?.init) {
    console.error('DevRev Plug: plugSDK is not available.');
    return;
  }

  fetch(AUTH_TOKENS_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json, text/plain, */*',
      Authorization: aat,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      rev_info: {
        user_ref: userRef,
        account_ref: accountRef
      }
    })
  })
    .then((response) => response.json())
    .then((data) => {
      window.plugSDK.init({
        app_id: appId,
        enable_session_recording: enableSessionRecording,
        session_token: data.access_token
      });

      if (shouldOpen && window.plugSDK.open) {
        setTimeout(() => window.plugSDK.open(), 500);
      }
    })
    .catch((error) => console.error('DevRev Plug: failed to initialize', error));
}

export function loadDevRevPlugScript() {
  if (typeof window === 'undefined') return;

  if (document.querySelector('script[src*="plug.js"]')) {
    if (window.plugSDK) {
      initializeDevRevPlug(false);
    }
    return;
  }

  const script = document.createElement('script');
  script.src = PLUG_SCRIPT_URL;
  script.type = 'text/javascript';
  script.onload = () => initializeDevRevPlug(false);
  document.head.appendChild(script);
}
