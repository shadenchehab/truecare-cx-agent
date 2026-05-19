const PLUG_SCRIPT_URL = 'https://plug-platform.devrev.ai/static/plug.js';

const DEMO_USER_REF = 'adam@demo.com';
const DEMO_ACCOUNT_REF = 'demo.com';

let initPromise = null;

function waitForPlugSdk(maxAttempts = 50) {
  return new Promise((resolve, reject) => {
    let attempts = 0;
    const check = () => {
      if (window.plugSDK?.init) {
        resolve(window.plugSDK);
        return;
      }
      if (attempts++ >= maxAttempts) {
        reject(new Error('DevRev Plug: plugSDK did not load in time'));
        return;
      }
      setTimeout(check, 100);
    };
    check();
  });
}

function shutdownPlugIfNeeded() {
  if (window.plugSDK?.isPlugInitialized && window.plugSDK.shutdown) {
    window.plugSDK.shutdown();
  }
}

async function fetchSession() {
  const params = new URLSearchParams({
    user_ref: DEMO_USER_REF,
    account_ref: DEMO_ACCOUNT_REF
  });
  const response = await fetch(`/api/devrev/session?${params}`);
  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.error || `Session request failed (${response.status})`);
  }

  return data;
}

export async function initializeDevRevPlug(shouldOpen = false) {
  if (typeof window === 'undefined') return;

  shutdownPlugIfNeeded();

  const session = await fetchSession();
  const plugSDK = await waitForPlugSdk();

  plugSDK.init({
    app_id: session.app_id,
    enable_session_recording: true,
    session_token: session.access_token
  });

  if (shouldOpen && plugSDK.open) {
    setTimeout(() => plugSDK.open(), 500);
  }
}

export function bootDevRevPlug() {
  if (typeof window === 'undefined') return;

  if (!initPromise) {
    initPromise = (async () => {
      try {
        if (!window.plugSDK?.init) {
          await waitForPlugSdk();
        }
        await initializeDevRevPlug(false);
      } catch (error) {
        console.error('DevRev Plug:', error.message || error);
        initPromise = null;
      }
    })();
  }

  return initPromise;
}
