let showPass=false;
function accountPage(){
  if(!user)return `<h2>บัญชี</h2><div class="card">ยังไม่ได้เข้าสู่ระบบ<p><button data-do="login">เข้าสู่ระบบแบบจำลอง</button></p></div><div class="card">สำหรับทดลองต้นแบบ<p><button data-do="admin">เปิดหลังบ้านจำลอง</button></p></div>`;
  return `<h2>บัญชี</h2>
  <div class="card">
    <div class="row"><b>ผู้ใช้ทดลอง</b><span class="gold">฿${profile.balance}</span></div>
    <p><button data-do="topup">+ เติมเครดิต ฿100</button> <button data-do="logout" style="background:#241c4a">ออกจากระบบ</button></p>
  </div>
  <div class="card">
    <b>ข้อมูลตัวละคร Roblox</b>
    <p><input id="ign" placeholder="ชื่อในเกม (Username)" value="${esc(profile.ign)}"></p>
    <div class="row" style="padding:0"><input id="igp" type="${showPass?'text':'password'}" placeholder="รหัสผ่านเกม (Password)" value="${esc(profile.igp||'')}"><button type="button" data-do="toggle-pass" style="background:#241c4a;white-space:nowrap">${showPass?'ซ่อน':'ดูรหัส'}</button></div>
    <p><input id="lvl" placeholder="เลเวล / โลกปัจจุบัน" value="${esc(profile.lvl)}"></p>
    <p><input id="note" placeholder="หมายเหตุถึงแอดมิน (ถ้ามี)" value="${esc(profile.note||'')}"></p>
    <button data-do="save-profile">บันทึกข้อมูล</button> <span id="prof-msg" style="color:#4ade80;font-size:13px"></span>
  </div>
  <div class="card">สำหรับทดลองต้นแบบ<p><button data-do="admin">เปิดหลังบ้านจำลอง</button></p></div>`;
}
