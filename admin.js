// หลังบ้านจำลอง: ไม่มีการล็อกสิทธิ์จริง ระบบจริงต้องตรวจสิทธิ์แอดมินที่เซิร์ฟเวอร์
let adminTab = 'orders';

const presets = [
  'รับงานแล้ว',
  'แจ้งกำหนดส่งแล้ว ดูได้ที่หน้าประวัติ',
  'กำลังทำ',
  'รอข้อมูลจากลูกค้า',
  'งานเสร็จแล้ว',
  'คืนเงินแล้ว'
];

const steps = {
  'รอตรวจสลิป': [['รอคิว', 'ยืนยันสลิป']],
  'รอคิว': [['กำลังทำ', 'เริ่มทำ'], ['พักคิว', 'พักคิว']],
  'กำลังทำ': [['เสร็จ', 'เสร็จ'], ['พักคิว', 'พักคิว']],
  'พักคิว': [['รอคิว', 'กลับเข้าคิว']]
};

const actions = (o, i) => (steps[o[3]] || [])
  .map(([s, t]) => `<button data-set="${s}" data-i="${i}">${t}</button>`)
  .join(' ');

const head = (o, i) => `
  <div class="row"><b>${orderNo(i)}</b><span class="gold">${esc(o[3])}</span></div>
  <div>${esc(o[0])}</div>
  ${o[5] ? `<div style="background:#090b14;padding:6px 10px;border-radius:8px;margin:6px 0;font-size:13px;color:#c4b5fd;">🎮 ${esc(o[5])}</div>` : ''}
  <div class="mute" style="font-size:13px;">เวลา ${esc(o[2])} · ยอดสุทธิ ฿${o[1]} ${o[6] ? `(${esc(o[6])})` : ''}</div>
  <div class="mute" style="font-size:13px;">กำหนดส่ง: ${esc(o[4] || 'ยังไม่ได้ตั้ง')}</div>`;

function adminPage() {
  const all = orders.map((o, i) => [o, i]);
  const isOpen = typeof shopOpen === 'undefined' ? true : shopOpen;
  const tabs = [
    ['orders', `ออเดอร์ (${orders.length})`],
    ['queue', `คิวงาน (${all.filter(([o]) => ['รอคิว', 'กำลังทำ', 'พักคิว'].includes(o[3])).length})`]
  ].map(([k, t]) => `<button class="${k === adminTab ? 'on' : ''}" data-tab="${k}">${t}</button>`).join('');

  let body;
  if (adminTab === 'queue') {
    body = all
      .filter(([o]) => ['รอคิว', 'กำลังทำ', 'พักคิว'].includes(o[3]))
      .map(([o, i], n) => `<div class="card"><b>คิวที่ ${n + 1}</b>${head(o, i)}<p>${actions(o, i)}</p></div>`)
      .join('') || '<p class="mute">ยังไม่มีงานในคิว ยืนยันสลิปที่แท็บออเดอร์ก่อน</p>';
  } else {
    body = all.slice().reverse().map(([o, i]) => `
      <div class="card">
        ${head(o, i)}
        <p style="display:flex;flex-wrap:wrap;gap:6px;">
          ${actions(o, i)}
          ${o[3] !== 'คืนเงินแล้ว' ? `<button data-set="คืนเงินแล้ว" data-i="${i}" style="background:#b45309;">บันทึกคืนเงิน</button>` : ''}
          <button data-del-order="${i}" style="background:#dc2626;">ลบออเดอร์</button>
        </p>
        <label style="font-size:13px;">ตั้งกำหนดส่ง<input type="datetime-local" data-due="${i}"></label>
        <p style="margin-bottom:4px;"><b>ข้อความถึงลูกค้า</b></p>
        ${presets.map(m => `<label style="display:block;font-size:14px;"><input type="checkbox" style="width:auto" data-msg="${i}" value="${m}"> ${m}</label>`).join('')}
        <p><button data-notify="${i}">ส่งข้อความที่เลือก</button></p>
      </div>`).join('') || '<p class="mute">ยังไม่มีออเดอร์ ลองสั่งซื้อจำลองจากหน้าสินค้าก่อน</p>';
  }

  return `<div class="row">
      <h2>หลังบ้าน (จำลอง)</h2>
      <button data-do="reset-all" style="background:#334155;font-size:12px;">ล้างข้อมูลทั้งหมด</button>
    </div>
    <div class="card row">
      <div>
        <b>สถานะหน้าร้าน</b>
        <div class="mute" style="font-size:12px;">${isOpen ? '🟢 เปิดรับออเดอร์ปกติ' : '🔴 ปิดรับงานชั่วคราว (ลูกค้ากดสั่งไม่ได้)'}</div>
      </div>
      <button data-do="toggle-shop" style="background:${isOpen ? '#dc2626' : '#16a34a'};font-size:13px;">
        ${isOpen ? 'ปิดร้านชั่วคราว' : 'เปิดร้าน'}
      </button>
    </div>
    <div class="chips">${tabs}</div>
    ${body}`;
}

document.addEventListener('change', e => {
  const i = e.target.dataset && e.target.dataset.due;
  if (i !== undefined && e.target.value) {
    orders[i][4] = new Date(e.target.value).toLocaleString('th-TH', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
    saveState();
    draw();
  }
});
