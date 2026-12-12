import http from 'node:http';
import fs from 'node:fs';
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  if (req.url === '/health') { res.end('ok'); return; }
  res.setHeader('content-type', 'text/html');
  res.end(fs.readFileSync(new URL('../public/index.html', import.meta.url)));
}).listen(port, () => console.log('listening on', port));
