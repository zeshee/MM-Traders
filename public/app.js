const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const icons = {
  dashboard:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
  sales:'<path d="M3 4h2l2.1 11.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/>',
  purchases:'<path d="M4 5h16l1 15H3L4 5Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/><path d="M8 13h8"/>',
  inventory:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9"/>',
  accounts:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 10h18M7 15h4"/>',
  reports:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  customers:'<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  suppliers:'<path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z"/><circle cx="7.5" cy="19" r="2"/><circle cx="17.5" cy="19" r="2"/>',
  employees:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0M19 8h3m-1.5-1.5v3"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.9Z"/>',
  tools:'<path d="M14 7 7 14l-4 1 1-4 7-7a3 3 0 0 1 4 4ZM13 11l7 7-3 3-7-7"/>',
  logout:'<path d="M10 17l5-5-5-5M15 12H3M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',chevron:'<path d="m7 10 5 5 5-5"/>',
  phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>', trend:'<path d="m3 17 6-6 4 4 8-9M15 6h6v6"/>', lightning:'<path d="m13 2-3 8h7l-6 12 1-9H6l7-11Z"/>',
  box:'<path d="m12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9"/>',wallet:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18M16 14h2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',chart:'<path d="M4 19V9m5 10V5m5 14v-7m5 7V3"/>', download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',warning:'<path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v4m0 4h.01"/>',empty:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 10h8m-8 4h5"/>'
};
function icon(name, cls = '') { return `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.empty}</svg>`; }
const menu = [['Dashboard','dashboard','dashboard'],['Sales','sales','sales'],['Purchases','purchases','purchases'],['Inventory','inventory','inventory'],['Accounts','accounts','accounts'],['Reports','reports','reports'],['Customers','customers','customers'],['Suppliers','suppliers','suppliers'],['Employees','employees','employees'],['Settings','settings','settings'],['System Tools','tools','system-tools']];
const nav = $('#mainNav');
nav.innerHTML = menu.map(([name, glyph, slug]) => `<a class="nav-link" href="#${slug}" data-page="${name}" title="${name}">${icon(glyph,'nav-icon')}<span class="nav-label">${name}</span></a>`).join('');
let dashboard = null, toastTimer;
function toast(message) { const el = $('#toast'); el.textContent = message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3000); }
function fmt(amount) { return `Rs. ${Number(amount || 0).toLocaleString('en-PK')}`; }
function dateTime(value) { return new Intl.DateTimeFormat('en-PK',{dateStyle:'medium',timeStyle:'short'}).format(new Date(value)); }
function updateClock() { const n = new Date(); $('#todayDate').textContent = new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',year:'numeric'}).format(n); $('#todayTime').textContent = new Intl.DateTimeFormat('en-US',{weekday:'short',hour:'2-digit',minute:'2-digit'}).format(n); }
updateClock(); setInterval(updateClock, 30000);
function emptyBlock(title, text) { return `<div class="empty-state">${icon('empty')}<b>${title}</b><span>${text}</span></div>`; }
function statCard({title,value,iconName,color,growth,href}) { return `<a class="stat-card" href="${href}" data-route-link><span class="stat-icon ${color}">${icon(iconName)}</span><span class="stat-copy"><span>${title}</span><strong>${fmt(value)}</strong><em class="${growth == null ? 'muted' : 'positive'}">${growth == null ? 'No data yet' : `↑ ${growth}%`}</em><small>View details ${icon('chevron')}</small></span><span class="sparkline ${color}"><i></i><i></i><i></i><i></i><i></i><i></i></span></a>`; }
function chartMarkup(months) {
  const max = Math.max(1, ...months.flatMap(m => [m.sales || 0, m.purchases || 0]));
  return `<div class="chart-legend"><span><i class="dot blue-dot"></i>Sales</span><span><i class="dot green-dot"></i>Purchases</span></div><div class="bar-chart"><div class="y-labels"><span>${fmtShort(max)}</span><span>${fmtShort(max*.75)}</span><span>${fmtShort(max*.5)}</span><span>${fmtShort(max*.25)}</span><span>0</span></div><div class="plot"><div class="grid-lines"><i></i><i></i><i></i><i></i><i></i></div><div class="bar-groups">${months.map(m=>`<div class="bar-group" title="${m.label}: sales ${fmt(m.sales)}, purchases ${fmt(m.purchases)}"><i class="bar sales-bar" style="height:${Math.max(0,(m.sales/max)*100)}%"></i><i class="bar purchase-bar" style="height:${Math.max(0,(m.purchases/max)*100)}%"></i><small>${escapeHtml(m.label)}</small></div>`).join('')}</div></div></div>${months.every(m=>!m.sales&&!m.purchases)?'<p class="chart-empty">No sales or purchase records for this period.</p>':''}`;
}
function fmtShort(n) { return n >= 1000000 ? `${(n/1000000).toFixed(n%1000000 ? 1:0)}M` : n >= 1000 ? `${(n/1000).toFixed(n%1000 ? 1:0)}K` : Math.round(n).toLocaleString(); }
function escapeHtml(value='') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function renderActivity(items) {
  if (!items.length) return emptyBlock('No recent activity','Sale, purchase, stock, and payment activity will appear here when recorded.');
  const glyphs={sale:'sales',purchase:'purchases',stock:'inventory',customer:'customers',payment:'accounts'};
  return `<div class="activity-list">${items.slice(0,6).map(item=>`<div class="activity-row"><span class="activity-icon">${icon(glyphs[item.type]||'clock')}</span><div class="activity-description"><b>${escapeHtml(item.title || 'Business activity')}</b><small>${escapeHtml(item.reference || '')}${item.createdAt ? ` · ${dateTime(item.createdAt)}` : ''}</small></div>${item.amount != null ? `<strong>${fmt(item.amount)}</strong>`:''}</div>`).join('')}</div>`;
}
function renderProducts(items) {
  if (!items.length) return emptyBlock('No product sales yet','Mobile phone models and new/used stock will appear after records are connected.');
  return `<div class="data-list">${items.slice(0,5).map((p,i)=>`<div class="data-row"><b class="row-number">${i+1}</b><span class="product-thumb">${icon('phone')}</span><span class="product-name"><b>${escapeHtml(p.name)}</b><small>${escapeHtml(p.model || (p.condition ? `${p.condition} phone` : 'Mobile phone'))}</small></span><strong>${Number(p.quantitySold||0).toLocaleString()} sold</strong></div>`).join('')}</div>`;
}
function renderStock(items) {
  if (!items.length) return emptyBlock('No stock alerts','Low-stock phone inventory will be listed here.');
  return `<div class="data-list">${items.slice(0,5).map(p=>{const qty=Number(p.quantity||0), critical=qty<=2, low=qty<=5; return `<div class="data-row"><span class="stock-status ${critical?'critical':low?'low':'ok'}">${icon(critical||low?'warning':'inventory')}</span><span class="product-thumb">${icon('phone')}</span><span class="product-name"><b>${escapeHtml(p.name)}</b><small>${escapeHtml(p.model || (p.condition ? `${p.condition} phone` : 'Mobile phone'))}</small></span><strong class="${critical?'danger-text':low?'warning-text':'positive'}">${qty} ${qty===1?'unit':'units'} · ${critical?'Critical':low?'Low':'OK'}</strong></div>`;}).join('')}</div>`;
}
function summaryRows(m) {
 const rows=[['Total Sales (MTD)',fmt(m.salesMtd)],['Total Purchases (MTD)',fmt(m.purchasesMtd)],['Gross Profit',m.grossProfit==null?'Not available':fmt(m.grossProfit)],['Total Customers',Number(m.customers||0).toLocaleString()],['Total Suppliers',Number(m.suppliers||0).toLocaleString()],['Total Products',Number(m.products||0).toLocaleString()],['Receivables',fmt(m.receivables)],['Payables',fmt(m.payables)]];
 return rows.map((r,i)=>`<div><span>${r[0]}</span><b class="${i===0||i===2?'positive':''}">${r[1]}</b></div>`).join('');
}
function renderDashboard(data) {
 dashboard=data;
 const m=data.metrics||{};
 $('#dataSourceLabel').textContent=data.source==='empty-unconfigured'?'No database connected · showing zero/empty data':'Live business data';
 $('#notificationCount').textContent=String((data.lowStock||[]).length);
 if(data.user){$('#userName').textContent=data.user.name||'Admin';$('#userRole').textContent=data.user.role||'User';$('#profileIdentity').textContent=`${data.user.name||'Admin'} · ${data.user.role||'User'}`;}
 $('#pageContent').innerHTML=`<section class="stats-grid" aria-label="Business totals">${statCard({title:'Total Sales',value:m.totalSales,iconName:'sales',color:'blue',growth:m.salesGrowth,href:'#sales'})}${statCard({title:'Total Purchases',value:m.totalPurchases,iconName:'purchases',color:'green',growth:m.purchaseGrowth,href:'#purchases'})}${statCard({title:'Stock Value',value:m.stockValue,iconName:'box',color:'purple',growth:null,href:'#inventory'})}${statCard({title:'Cash in Hand',value:m.cashInHand,iconName:'wallet',color:'orange',growth:null,href:'#accounts'})}</section>
 <section class="dashboard-grid primary-grid"><article class="panel sales-panel"><div class="panel-heading"><h2>${icon('chart')}Sales Overview</h2><select id="periodFilter" aria-label="Sales chart time period"><option value="six-months">Last 6 months</option><option value="month">This month</option><option value="last-month">Last month</option></select></div><div id="chartContainer">${chartMarkup(data.months||[])}</div></article>
 <article class="panel activity-panel"><div class="panel-heading"><h2>${icon('lightning')}Recent Activities</h2><button class="text-link" data-page-link="Sales">View All →</button></div>${renderActivity(data.activities||[])}</article>
 <article class="panel quick-panel"><div class="panel-heading"><h2>${icon('plus')}Quick Actions</h2></div><div class="quick-grid"><button class="quick-action green-tint" data-action="New Sale">${icon('sales')}<span>New Sale</span></button><button class="quick-action blue-tint" data-action="New Purchase">${icon('purchases')}<span>New Purchase</span></button><button class="quick-action orange-tint" data-action="Add Product">${icon('phone')}<span>Add Product</span></button><button class="quick-action purple-tint" data-action="Add Customer">${icon('customers')}<span>Add Customer</span></button><button class="quick-action blue-tint" data-action="View Reports">${icon('chart')}<span>View Reports</span></button><button class="quick-action green-tint" data-action="Backup Data">${icon('download')}<span>Backup Data</span></button></div></article></section>
 <section class="dashboard-grid lower-grid"><article class="panel list-panel"><div class="panel-heading"><h2>${icon('trend')}Top Selling Phones</h2><button class="text-link" data-page-link="Inventory">View All →</button></div>${renderProducts(data.topProducts||[])}</article>
 <article class="panel list-panel"><div class="panel-heading"><h2>${icon('warning')}Stock Alert</h2><button class="text-link" data-page-link="Inventory">View All →</button></div>${renderStock(data.lowStock||[])}</article>
 <article class="panel summary-panel"><div class="panel-heading"><h2>${icon('chart')}Business Summary</h2></div><div class="summary-rows">${summaryRows(m)}</div></article></section>`;
 $('#periodFilter').addEventListener('change', async e => { $('#chartContainer').innerHTML='<div class="chart-loading"><span class="spinner"></span>Updating chart…</div>'; try { const response=await fetch(`/api/dashboard?period=${encodeURIComponent(e.target.value)}`); if(!response.ok) throw new Error('Chart request failed'); const next=await response.json(); dashboard=next; $('#chartContainer').innerHTML=chartMarkup(next.months||[]); } catch { $('#chartContainer').innerHTML=emptyBlock('Unable to load chart','Please check the server connection and try again.'); } });
 $$('.quick-action').forEach(button=>button.addEventListener('click',()=>quickAction(button.dataset.action)));
 $$('[data-page-link]').forEach(button=>button.addEventListener('click',()=>navigateTo(button.dataset.pageLink)));
 $$('[data-route-link]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault(); navigateHash(link.getAttribute('href'));}));
}
function renderPlaceholder(page) {
 const notes={Sales:'Sales invoice and mobile sales workflows will be developed in a later phase.',Purchases:'Purchase bills and phone acquisition workflows will be developed in a later phase.',Inventory:'New and second-hand mobile phone stock management will be developed in a later phase.',Accounts:'Cash, customer balances, receivables, and supplier payables will be integrated in a later phase.',Reports:'Business reports will be developed in a later phase.',Customers:'Customer records and payment history will be developed in a later phase.',Suppliers:'Supplier records and payment history will be developed in a later phase.',Employees:'Employee management is not included in Phase 1.',Settings:'Application settings will be developed in a later phase.','System Tools':'System utilities will be developed in a later phase.'};
 $('#pageContent').innerHTML=`<section class="module-placeholder"><div class="placeholder-icon">${icon(menu.find(x=>x[0]===page)?.[1]||'tools')}</div><span class="eyebrow">MM TRADERS ERP · PHASE 1</span><h2>${escapeHtml(page)}</h2><p>${notes[page]||'This module is reserved for a future phase.'}</p><div class="placeholder-note">This is a navigation placeholder only. No business records or transactions are created in this phase.</div><button class="primary-button" id="backDashboard">${icon('dashboard')} Back to Dashboard</button></section>`;
 $('#backDashboard').addEventListener('click',()=>navigateHash('#dashboard'));
}
function navigateTo(page) { const found=menu.find(x=>x[0]===page); if(found) navigateHash(`#${found[2]}`); }
function navigateHash(hash) { location.hash=hash; }
function currentPage() { const slug=location.hash.replace(/^#/, '')||'dashboard'; return menu.find(x=>x[2]===slug)||menu[0]; }
function setActiveRoute() { const item=currentPage(); $$('.nav-link[data-page]').forEach(a=>a.classList.toggle('active',a.dataset.page===item[0])); if(item[0]==='Dashboard') renderDashboard(dashboard||emptyData()); else renderPlaceholder(item[0]); closeDrawer(); }
function emptyData() { return {metrics:{},months:[],activities:[],topProducts:[],lowStock:[],source:'empty-unconfigured'}; }
async function quickAction(action) {
 if(action==='View Reports') return navigateTo('Reports');
 if(action==='Backup Data') { location.href='/download-project.zip'; return; }
 const labels={'New Sale':'Sale invoice','New Purchase':'Purchase bill','Add Product':'Mobile phone product','Add Customer':'Customer'};
 showDialog(`${action} — coming in a later phase`, `${labels[action]||action} creation is outside the Phase 1 scope. The dashboard does not save demo records.`);
}
function showDialog(title,text){$('#dialogTitle').textContent=title;$('#dialogBody').textContent=text;$('#actionDialog').showModal();}
$('#closeDialog').addEventListener('click',()=>$('#actionDialog').close());$('#dialogConfirm').addEventListener('click',()=>$('#actionDialog').close());
function closeDrawer(){ $('#sidebar').classList.remove('open'); $('#drawerScrim').classList.remove('visible'); }
function toggleSidebar(){ const shell=$('#appShell'); if(matchMedia('(max-width: 850px)').matches){$('#sidebar').classList.toggle('open');$('#drawerScrim').classList.toggle('visible');}else{shell.classList.toggle('collapsed');localStorage.setItem('mm-sidebar-collapsed',shell.classList.contains('collapsed')?'1':'0');} }
$('#menuToggle').addEventListener('click',toggleSidebar);$('#drawerScrim').addEventListener('click',closeDrawer);
if(localStorage.getItem('mm-sidebar-collapsed')==='1'&&!matchMedia('(max-width: 850px)').matches) $('#appShell').classList.add('collapsed');
window.addEventListener('hashchange',setActiveRoute);
$('#profileButton').addEventListener('click',()=>{const menu=$('#profileMenu');const open=menu.hidden;menu.hidden=!open;$('#profileButton').setAttribute('aria-expanded',String(open));});
document.addEventListener('click',e=>{if(!e.target.closest('.profile-wrap')){$('#profileMenu').hidden=true;$('#profileButton').setAttribute('aria-expanded','false');}});
$('#notificationButton').addEventListener('click',()=>toast(dashboard?.lowStock?.length?`${dashboard.lowStock.length} low-stock alerts`:'No notifications'));
async function logout(){try{const result=await fetch('/api/session');const session=await result.json();if(session.authConfigured){toast('Use the configured sign-out route for this account.');return;}toast('Authentication is not configured in this project.');}catch{toast('Could not check authentication status.');}}
$('#logoutButton').addEventListener('click',logout);$('#profileLogout').addEventListener('click',logout);
$('#searchForm').addEventListener('submit',async e=>{e.preventDefault();const q=$('#globalSearch').value.trim();if(!q){toast('Enter an invoice, bill, mobile, or customer to search.');return;}try{const response=await fetch(`/api/search?q=${encodeURIComponent(q)}`);if(!response.ok)throw new Error();const result=await response.json();toast(result.results?.length?`${result.results.length} matching records`:'No records found — business data search is not connected yet.');}catch{toast('Search is temporarily unavailable.');}});
async function loadDashboard(){try{const response=await fetch('/api/dashboard?period=six-months');if(!response.ok)throw new Error(`Server returned ${response.status}`);const data=await response.json();renderDashboard(data);if((location.hash||'#dashboard')!=='#dashboard')setActiveRoute();}catch(error){$('#dataSourceLabel').textContent='Data connection error';$('#pageContent').innerHTML=`<section class="error-state">${icon('warning')}<h2>Dashboard could not load</h2><p>${escapeHtml(error.message||'Check that the server is running, then retry.')}</p><button class="primary-button" id="retryDashboard">Try again</button></section>`;$('#retryDashboard').addEventListener('click',loadDashboard);}}
loadDashboard();
