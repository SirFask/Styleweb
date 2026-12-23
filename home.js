function homePage() {
  const activeQ = typeof orders !== 'undefined'
    ? orders.filter(o => ['รอคิว', 'กำลังทำ', 'พักคิว'].includes(o[3])).length
    : 0;
  const isOpen = typeof shopOpen === 'undefined' ? true : shopOpen;

  const statusBadge = `<div class="shop-status">
    <span>${isOpen ? '🟢 ร้านเปิดให้บริการ' : '🔴 ปิดรับงานชั่วคราว'}</span>
    <span class="mute">· คิวปัจจุบัน ${activeQ} คิว</span>
  </div>`;

  return `
    <h1><span>NYEON</span> <span>STORE</span></h1>
    ${statusBadge}
    <div class="hero">
      <img src="cover.jpg" width="1000" height="1000" alt="รับฟาร์ม Blox Fruits" onerror="this.parentElement.style.display='none'">
    </div>
    ${idSlider()}
    <div class="catgrid">
      ${Object.keys(cats).map(c => `<button data-go="${c}">${c}</button>`).join('')}
    </div>
    <h3>บริการยอดนิยม</h3>
    ${featuredGrid()}
  `;
}

