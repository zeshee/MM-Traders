const http = require('http');
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const PORT = Number(process.env.PORT) || 3000;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
const MODULES = ['Dashboard', 'Sales', 'Purchases', 'Inventory', 'Accounts', 'Reports', 'Customers', 'Suppliers', 'Employees', 'Settings', 'System Tools'];

function sendJson(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(value));
}
function dashboardData(period) {
  const now = new Date();
  const months = [];
  for (let offset = 5; offset >= 0; offset--) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    months.push({ label: new Intl.DateTimeFormat('en', { month: 'short' }).format(date), sales: 0, purchases: 0 });
  }
  return {
    source: 'empty-unconfigured', period, generatedAt: now.toISOString(),
    user: { name: 'Admin', role: 'Admin' },
    metrics: { totalSales: 0, salesGrowth: null, totalPurchases: 0, purchaseGrowth: null, stockValue: 0, cashInHand: 0, salesMtd: 0, purchasesMtd: 0, grossProfit: null, customers: 0, suppliers: 0, products: 0, receivables: 0, payables: 0 },
    months, activities: [], topProducts: [], lowStock: [], modules: MODULES
  };
}

const server = http.createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  let url;
  try { url = new URL(req.url, `http://${req.headers.host || 'localhost'}`); }
  catch { res.writeHead(400); return res.end('Bad request'); }
  const pathname = url.pathname;

  if (pathname === '/api/dashboard' && req.method === 'GET') {
    const validPeriods = new Set(['month', 'last-month', 'six-months']);
    const period = validPeriods.has(url.searchParams.get('period')) ? url.searchParams.get('period') : 'six-months';
    return sendJson(res, 200, dashboardData(period));
  }
  if (pathname === '/api/search' && req.method === 'GET') {
    const query = (url.searchParams.get('q') || '').trim();
    return sendJson(res, 200, { query, results: [], configured: false, message: 'Search will use business records when a database is configured.' });
  }
  if (pathname === '/api/session' && req.method === 'GET') {
    return sendJson(res, 200, { authenticated: false, user: null, authConfigured: false });
  }
  if (pathname === '/download-project.zip' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/zip', 'Content-Disposition': 'attachment; filename="mm-traders-project.zip"' });
    const zip = archiver('zip', { zlib: { level: 9 } });
    zip.on('error', (err) => { console.error('ZIP creation failed:', err); res.destroy(err); });
    zip.pipe(res);
    for (const file of ['index.js', 'package.json', 'README.md', 'DEVELOPMENT_PROGRESS.md', 'CHANGELOG.md']) {
      const target = path.join(ROOT, file);
      if (fs.existsSync(target)) zip.file(target, { name: `mm-traders/${file}` });
    }
    zip.directory(PUBLIC, 'mm-traders/public');
    zip.finalize();
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end('Method not allowed'); }
  let relative;
  try { relative = decodeURIComponent(pathname === '/' ? '/index.html' : pathname).replace(/^\/+/, ''); }
  catch { res.writeHead(400); return res.end('Bad path'); }
  const filePath = path.resolve(PUBLIC, relative);
  if (!filePath.startsWith(PUBLIC + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(filePath)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`MM Traders is running at http://localhost:${PORT}`);
  console.log(`For devices on your local network, open http://<your-lan-ip>:${PORT}`);
  console.log('Dashboard data is explicitly empty until a database/authentication integration is configured.');
});
