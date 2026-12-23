const STORE_KEY = 'nyeon_store_v3';

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

const saved = loadState();
let cat = Object.keys(cats)[0];
let user = Boolean(saved.user);
let shopOpen = saved.shopOpen === undefined ? true : Boolean(saved.shopOpen);
let unreadChat = Number(saved.unreadChat || 0);
let viewIdIdx = null;
const soldIds = Array.isArray(saved.soldIds) ? saved.soldIds : [];

let profile = Object.assign({ ign: '', igp: '', lvl: '', note: '', balance: 500 }, saved.profile || {});
if (saved.cart && typeof cart !== 'undefined') Object.assign(cart, saved.cart);
const orders = Array.isArray(saved.orders) ? saved.orders : [];
const chat = Array.isArray(saved.chat) && saved.chat.length
  ? saved.chat
  : ['แอดมิน: สวัสดีครับ สอบถามบริการหรือแจ้งเลขออเดอร์ได้เลยครับ'];

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      user, shopOpen, unreadChat, soldIds, profile, cart, orders, chat
    }));
  } catch (e) {}
}

// แสดงป้ายแจ้งเตือนเด้ง (Toast)
let toastTimer;
function showToast(msg) {
  let el = $('toast-msg');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast-msg';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.style.display = 'none'; }, 2000);
}

const views = {
  home: homePage,
  products: productsPage,
  cart: cartPage,
  history: historyPage,
  help: helpPage,
  account: accountPage,
  admin: adminPage
};

const pageOrder = ['home', 'products', 'cart', 'history', 'help', 'account', 'admin'];
let lastPage = '';
let slideDir = '';

function draw(dir = '') {
  try {
    const p = (location.hash.slice(1) || 'home').split('?')[0];
    const current = views[p] ? p : 'home';

    // เคลียร์จุดแดงแจ้งเตือนเมื่อลูกค้าเปิดหน้าแชท
    if (current === 'help' && unreadChat > 0) {
      unreadChat = 0;
      saveState();
    }

    if (!dir && lastPage && lastPage !== current) {
      const oldIdx = pageOrder.indexOf(lastPage);
      const newIdx = pageOrder.indexOf(current);
      dir = newIdx >= oldIdx ? 'slide-next' : 'slide-prev';
    }
    lastPage = current;

    $('v').innerHTML = `${topBar()}<div class="view-body ${dir}">${views[current]()}</div>${idModal()}`;
    $('n').innerHTML = nav(current);
  } catch (err) {
    document.body.innerHTML = `<div style="color:#ff6b6b;padding:20px;font-family:sans-serif"><b>⚠️ Error:</b> ${err.message}</div>`;
  }
}

window.addEventListener('hashchange', () => {
  draw(slideDir);
  slideDir = '';
  window.scrollTo(0, 0);
});

// อัปโหลดและแสดงตัวอย่างรูปสลิปในหน้าตะกร้า
document.addEventListener('change', e => {
  if (e.target.id === 'slip-file' && e.target.files && e.target.files[0]) {
    const reader = new FileReader();
    reader.onload = ev => {
      slipPreview = ev.target.result;
      draw();
    };
    reader.readAsDataURL(e.target.files[0]);
  }
});

document.addEventListener('click', e => {
  // ปิดหน้าต่าง Quick View เมื่อกดปุ่มปิดหรือพื้นหลังมืด
  if (e.target.dataset && e.target.dataset.closeModal) {
    viewIdIdx = null;
    if (!e.target.dataset.buy) {
      draw();
      return;
    }
  }

  const el = e.target.closest('[data-go],[data-cat],[data-buy],[data-qty],[data-do],[data-ask],[data-go-help],[data-tab],[data-set],[data-notify],[data-del-order],[data-view-id],[data-pay]');
  if (!el) return;

  if (el.dataset.viewId !== undefined) {
    viewIdIdx = Number(el.dataset.viewId);
    draw();
  } else if (el.dataset.pay) {
    payMethod = el.dataset.pay;
    draw();
  } else if (el.dataset.go) {
    cat = el.dataset.go;
    query = '';
    slideDir = 'slide-next';
    location.hash = 'products';
  } else if (el.dataset.cat) {
    cat = el.dataset.cat;
    query = '';
    draw('slide-next');
  } else if (el.dataset.buy) {
    const k = el.dataset.buy;
    const [c, i] = k.split('|');
    if (c === 'ไอดี') {
      const idx = Number(i);
      if (soldIds.includes(idx) || (ids[idx] && ids[idx].sold)) {
        showToast('ไอดีนี้ถูกขายไปแล้ว');
        return;
      }
      cart[k] = 1; // ไอดีมี 1 ชิ้นต่อรายการ
    } else {
      cart[k] = (cart[k] || 0) + 1;
    }
    saveState();
    draw();
    showToast('✓ เพิ่มลงตะกร้าแล้ว');
  } else if (el.dataset.qty) {
    const k = el.dataset.k;
    cart[k] = (cart[k] || 0) + Number(el.dataset.qty);
    if (cart[k] <= 0) delete cart[k];
    saveState();
    draw();
  } else if (el.dataset.goHelp) {
    slideDir = 'slide-next';
    location.hash = 'help';
  } else if (el.dataset.ask) {
    draft = `สอบถามออเดอร์ ${el.dataset.ask}: `;
    slideDir = 'slide-next';
    location.hash = 'help';
  } else if (el.dataset.tab) {
    adminTab = el.dataset.tab;
    draw('slide-next');
  } else if (el.dataset.set) {
    orders[el.dataset.i][3] = el.dataset.set;
    saveState();
    draw();
  } else if (el.dataset.delOrder !== undefined) {
    orders.splice(Number(el.dataset.delOrder), 1);
    saveState();
    draw();
    showToast('ลบออเดอร์แล้ว');
  } else if (el.dataset.notify) {
    const i = el.dataset.notify;
    const msgs = [...document.querySelectorAll(`[data-msg="${i}"]:checked`)].map(c => c.value);
    if (msgs.length) {
      chat.push(`แอดมิน (${orderNo(Number(i))}): ${msgs.join(', ')}`);
      unreadChat += 1;
      saveState();
      draw();
      showToast('ส่งข้อความถึงลูกค้าแล้ว');
    }
  } else if (el.dataset.do) {
    const act = el.dataset.do;
    if (act === 'login') {
      user = true;
      saveState();
      draw('slide-next');
    } else if (act === 'logout') {
      user = false;
      saveState();
      draw('slide-prev');
    } else if (act === 'topup') {
      profile.balance += 100;
      saveState();
      draw();
      showToast('+ เติมเครดิต ฿100 สำเร็จ');
    } else if (act === 'toggle-pass') {
      showPass = !showPass;
      draw();
    } else if (act === 'save-profile') {
      profile.ign = ($('ign') ? $('ign').value : '').trim();
      profile.igp = ($('igp') ? $('igp').value : '').trim();
      profile.lvl = ($('lvl') ? $('lvl').value : '').trim();
      profile.note = ($('note') ? $('note').value : '').trim();
      saveState();
      const msg = $('prof-msg');
      if (msg) msg.textContent = 'บันทึกแล้ว ✓';
      showToast('✓ บันทึกข้อมูลตัวละครแล้ว');
    } else if (act === 'toggle-shop') {
      shopOpen = !shopOpen;
      saveState();
      draw();
      showToast(shopOpen ? '🟢 เปิดรับออเดอร์แล้ว' : '🔴 ปิดร้านชั่วคราวแล้ว');
    } else if (act === 'apply-coupon') {
      const code = ($('coupon-in') ? $('coupon-in').value : '').trim().toUpperCase();
      if (!code) {
        appliedCoupon = '';
        draw();
      } else if (coupons[code]) {
        appliedCoupon = code;
        draw();
        showToast(`✓ ใช้โค้ดส่วนลด ${code} แล้ว`);
      } else {
        showToast('❌ ไม่พบโค้ดส่วนลดนี้');
      }
    } else if (act === 'admin') {
      slideDir = 'slide-next';
      location.hash = 'admin';
    } else if (act === 'reset-all') {
      if (confirm('ต้องการล้างข้อมูลออเดอร์ สต็อกไอดี แชท และตะกร้าทั้งหมดใช่ไหม?')) {
        try { localStorage.removeItem(STORE_KEY); } catch (e) {}
        location.reload();
      }
    } else if (act === 'order') {
      const agree = $('agree');
      if (agree && !agree.checked) {
        $('warn').textContent = 'กรุณาติ๊กยอมรับเงื่อนไขก่อนสั่งซื้อ';
        return;
      }

      const total = cartTotal();
      if (payMethod === 'credit') {
        if (profile.balance < total) {
          $('warn').textContent = 'ยอดเครดิตในบัญชีไม่เพียงพอ กรุณาเติมเครดิตหรือเลือกโอนสแกน QR';
          return;
        }
        profile.balance = Math.round((profile.balance - total) * 100) / 100;
      } else if (!slipPreview) {
        $('warn').textContent = 'กรุณาแนบรูปสลิปโอนเงินก่อนกดส่งคำสั่งซื้อ';
        return;
      }

      // ตัดสต็อกไอดีที่ถูกซื้อออกไป
      const lines = cartLines();
      lines.forEach(l => {
        if (l.c === 'ไอดี' && !soldIds.includes(l.i)) soldIds.push(l.i);
      });

      const summary = lines.map(l => `${l.n} × ${l.q}`).join(', ');
      const time = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
      const charParts = [
        profile.ign ? `ID: ${profile.ign}` : '',
        profile.igp ? `Pass: ${profile.igp}` : '',
        profile.lvl,
        profile.note ? `(${profile.note})` : ''
      ].filter(Boolean).join(' · ');

      const methodLabel = payMethod === 'credit' ? 'จ่ายด้วยเครดิต' : 'แนบสลิป QR';
      const initialStatus = payMethod === 'credit' ? 'รอคิว' : 'รอตรวจสลิป';

      orders.push([summary, total, time, initialStatus, '', charParts, methodLabel]);
      Object.keys(cart).forEach(k => delete cart[k]);
      appliedCoupon = '';
      slipPreview = '';
      saveState();
      slideDir = 'slide-next';
      location.hash = 'history';
      showToast('🎉 สั่งซื้อสำเร็จ!');
    } else if (act === 'send') {
      const m = $('m');
      if (m && m.value.trim()) {
        chat.push(`ลูกค้า: ${m.value.trim()}`);
        draft = '';
        saveState();
        draw();
      }
    }
  }
});

draw();
