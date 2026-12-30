const http = require('http');

const PORT = 3001;

// In-memory data store
let items = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' },
];

const server = http.createServer((req, res) => {
  const { method, url } = req;

  res.setHeader('Content-Type', 'application/json');

  // Helper to read JSON body
  const getBody = (callback) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk.toString()));
    req.on('end', () => {
      try {
        callback(body ? JSON.parse(body) : {});
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
  };

  if (url === '/items' && method === 'GET') {
    res.statusCode = 200;
    return res.end(JSON.stringify({ message: 'GET all items', data: items }));
  }

  if (url === '/items' && method === 'POST') {
    return getBody((data) => {
      const newItem = { id: items.length + 1, name: data.name || 'Unnamed Item' };
      items.push(newItem);
      res.statusCode = 201;
      res.end(JSON.stringify({ message: 'POST item created', data: newItem }));
    });
  }

  if (url.startsWith('/items/') && method === 'PUT') {
    const id = parseInt(url.split('/')[2], 10);
    return getBody((data) => {
      const item = items.find((i) => i.id === id);
      if (!item) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ error: 'Item not found' }));
      }
      item.name = data.name ?? item.name;
      res.statusCode = 200;
      res.end(JSON.stringify({ message: 'PUT item updated', data: item }));
    });
  }

  if (url.startsWith('/items/') && method === 'DELETE') {
    const id = parseInt(url.split('/')[2], 10);
    const index = items.findIndex((i) => i.id === id);
    if (index === -1) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ error: 'Item not found' }));
    }
    const deleted = items.splice(index, 1)[0];
    res.statusCode = 200;
    return res.end(JSON.stringify({ message: 'DELETE item removed', data: deleted }));
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'Route not found' }));
});

server.listen(PORT, () => {
  console.log(`HTTP CRUD server running at http://localhost:${PORT}/items`);
});
