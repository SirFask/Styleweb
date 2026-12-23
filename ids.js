// การ์ดในช่อง "ไอดีแนะนำ" แก้ชื่อ ราคา สเปก และรูปได้ที่ไฟล์นี้
const ids = [
  {
    name: 'ไอดีไก่ตัน โลก 3 การันตีผลตื่น',
    price: 99,
    img: '',
    hot: true,
    sold: false,
    specs: ['เลเวล 2,550 (Max) โลก 3', 'เงินเขียว 20M+ / เงินม่วง 15K+', 'หมัด Godhuman + ดาบคู่ (CDK)', 'สุ่มผลตื่นติดตัว 1-2 ผล']
  },
  {
    name: 'ไอดีเผ่า V4 Full Gear + ดาบคู่',
    price: 250,
    img: '',
    hot: true,
    sold: false,
    specs: ['เผ่า Cyborg / Shark V4 Full Gear', 'หมัด Godhuman + Sanguine Art', 'ดาบคู่ CDK + เคียว + กีตาร์ Soul', 'ผลเสือ / โมจิ ในคลัง']
  },
  {
    name: 'รอข้อมูลไอดี 3',
    price: '-',
    img: '',
    hot: false,
    sold: false,
    specs: ['กำลังอัปเดตข้อมูลไอดี']
  },
  {
    name: 'รอข้อมูลไอดี 4',
    price: '-',
    img: '',
    hot: false,
    sold: false,
    specs: ['กำลังอัปเดตข้อมูลไอดี']
  }
];

Object.defineProperty(cats, 'ไอดี', {
  value: ids.map(f => [f.name, typeof f.price === 'number' ? f.price : 0])
});

const idSlider = () => {
  const g = ids.map((f, i) => {
    const isSold = f.sold || (typeof soldIds !== 'undefined' && soldIds.includes(i));
    const canBuy = !isSold && typeof f.price === 'number' && f.price > 0;
    return `
    <div class="pcard mini">
      <div class="pimg" data-view-id="${i}" style="cursor:pointer;">
        ${f.img ? `<img src="${f.img}" alt="${esc(f.name)}">` : '<span>รอรูป</span>'}
        ${f.hot && !isSold ? '<b class="hot">HOT</b>' : ''}
        ${isSold ? '<div class="sold-tag">ขายแล้ว</div>' : ''}
      </div>
      <div class="pname">${esc(f.name)}</div>
      <div class="gold">${typeof f.price === 'number' ? '฿' + f.price : '฿-'}</div>
      <div style="display:flex;gap:4px;">
        <button data-view-id="${i}" style="flex:1;background:#241c4a;padding:5px 4px;font-size:11px;">ดูสเปก</button>
        ${isSold
          ? `<button disabled style="flex:1;padding:5px 4px;font-size:11px;">หมด</button>`
          : canBuy
            ? `<button data-buy="ไอดี|${i}" style="flex:1;padding:5px 4px;font-size:11px;">ใส่ตะกร้า</button>`
            : `<button disabled style="flex:1;padding:5px 4px;font-size:11px;">รอลง</button>`}
      </div>
    </div>`;
  }).join('');

  return `<h3>ไอดีแนะนำ <span class="mute" style="font-size:12px;font-weight:400;">(แตะที่การ์ดเพื่อดูสเปก)</span></h3>
    <div class="slider">
      <div class="track">
        <div class="set">${g}</div>
        <div class="set" aria-hidden="true">${g}</div>
      </div>
    </div>`;
};

