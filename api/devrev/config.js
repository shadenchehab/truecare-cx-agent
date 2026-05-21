import { getPlugAppId } from '../lib/devrev.js';

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const appId = getPlugAppId();
  res.status(200).json({
    app_id: appId || null,
    widgetAppId: appId || null,
    configured: Boolean(appId)
  });
}
