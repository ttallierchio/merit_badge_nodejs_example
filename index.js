const http = require('http');

const port = process.env.PORT || 3000;
const host = process.env.HOST || '0.0.0.0';

const { createServer } = require('./app');

const server = createServer();

if (require.main === module) {
  server.listen(port, host, () => {
    console.log(`Server running on ${host}:${port}`);
    console.log('In Codespaces: open the forwarded port in the Codespaces Ports view.');
    console.log('Hello from Node.js (CLI)');
  });
}

module.exports = { createServer };
