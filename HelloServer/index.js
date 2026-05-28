const http = require('http');

const port = 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain');

  // Route handling
  switch (req.url) {
    case '/':
      res.statusCode = 200;
      res.end('Hello! Welcome to the main page.\n');
      break;
    case '/about':
      res.statusCode = 200;
      res.end('This is the About page. Here you can find more information.\n');
      break;
    case '/api/status':
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ status: 'Server is running', uptime: process.uptime() }));
      break;
    default:
      res.statusCode = 404;
      res.end('404 Not Found. Please try a different route.\n');
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
  console.log('Available routes:');
  console.log('  - /');
  console.log('  - /about');
  console.log('  - /api/status');
});
