const http = require('http');
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const PORT = Number(process.env.PORT) || 3000;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname;
  if (pathname === '/download-project.zip') {
    res.writeHead(200, { 'Content-Type': 'application/zip', 'Content-Disposition': 'attachment; filename="mm-traders-project.zip"' });
    const zip = archiver('zip', { zlib: { level: 9 } });
    zip.on('error', (err) => { console.error(err); if (!res.headersSent) res.writeHead(500); res.end('Could not create ZIP'); });
    zip.pipe(res);
    zip.file(path.join(ROOT, 'index.js'), { name: 'mm-traders/index.js' });
    zip.file(path.join(ROOT, 'package.json'), { name: 'mm-traders/package.json' });
    zip.file(path.join(ROOT, 'README.md'), { name: 'mm-traders/README.md' });
    zip.directory(PUBLIC, 'mm-traders/public');
    zip.finalize();
    return;
  }

  let filePath = path.join(PUBLIC, pathname === '/' ? 'index.html' : decodeURIComponent(pathname).replace(/^\/+/, ''));
  if (!filePath.startsWith(PUBLIC + path.sep) && filePath !== path.join(PUBLIC, 'index.html')) {
    res.writeHead(403); return res.end('Forbidden');
  }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(filePath)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`MM Traders is running at http://localhost:${PORT}`);
  console.log(`For other devices on your Wi-Fi, use this computer's LAN IP: http://<your-lan-ip>:${PORT}`);
});
