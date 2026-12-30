const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // Common custom header
  res.setHeader('X-Powered-By', 'Node.js-HTTP');

  if (method === 'GET' && url === '/') {
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=60',
      'X-Custom-Route': 'home',
    });
    return res.end('Hello! Welcome to the Assignment 3 Node.js HTTP Server.\n');
  }

  if (method === 'GET' && url === '/about') {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=120',
      'X-Custom-Route': 'about',
    });
    return res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>About - Assignment 3</title>
</head>
<body>
  <h1>About This Server</h1>
  <p>This HTML page is served using Node.js built-in <code>http.createServer()</code> with custom headers.</p>
  <p><a href="/">Home</a> | <a href="/info">Server Info (JSON)</a></p>
</body>
</html>`);
  }

  if (method === 'GET' && url === '/info') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Custom-Route': 'info',
    });
    const metadata = {
      server: 'Assignment 3 HTTP Server',
      nodeVersion: process.version,
      platform: process.platform,
      uptimeSeconds: Math.round(process.uptime()),
      request: {
        method,
        url,
        host: req.headers.host,
        userAgent: req.headers['user-agent'] || 'unknown',
      },
      timestamp: new Date().toISOString(),
    };
    return res.end(JSON.stringify(metadata, null, 2));
  }

  // Fallback: 404 Not Found for any other route or method
  res.writeHead(404, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  return res.end(
    JSON.stringify({
      error: '404 Not Found',
      message: `Route ${method} ${url} does not exist.`,
    })
  );
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/ (Port: ${PORT})`);
});
