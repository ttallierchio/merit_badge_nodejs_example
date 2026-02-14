const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const { createServer } = require('../app');

test('GET /debug?fixme=1 returns debug OK (student exercise)', async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const res = await new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${addr.port}/debug?fixme=1`, (res) => {
      let body = '';
      res.on('data', (c) => (body += c));
      res.on('end', () => resolve({ statusCode: res.statusCode, body }));
    }).on('error', reject);
  });

  assert.strictEqual(res.statusCode, 200);
  assert.strictEqual(res.body, 'debug OK');

  server.close();
});
