const http = require('http');
const { URL } = require('url');

function createServer() {
  return http.createServer((req, res) => {
    const base = `http://${req.headers.host || 'localhost'}`;
    const url = new URL(req.url, base);
    if (url.pathname === '/debug') {
      const params = url.searchParams;
      if (!params.has('fizme')) {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('im broken, please fix me');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('debug OK');
      return;
    }

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello from Node.js!\n');
  });
}

module.exports = { createServer };
