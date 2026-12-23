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

const nav = p => Object.entries(menu).map(([k, [t, d]]) => {
  const badge = k === 'help' && typeof unreadChat !== 'undefined' && unreadChat > 0
    ? `<b class="badge" style="top:2px;right:18%;">${unreadChat}</b>`
    : '';
  return `<a href="#${k}" class="${k === p ? 'on' : ''}" style="position:relative;">
    <svg viewBox="0 0 24 24"><path d="${d}"/></svg>${t}${badge}
  </a>`;
}).join('');

const icon = (href, label, d, n) => `
  <a href="${href}" aria-label="${label}">
    <svg viewBox="0 0 24 24"><path d="${d}"/></svg>
    ${n ? `<b class="badge">${n}</b>` : ''}
  </a>`;

const topBar = () => {
  const unread = typeof unreadChat !== 'undefined' ? unreadChat : 0;
  return `<div class="top">
    ${icon('#cart', 'ตะกร้า', 'M3 4h2l3 11h10l3-8H6M9 20h.01M17 20h.01', cartCount())}
    ${icon('#help', 'ติดต่อสอบถาม', menu.help[1], unread)}
  </div>`;
};

const idModal = () => {
  if (typeof viewIdIdx === 'undefined' || viewIdIdx === null || !ids[viewIdIdx]) return '';
  const f = ids[viewIdIdx];
  const isSold = f.sold || (typeof soldIds !== 'undefined' && soldIds.includes(viewIdIdx));
  const canBuy = !isSold && typeof f.price === 'number' && f.price > 0;

  return `<div class="modal-bg" data-close-modal="1">
    <div class="modal-box">
      <div class="row">
        <b style="font-size:17px;color:#b9a6ff;">รายละเอียดไอดี</b>
        <button data-close-modal="1" style="background:#334155;padding:4px 10px;font-size:13px;">ปิด</button>
      </div>
      <div class="pimg" style="aspect-ratio:16/9;margin:8px 0;">
        ${f.img ? `<img src="${f.img}" alt="${esc(f.name)}">` : '<span>รอรูปภาพประกอบไอดี</span>'}
        ${isSold ? '<div class="sold-tag">ขายแล้ว (SOLD)</div>' : ''}
      </div>
      <h3 style="margin:6px 0;">${esc(f.name)}</h3>
      <div class="gold" style="font-size:20px;margin-bottom:8px;">${typeof f.price === 'number' ? '฿' + f.price : 'รออัปเดตราคา'}</div>
      <div style="background:#090b14;padding:10px 12px;border-radius:10px;margin-bottom:12px;">
        <b style="font-size:13px;color:var(--mute);">สเปกและของในไอดี:</b>
        <ul style="margin:6px 0 0;font-size:14px;">
          ${(f.specs || ['ไม่มีรายละเอียดเพิ่มเติม']).map(s => `<li>${esc(s)}</li>`).join('')}
        </ul>
      </div>
      ${isSold
        ? `<button disabled style="width:100%;">ไอดีนี้ถูกขายไปแล้ว</button>`
        : canBuy
          ? `<button data-buy="ไอดี|${viewIdIdx}" data-close-modal="1" style="width:100%;">ใส่ตะกร้าทันที (฿${f.price})</button>`
          : `<button disabled style="width:100%;">กำลังอัปเดตสินค้า</button>`}
    </div>
  </div>`;
};
