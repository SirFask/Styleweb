const cart = {};
const coupons = {
  NYEON10: { type: 'percent', val: 10, label: 'ลด 10%' },
  NEW20: { type: 'flat', val: 20, label: 'ลด ฿20' }
};

let appliedCoupon = '';
let payMethod = 'credit'; // 'credit' หรือ 'slip'
let slipPreview = '';

const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);

const cartLines = () => Object.entries(cart).map(([k, q]) => {
  const [c, i] = k.split('|');
  const itemData = cats[c] && cats[c][i];
  if (!itemData) return null;
  return { k, c, i: Number(i), n: itemData[0], p: itemData[1], q };
}).filter(Boolean);

const cartSubtotal = () => Math.round(cartLines().reduce((s, l) => s + l.p * l.q, 0) * 100) / 100;

const cartDiscount = () => {
  const cp = coupons[appliedCoupon];
  const sub = cartSubtotal();
  if (!cp || !sub) return 0;
  const disc = cp.type === 'percent' ? (sub * cp.val) / 100 : cp.val;
  return Math.min(sub, Math.round(disc * 100) / 100);
};

const cartTotal = () => Math.max(0, Math.round((cartSubtotal() - cartDiscount()) * 100) / 100);

function cartPage() {
  const guide = `<div class="card">
    <b>วิธีสั่งซื้อ</b>
    <ol>
      <li>เลือกบริการหรือไอดีแล้วใส่ตะกร้า</li>
      <li>กรอกโค้ดส่วนลด (ถ้ามี) และเลือกวิธีชำระเงิน</li>
      <li>ติดตามสถานะและคิวงานได้ที่หน้าประวัติ</li>
    </ol>
  </div>`;

  if (!cartCount()) {
    return `<h2>ตะกร้า</h2>${guide}<p class="mute">ยังไม่มีบริการในตะกร้า กด “ใส่ตะกร้า” ที่บริการที่ต้องการ</p>`;
  }

  const itemsHtml = cartLines().map(l => `
    <div class="card">${esc(l.n)}
      <div class="row">
        <span class="gold">฿${l.p} × ${l.q}</span>
        <span>
          <button data-qty="-1" data-k="${l.k}">−</button>
          ${l.c === 'ไอดี' ? '' : `<button data-qty="1" data-k="${l.k}">+</button>`}
        </span>
      </div>
    </div>`).join('');

  const sub = cartSubtotal();
  const disc = cartDiscount();
  const total = cartTotal();
  const isOpen = typeof shopOpen === 'undefined' ? true : shopOpen;

  const couponBox = `<div class="card">
    <b>โค้ดส่วนลด</b> <span class="mute" style="font-size:12px;">(ลองใช้: NYEON10 หรือ NEW20)</span>
    <div class="row" style="margin-top:6px;">
      <input id="coupon-in" placeholder="กรอกโค้ดส่วนลด" value="${esc(appliedCoupon)}" style="text-transform:uppercase;">
      <button data-do="apply-coupon" style="white-space:nowrap;">ใช้โค้ด</button>
    </div>
    ${appliedCoupon && coupons[appliedCoupon]
      ? `<div style="color:#4ade80;font-size:13px;margin-top:4px;">✓ ใช้โค้ด <b>${appliedCoupon}</b> (${coupons[appliedCoupon].label}) แล้ว</div>`
      : ''}
  </div>`;

  const payHtml = !user
    ? `<button data-do="login" style="width:100%;">เข้าสู่ระบบแบบจำลองเพื่อสั่งซื้อ</button>`
    : !isOpen
      ? `<button disabled style="width:100%;">🔴 ร้านปิดรับงานชั่วคราว</button>`
      : `<div style="margin:10px 0;">
          <b>เลือกวิธีชำระเงิน</b>
          <div class="chips" style="margin:8px 0;">
            <button class="${payMethod === 'credit' ? 'on' : ''}" data-pay="credit">💳 เครดิตในบัญชี (฿${profile.balance})</button>
            <button class="${payMethod === 'slip' ? 'on' : ''}" data-pay="slip">🏦 โอนสแกน QR / แนบสลิป</button>
          </div>
          ${payMethod === 'credit'
            ? `<div style="background:#090b14;padding:10px 12px;border-radius:10px;font-size:13px;margin-bottom:10px;">
                ยอดเครดิตคงเหลือ: <b class="gold">฿${profile.balance}</b>
                ${profile.balance < total ? `<div style="color:#ff6b6b;margin-top:4px;">⚠️ เครดิตไม่พอ (ขาดอีก ฿${(total - profile.balance).toFixed(2)}) ไปเติมได้ที่หน้าบัญชี</div>` : `<div style="color:#4ade80;margin-top:4px;">✓ เครดิตเพียงพอ ระบบจะตัดยอดทันที</div>`}
               </div>`
            : `<div style="background:#090b14;padding:10px 12px;border-radius:10px;font-size:13px;margin-bottom:10px;">
                <div style="margin-bottom:6px;">สแกน QR ร้าน (PromptPay: <b>08X-XXX-XXXX</b>) ยอด <b class="gold">฿${total}</b></div>
                <label style="display:block;margin-top:8px;">แนบรูปสลิปโอนเงิน:
                  <input type="file" id="slip-file" accept="image/*" style="margin-top:4px;padding:6px;font-size:13px;">
                </label>
                ${slipPreview ? `<img src="${slipPreview}" alt="ตัวอย่างสลิป" style="max-height:160px;border-radius:8px;margin-top:8px;display:block;">` : ''}
               </div>`}
        </div>
        <label style="display:block;margin-bottom:8px;font-size:14px;">
          <input type="checkbox" id="agree" style="width:auto"> ฉันอ่านและยอมรับเงื่อนไขกับความเสี่ยงแล้ว
        </label>
        <p id="warn" class="gold" role="status" style="white-space:normal;color:#ff6b6b;"></p>
        <button data-do="order" style="width:100%;font-size:16px;">${payMethod === 'credit' ? `ยืนยันชำระเงิน (฿${total})` : 'ส่งสลิปสั่งซื้อ'}</button>`;

  const checkoutHtml = `<div class="card">
    <div class="row"><span>ยอดรวมสินค้า</span><span>฿${sub}</span></div>
    ${disc > 0 ? `<div class="row" style="color:#4ade80;"><span>ส่วนลด (${appliedCoupon})</span><span>−฿${disc}</span></div>` : ''}
    <div class="row" style="border-top:1px solid rgba(255,255,255,.08);padding-top:8px;">
      <b>ยอดสุทธิ</b><span class="gold" style="font-size:20px;">฿${total}</span>
    </div>
    <b>ก่อนสั่งซื้อ กรุณาอ่าน</b>
    <ul style="font-size:13px;color:var(--mute);">
      <li>ตรวจเลเวล ของ และเงื่อนไขของไอดีให้ครบก่อนสั่ง</li>
      <li>แอดมินจะแจ้งกำหนดส่งทางแชท หากทำไม่ทันกำหนด ร้านคืนเงิน</li>
      <li>งานที่ต้องเข้าไอดีขัดกับกฎ Roblox บัญชีอาจถูกแบน</li>
      <li>เปลี่ยนรหัสผ่านทุกครั้งหลังงานเสร็จ</li>
    </ul>
    ${payHtml}
  </div>`;

  return `<h2>ตะกร้า</h2>${guide}${itemsHtml}${couponBox}${checkoutHtml}`;
}

