const zlib = require('zlib'), http = require('http'), fs = require('fs'), path = require('path');
const racine = path.join(__dirname, '..', 'docs'), T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
http.createServer((q, r) => {
  const f = path.join(racine, path.normalize(decodeURIComponent(q.url.split('?')[0])).replace(/^[\\/]+$/, 'index.html'));
  if (!f.startsWith(racine + path.sep)) { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, d) => { const t = path.extname(f), z = !e && /html|css|js/.test(t) && /gzip/.test(q.headers['accept-encoding'] || ''); r.writeHead(e ? 404 : 200, { 'Content-Type': T[t] || 'text/plain', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache', ...(z && { 'Content-Encoding': 'gzip' }) }); r.end(e ? 'Introuvable' : z ? zlib.gzipSync(d) : d); });
}).listen(process.env.PORT || 4731, '127.0.0.1');
