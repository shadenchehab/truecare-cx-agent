import { createDevRevSession } from '../../backend/devrev.js';

/**
 * Vercel serverless route: GET /api/devrev/session
 * Creates a DevRev Plug session for Adam Richardson (adam@demo.com / demo.com).
 */
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const result = await createDevRevSession({
    user_ref: req.query.user_ref,
    account_ref: req.query.account_ref
  });

  return res.status(result.status).json(result.body);
}
