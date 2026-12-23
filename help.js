function helpPage(){
  return `<h2>ติดต่อสอบถาม</h2><p class="mute">แชทจำลอง ยังไม่ส่งถึงแอดมินจริง</p>${chat.map(m=>`<div class="card">${esc(m)}</div>`).join('')}<input id="m" placeholder="พิมพ์ข้อความ พร้อมเลขออเดอร์" value="${esc(draft)}" oninput="draft=this.value"><p><button data-do="send">ส่งข้อความ</button></p>`;
}
