import { createDevRevSession } from '../lib/devrev.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const result = await createDevRevSession({
    user_ref: req.query.user_ref,
    account_ref: req.query.account_ref,
    display_name: req.query.display_name
  });

  return res.status(result.status).json(result.body);
}
