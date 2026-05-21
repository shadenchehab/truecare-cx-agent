import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createDevRevSession, getPlugAppId } from '../api/lib/devrev.js';

const root = join(fileURLToPath(new URL('..', import.meta.url)), 'public');
const port = Number(process.env.PORT) || 3456;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

function sendJson(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${port}`);
  const path = url.pathname;

  try {
    if (path === '/api/devrev/config' && req.method === 'GET') {
      const appId = getPlugAppId();
      return sendJson(res, 200, {
        app_id: appId || null,
        widgetAppId: appId || null,
        configured: Boolean(appId)
      });
    }

    if (path === '/api/devrev/session' && req.method === 'GET') {
      const result = await createDevRevSession();
      return sendJson(res, result.status, result.body);
    }

    let filePath = join(root, path === '/' ? 'index.html' : path);
    if (!extname(filePath)) filePath += '.html';
    const data = await readFile(filePath);
    const type = MIME[extname(filePath)] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type });
    res.end(data);
  } catch (err) {
    if (err.code === 'ENOENT') {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    console.error(err);
    sendJson(res, 500, { success: false, error: err.message });
  }
});

server.listen(port, () => {
  console.log(`TrueCare CX demo → http://localhost:${port}`);
});
