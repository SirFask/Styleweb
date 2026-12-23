const menu = {
  home: ['หน้าหลัก', 'M3 11l9-8 9 8M5 10v10h14V10'],
  products: ['สินค้า', 'M6 7h12l1 14H5zM9 9V6a3 3 0 016 0v3'],
  history: ['ประวัติ', 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2'],
  help: ['สอบถาม', 'M4 4h16v12H9l-5 4z'],
  account: ['บัญชี', 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c1-8 15-8 16 0']
};

const $ = id => document.getElementById(id);

const esc = s => String(s).replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

const item = (c, i) => `
  <div class="card row">
    <div>${esc(cats[c][i][0])}<div class="gold">฿${cats[c][i][1]}</div></div>
    <button data-buy="${c}|${i}">ใส่ตะกร้า</button>
  </div>`;

const nav = p => Object.entries(menu).map(([k, [t, d]]) => `
  <a href="#${k}" class="${k === p ? 'on' : ''}">
    <svg viewBox="0 0 24 24"><path d="${d}"/></svg>${t}
  </a>`).join('');

const icon = (href, label, d, n) => `
  <a href="${href}" aria-label="${label}">
    <svg viewBox="0 0 24 24"><path d="${d}"/></svg>
    ${n ? `<b class="badge">${n}</b>` : ''}
  </a>`;

const topBar = () => `
  <div class="top">
    ${icon('#cart', 'ตะกร้า', 'M3 4h2l3 11h10l3-8H6M9 20h.01M17 20h.01', cartCount())}
    ${icon('#help', 'ติดต่อสอบถาม', menu.help[1])}
  </div>`;
