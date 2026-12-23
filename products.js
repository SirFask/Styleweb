const productImages={};
let query='';
const productCard=(c,i)=>{const[n,p]=cats[c][i],img=productImages[c+'|'+i];return`<div class="pcard"><div class="pimg">${img?`<img src="${img}" alt="${esc(n)}">`:'<span>รอรูป</span>'}</div><div class="pname">${esc(n)}</div><div class="gold">฿${p}</div><button data-buy="${c}|${i}">ใส่ตะกร้า</button></div>`};

function productResults(){
  const q=query.trim().toLowerCase();
  const found=(q?Object.keys(cats):[cat]).flatMap(c=>cats[c].map((x,i)=>({c,i,text:(c+' '+x[0]).toLowerCase()}))).filter(x=>x.text.includes(q));
  return found.length?`<div class="grid">${found.map(x=>productCard(x.c,x.i)).join('')}</div>`:'<p class="mute">ไม่พบบริการ ลองสอบถามแอดมิน</p><button data-go-help="1">ไปหน้าสอบถาม</button>';
}

function productsPage(){
  const chips=Object.keys(cats).map(c=>`<button class="${c==cat&&!query.trim()?'on':''}" data-cat="${c}">${c}</button>`).join('');
  return `<h2>สินค้า</h2><input id="s" type="search" placeholder="ค้นหาบริการ เช่น ดาบ ฟีนิกซ์" aria-label="ค้นหาบริการ" value="${esc(query)}"><div class="chips" style="margin:10px 0">${chips}</div><div id="results">${productResults()}</div>`;
}

document.addEventListener('input',e=>{
  if(e.target.id=='s'){
    query=e.target.value;
    if($('results'))$('results').innerHTML=productResults();
    document.querySelectorAll('.chips button').forEach(b=>b.classList.toggle('on',!query.trim()&&b.dataset.cat==cat));
  }
});
