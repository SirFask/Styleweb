let showPass = false;

function accountPage() {
  if (!user) {
    return `<h2>บัญชี</h2>
      <div class="card">
        <p class="mute">เข้าสู่ระบบเพื่อบันทึกข้อมูลตัวละคร เติมเครดิต และสั่งซื้อบริการ</p>
        <button data-do="login">เข้าสู่ระบบแบบจำลอง</button>
      </div>
      <div class="card">สำหรับทดลองต้นแบบ
        <p><button data-do="admin">เปิดหลังบ้านจำลอง</button></p>
      </div>`;
  }

  return `<h2>บัญชี</h2>
    <div class="card">
      <div class="row">
        <div>
          <b>ผู้ใช้ทดลอง (NYEON Member)</b>
          <div class="mute" style="font-size:13px;">สถานะ: พร้อมสั่งซื้อบริการ</div>
        </div>
        <span class="gold" style="font-size:20px;">฿${profile.balance}</span>
      </div>
      <div class="row" style="margin-top:8px;">
        <button data-do="topup" style="background:#16a34a;font-size:13px;">+ เติมเครดิตจำลอง ฿100</button>
        <button data-do="logout" style="background:#334155;font-size:13px;">ออกจากระบบ</button>
      </div>
    </div>

    <div class="card">
      <b>ข้อมูลตัวละคร Roblox (แนบไปกับออเดอร์อัตโนมัติ)</b>
      <p class="mute" style="font-size:12px;margin:2px 0 10px;">แนะนำให้เปลี่ยนรหัสผ่านชั่วคราวก่อนส่งงาน และเปลี่ยนกลับหลังงานเสร็จ</p>
      
      <label style="display:block;margin-bottom:8px;font-size:13px;">ชื่อในเกม (Username)
        <input id="ign" placeholder="เช่น NyeonGamerTH" value="${esc(profile.ign)}">
      </label>

      <label style="display:block;margin-bottom:8px;font-size:13px;">รหัสผ่านเกม (Password)
        <div class="row" style="padding:0;margin-top:4px;">
          <input id="igp" type="${showPass ? 'text' : 'password'}" placeholder="กรอกรหัสผ่านสำหรับให้ร้านเข้าฟาร์ม" value="${esc(profile.igp || '')}">
          <button type="button" data-do="toggle-pass" style="background:#241c4a;white-space:nowrap;font-size:13px;">${showPass ? 'ซ่อน' : 'ดูรหัส'}</button>
        </div>
      </label>

      <label style="display:block;margin-bottom:8px;font-size:13px;">เลเวล / โลกปัจจุบัน
        <input id="lvl" placeholder="เช่น Lv.1052 โลก 2" value="${esc(profile.lvl)}">
      </label>

      <label style="display:block;margin-bottom:10px;font-size:13px;">หมายเหตุถึงแอดมิน (ถ้ามี)
        <input id="note" placeholder="เช่น ห้ามกินผลในคลัง / ติดยืนยัน 2 ชั้นทักแชทมาได้เลย" value="${esc(profile.note || '')}">
      </label>

      <button data-do="save-profile">บันทึกข้อมูลตัวละคร</button>
      <span id="prof-msg" style="color:#4ade80;font-size:13px;margin-left:8px;"></span>
    </div>

    <div class="card">สำหรับทดลองต้นแบบ
      <p><button data-do="admin">เปิดหลังบ้านจำลอง</button></p>
    </div>`;
}
