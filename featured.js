// การ์ดในช่อง "บริการยอดนิยม" เพิ่ม ลบ หรือสลับลำดับได้ที่ไฟล์นี้
// img: ที่อยู่รูป เช่น 'images/phoenix.jpg' (เว้นว่างได้) | hot: ป้าย HOT | show: false คือซ่อน
const featured = [
  { name: 'ฟาร์มผลฟีนิกซ์ตื่น', price: 45, img: '', hot: true, show: true },
  { name: 'ฟาร์มเลเวล โลก 1', price: 30, img: '', hot: true, show: true },
  { name: 'ทำเผ่า V4 T1 (เผ่าพื้นฐาน)', price: 25, img: '', hot: true, show: true },
  { name: 'ฟาร์ม Dark Fragment 1 ชิ้น', price: 15, img: '', hot: true, show: true }
];

Object.defineProperty(cats, 'แนะนำ', {
  value: featured.map(f => [f.name, f.price])
});

const featuredGrid = () => `<div class="grid">${featured.map((f, i) => f.show ? `
  <div class="pcard">
    <div class="pimg">
      ${f.img ? `<img src="${f.img}" alt="${esc(f.name)}">` : '<span>รอรูป</span>'}
      ${f.hot ? '<b class="hot">HOT</b>' : ''}
    </div>
    <div class="pname">${esc(f.name)}</div>
    <div class="gold">฿${f.price}</div>
    <button data-buy="แนะนำ|${i}">ใส่ตะกร้า</button>
  </div>` : '').join('')}</div>`;
