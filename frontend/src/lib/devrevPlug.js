const PLUG_SCRIPT_URL = 'https://plug-platform.devrev.ai/static/plug.js';

function waitForPlugSdk(maxAttempts = 30) {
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

export async function initializeDevRevPlug(shouldOpen = false) {
  if (typeof window === 'undefined') return;

  try {
    const response = await fetch('/api/devrev/session');
    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error('DevRev Plug:', data.error || 'Session request failed');
      return;
    }

    const plugSDK = await waitForPlugSdk();

    plugSDK.init({
      app_id: data.app_id,
      enable_session_recording: true,
      session_token: data.access_token
    });

    if (shouldOpen && plugSDK.open) {
      setTimeout(() => plugSDK.open(), 500);
    }
  } catch (error) {
    console.error('DevRev Plug: failed to initialize', error);
  }
}

export function loadDevRevPlugScript() {
  if (typeof window === 'undefined') return;

  if (document.querySelector('script[src*="plug.js"]')) {
    initializeDevRevPlug(false);
    return;
  }

  const script = document.createElement('script');
  script.src = PLUG_SCRIPT_URL;
  script.type = 'text/javascript';
  script.onload = () => initializeDevRevPlug(false);
  script.onerror = () => console.error('DevRev Plug: failed to load plug.js');
  document.head.appendChild(script);
}
