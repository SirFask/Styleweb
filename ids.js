// การ์ดในช่อง "ไอดีแนะนำ" แก้ชื่อ ราคา (ใส่ตัวเลขเพื่อเปิดปุ่มซื้อ) และรูปได้ที่ไฟล์นี้
const ids = [
  { name: 'ไอดีไก่ตัน โลก 3 การันตีผลตื่น', price: 99, img: '', hot: true },
  { name: 'ไอดีเผ่า V4 Full Gear + ดาบคู่', price: 250, img: '', hot: true },
  { name: 'รอข้อมูลไอดี 3', price: '-', img: '', hot: false },
  { name: 'รอข้อมูลไอดี 4', price: '-', img: '', hot: false }
];

Object.defineProperty(cats, 'ไอดี', {
  value: ids.map(f => [f.name, typeof f.price === 'number' ? f.price : 0])
});

const idSlider = () => {
  const g = ids.map((f, i) => {
    const canBuy = typeof f.price === 'number' && f.price > 0;
    return `
    <div class="pcard mini">
      <div class="pimg">
        ${f.img ? `<img src="${f.img}" alt="${esc(f.name)}">` : '<span>รอรูป</span>'}
        ${f.hot ? '<b class="hot">HOT</b>' : ''}
      </div>
      <div class="pname">${esc(f.name)}</div>
      <div class="gold">${canBuy ? '฿' + f.price : '฿-'}</div>
      ${canBuy
        ? `<button data-buy="ไอดี|${i}" style="padding:5px 8px;font-size:12px;">ใส่ตะกร้า</button>`
        : `<button disabled style="padding:5px 8px;font-size:12px;">รออัปเดต</button>`}
    </div>`;
  }).join('');

  return `<h3>ไอดีแนะนำ</h3>
    <div class="slider">
      <div class="track">
        <div class="set">${g}</div>
        <div class="set" aria-hidden="true">${g}</div>
      </div>
    </div>`;
};
