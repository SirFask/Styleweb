const STORE_KEY = 'nyeon_store_v2';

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
let profile = Object.assign({ ign: '', lvl: '', balance: 500 }, saved.profile || {});
if (saved.cart && typeof cart !== 'undefined') Object.assign(cart, saved.cart);
const orders = Array.isArray(saved.orders) ? saved.orders : [];
const chat = Array.isArray(saved.chat) && saved.chat.length
  ? saved.chat
  : ['แอดมิน: สวัสดีครับ สอบถามบริการหรือแจ้งเลขออเดอร์ได้เลยครับ'];

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ user, profile, cart, orders, chat }));
  } catch (e) {}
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

// ลำดับหน้าเพื่อกำหนดทิศทางสไลด์ซ้าย-ขวา
const pageOrder = ['home', 'products', 'cart', 'history', 'help', 'account', 'admin'];
let lastPage = '';
let slideDir = '';

function draw(dir = '') {
  try {
    const p = (location.hash.slice(1) || 'home').split('?')[0];
    const current = views[p] ? p : 'home';

    // คำนวณทิศทางสไลด์อัตโนมัติเมื่อเปลี่ยนหน้า
    if (!dir && lastPage && lastPage !== current) {
      const oldIdx = pageOrder.indexOf(lastPage);
      const newIdx = pageOrder.indexOf(current);
      dir = newIdx >= oldIdx ? 'slide-next' : 'slide-prev';
    }
    lastPage = current;

    $('v').innerHTML = `${topBar()}<div class="view-body ${dir}">${views[current]()}</div>`;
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

document.addEventListener('click', e => {
  const el = e.target.closest('[data-go],[data-cat],[data-buy],[data-qty],[data-do],[data-ask],[data-go-help],[data-tab],[data-set],[data-notify],[data-del-order]');
  if (!el) return;

  if (el.dataset.go) {
    // กดเข้าหมวดหมู่ -> สไลด์ไปหน้าสินค้า
    cat = el.dataset.go;
    query = '';
    slideDir = 'slide-next';
    location.hash = 'products';
  } else if (el.dataset.cat) {
    // กดสลับชิปหมวดหมู่ -> สไลด์รายการสินค้า
    cat = el.dataset.cat;
    query = '';
    draw('slide-next');
  } else if (el.dataset.buy) {
    const k = el.dataset.buy;
    cart[k] = (cart[k] || 0) + 1;
    saveState();
    draw();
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
  } else if (el.dataset.notify) {
    const i = el.dataset.notify;
    const msgs = [...document.querySelectorAll(`[data-msg="${i}"]:checked`)].map(c => c.value);
    if (msgs.length) {
      chat.push(`แอดมิน (${orderNo(Number(i))}): ${msgs.join(', ')}`);
      saveState();
      alert('ส่งข้อความไปยังหน้าแชทลูกค้าแล้ว');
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
    } else if (act === 'save-profile') {
      profile.ign = ($('ign') ? $('ign').value : '').trim();
      profile.lvl = ($('lvl') ? $('lvl').value : '').trim();
      saveState();
      const msg = $('prof-msg');
      if (msg) msg.textContent = 'บันทึกแล้ว ✓';
    } else if (act === 'admin') {
      slideDir = 'slide-next';
      location.hash = 'admin';
    } else if (act === 'reset-all') {
      if (confirm('ต้องการล้างข้อมูลออเดอร์ แชท และตะกร้าทั้งหมดใช่ไหม?')) {
        try { localStorage.removeItem(STORE_KEY); } catch (e) {}
        location.reload();
      }
    } else if (act === 'order') {
      // ส่งคำสั่งซื้อ -> สไลด์ไปหน้าประวัติการสั่งซื้อ
      const agree = $('agree');
      if (agree && !agree.checked) {
        $('warn').textContent = 'กรุณาติ๊กยอมรับเงื่อนไขก่อนสั่งซื้อ';
        return;
      }
      const summary = cartLines().map(l => `${l.n} × ${l.q}`).join(', ');
      const time = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
      const charInfo = [profile.ign, profile.lvl].filter(Boolean).join(' · ');
      orders.push([summary, cartTotal(), time, 'รอตรวจสลิป', '', charInfo]);
      Object.keys(cart).forEach(k => delete cart[k]);
      saveState();
      slideDir = 'slide-next';
      location.hash = 'history';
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
