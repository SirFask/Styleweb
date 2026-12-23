let draft = '';
const orderNo = i => 'NY-' + String(i + 1).padStart(3, '0');

function historyPage() {
  const list = orders.map((o, i) => `
    <div class="card">
      <div class="row"><b>${orderNo(i)}</b><span class="gold">${esc(o[2])}</span></div>
      <div>${esc(o[0])}</div>
      ${o[5] ? `<div style="color:#9d92ff;font-size:13px;margin-top:4px;">🎮 ${esc(o[5])}</div>` : ''}
      <div class="row"><span>ยอดสุทธิ ${o[6] ? `<span class="mute" style="font-size:12px;">(${esc(o[6])})</span>` : ''}</span><span class="gold">฿${o[1]}</span></div>
      <div class="row"><span>สถานะ</span><span class="gold">${esc(o[3])}</span></div>
      <div class="row"><span>กำหนดส่ง</span><span class="mute">${esc(o[4] || 'รอแอดมินกำหนด')}</span></div>
      <button data-ask="${orderNo(i)}">สอบถามออเดอร์นี้</button>
    </div>`).reverse().join('');

  return '<h2>ประวัติ</h2>' + (list || '<p class="mute">ยังไม่มีออเดอร์ เลือกบริการได้ที่เมนูสินค้า</p>');
}
