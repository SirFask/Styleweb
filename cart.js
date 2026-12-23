const cart={};
const coupons={NYEON10:{type:'percent',val:10,label:'ลด 10%'},NEW20:{type:'flat',val:20,label:'ลด ฿20'}};
let appliedCoupon='',payMethod='credit',slipPreview='';

const cartCount=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const cartLines=()=>Object.entries(cart).map(([k,q])=>{const[c,i]=k.split('|'),d=cats[c]&&cats[c][i];return d?{k,c,i:+i,n:d[0],p:d[1],q}:null}).filter(Boolean);
const cartSubtotal=()=>Math.round(cartLines().reduce((s,l)=>s+l.p*l.q,0)*100)/100;
const cartDiscount=()=>{const cp=coupons[appliedCoupon],sub=cartSubtotal();if(!cp||!sub)return 0;return Math.min(sub,Math.round((cp.type==='percent'?sub*cp.val/100:cp.val)*100)/100)};
const cartTotal=()=>Math.max(0,Math.round((cartSubtotal()-cartDiscount())*100)/100);

function cartPage(){
  const guide='<div class="card"><b>วิธีสั่งซื้อ</b><ol><li>เลือกบริการแล้วใส่ตะกร้า</li><li>เข้าสู่ระบบ เลือกวิธีชำระเงินหรือแนบสลิป</li><li>รอแอดมินยืนยัน แล้วติดตามสถานะที่หน้าประวัติ</li></ol></div>';
  if(!cartCount())return `<h2>ตะกร้า</h2>${guide}<p class="mute">ยังไม่มีบริการในตะกร้า กด “ใส่ตะกร้า” ที่บริการที่ต้องการ</p>`;
  const items=cartLines().map(l=>`<div class="card">${esc(l.n)}<div class="row"><span class="gold">฿${l.p} × ${l.q}</span><span><button data-qty="-1" data-k="${l.k}">−</button>${l.c==='ไอดี'?'':` <button data-qty="1" data-k="${l.k}">+</button>`}</span></div></div>`).join('');
  const sub=cartSubtotal(),disc=cartDiscount(),total=cartTotal(),isOpen=typeof shopOpen==='undefined'?true:shopOpen;
  return `<h2>ตะกร้า</h2>${guide}${items}
  <div class="card">
    <b>โค้ดส่วนลด</b> <span class="mute">(NYEON10 / NEW20)</span>
    <div class="row"><input id="coupon-in" placeholder="กรอกโค้ดส่วนลด" value="${esc(appliedCoupon)}"><button data-do="apply-coupon" style="white-space:nowrap">ใช้โค้ด</button></div>
    ${appliedCoupon&&coupons[appliedCoupon]?`<div style="color:#4ade80;font-size:13px">✓ ใช้โค้ด ${appliedCoupon} (${coupons[appliedCoupon].label}) แล้ว</div>`:''}
  </div>
  <div class="card">
    <div class="row"><span>ยอดรวม</span><span>฿${sub}</span></div>
    ${disc>0?`<div class="row" style="color:#4ade80"><span>ส่วนลด (${appliedCoupon})</span><span>−฿${disc}</span></div>`:''}
    <div class="row"><b>ยอดสุทธิ</b><span class="gold">฿${total}</span></div>
    <b>ก่อนสั่งซื้อ กรุณาอ่าน</b>
    <ul><li>ตรวจเลเวล ของ และเงื่อนไขของไอดีให้ครบก่อนสั่ง</li><li>แอดมินจะแจ้งกำหนดส่งทางแชท หากทำหรือส่งไม่ทันกำหนด ร้านคืนเงิน</li><li>งานที่ต้องเข้าไอดีขัดกับกฎ Roblox บัญชีอาจถูกแบน</li><li>อย่าส่งรหัสผ่านในแชททั่วไป และเปลี่ยนรหัสหลังงานเสร็จ</li></ul>
    ${!user?`<button data-do="login">เข้าสู่ระบบแบบจำลองเพื่อสั่งซื้อ</button>`:!isOpen?`<button disabled>🔴 ร้านปิดรับงานชั่วคราว</button>`:`
      <div class="chips" style="margin:8px 0">
        <button class="${payMethod==='credit'?'on':''}" data-pay="credit">เครดิตในบัญชี (฿${profile.balance})</button>
        <button class="${payMethod==='slip'?'on':''}" data-pay="slip">สแกน QR / แนบสลิป</button>
      </div>
      ${payMethod==='credit'?`<p class="mute">ยอดเครดิตคงเหลือ ฿${profile.balance} ${profile.balance<total?'(เครดิตไม่พอ)':''}</p>`:`<p>สแกน QR และแนบสลิป (ต้นแบบยังไม่รับเงินจริง)<input type="file" id="slip-file" accept="image/*" style="margin-top:6px"></p>${slipPreview?`<img src="${slipPreview}" alt="สลิป" style="max-height:150px;border-radius:9px;display:block;margin-bottom:8px">`:''}`}
      <label><input type="checkbox" id="agree" style="width:auto"> ฉันอ่านและยอมรับเงื่อนไขกับความเสี่ยงแล้ว</label>
      <p id="warn" class="gold" role="status" style="white-space:normal"></p>
      <button data-do="order">${payMethod==='credit'?`ชำระด้วยเครดิต (฿${total})`:'จำลองส่งสลิป'}</button>`}
  </div>`;
}
