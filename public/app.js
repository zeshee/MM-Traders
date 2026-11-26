const navLinks = document.querySelectorAll('.nav-link[data-page]');
const toast = document.getElementById('toast');
const dialog = document.getElementById('actionDialog');
const dialogTitle = document.getElementById('dialogTitle');
const dialogFields = document.getElementById('dialogFields');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function updateClock() {
  const now = new Date();
  document.getElementById('todayDate').textContent = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(now);
  document.getElementById('todayTime').textContent = new Intl.DateTimeFormat('en-US', { weekday: 'short', hour: '2-digit', minute: '2-digit' }).format(now);
}
updateClock();

navLinks.forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  navLinks.forEach(item => item.classList.remove('active'));
  link.classList.add('active');
  const page = link.dataset.page;
  if (page !== 'Dashboard') showToast(`${page} section selected — demo dashboard data is shown.`);
  document.getElementById('sidebar').classList.remove('open');
}));

document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('logout').addEventListener('click', event => { event.preventDefault(); showToast('Demo mode: sign-in will be added with user accounts.'); });

document.getElementById('searchForm').addEventListener('submit', event => {
  event.preventDefault();
  const query = document.getElementById('globalSearch').value.trim();
  showToast(query ? `No matching demo record for “${query}”.` : 'Enter a bill number, item, or customer to search.');
});

const fieldSets = {
  'New Sale': [['Customer', 'text', 'Customer name'], ['Item', 'text', 'Product name'], ['Quantity', 'number', '1'], ['Amount (Rs.)', 'number', '0']],
  'New Purchase': [['Supplier', 'text', 'Supplier name'], ['Item', 'text', 'Product name'], ['Quantity', 'number', '1'], ['Amount (Rs.)', 'number', '0']],
  'Add Product': [['Product name', 'text', 'Enter product name'], ['SKU / Code', 'text', 'Optional'], ['Quantity in stock', 'number', '0'], ['Price (Rs.)', 'number', '0']],
  'Add Customer': [['Customer name', 'text', 'Enter customer name'], ['Phone', 'tel', '03xx-xxxxxxx'], ['Email', 'email', 'Optional'], ['Address', 'text', 'Optional']]
};

document.querySelectorAll('.quick-action').forEach(button => button.addEventListener('click', () => {
  const action = button.dataset.action;
  if (action === 'View Reports') {
    document.querySelector('[data-page="Reports"]').click();
    return;
  }
  if (action === 'Backup Data') {
    window.location.href = '/download-project.zip';
    showToast('Preparing project ZIP download…');
    return;
  }
  dialogTitle.textContent = action;
  dialogFields.replaceChildren();
  (fieldSets[action] || []).forEach(([label, type, placeholder], index) => {
    const wrap = document.createElement('label');
    const caption = document.createElement('span'); caption.textContent = label;
    const input = document.createElement('input'); input.type = type; input.placeholder = placeholder; input.required = index === 0;
    if (type === 'number') input.min = '0';
    wrap.append(caption, input);
    dialogFields.append(wrap);
  });
  dialog.showModal();
}));

document.getElementById('actionForm').addEventListener('submit', event => {
  event.preventDefault();
  dialog.close();
  showToast(`${dialogTitle.textContent} saved in demo mode. Database storage can be connected next.`);
});

document.querySelectorAll('[data-page="Inventory"], [data-page="Accounts"], [data-page="Sales"]').forEach(link => link.addEventListener('click', event => {
  if (link.matches('.nav-link')) return;
  event.preventDefault();
  const target = document.querySelector(`.nav-link[data-page="${link.dataset.page}"]`);
  if (target) target.click();
}));
