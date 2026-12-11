/* معرض النور — صفحة تجريبية لمتجر أجهزة منزلية
   طلب واحد: تصفية، تفاصيل جهاز، سلة، ورسالة واتساب جاهزة. */


const CATS = [
  { id: 'all',   label: 'الكل' },
  { id: 'cool',  label: 'تبريد وتكييف' },
  { id: 'cook',  label: 'طبخ' },
  { id: 'wash',  label: 'غسيل' },
  { id: 'small', label: 'أجهزة صغيرة' },
  { id: 'tv',    label: 'شاشات' }
];

const PRODUCTS = [
  {
    id: 'fridge-16',
    name: 'تلاجة نوفروست 16 قدم',
    cat: 'cool',
    price: 27900, old: 30500,
    badge: 'الأكثر طلبًا',
    short: '16 قدم، نوفروست، موتور إنفرتر وضمان 10 سنين على الكباس.',
    desc: 'تلاجة عيلية بحجم يناسب بيت فيه 5 أو 6 أفراد. النوفروست بيمنع التلج، والموتور الإنفرتر بيوفر في الكهربا وبيفضل هادي بالليل. فيها رفوف زجاج ودرج خضار واسع، والباب بيقفل لوحده.',
    specs: ['السعة: 16 قدم', 'نوفروست — من غير تلج', 'موتور إنفرتر موفّر للكهربا', 'ضمان 10 سنين على الكباس'],
    img: 'fridge'
  },
  {
    id: 'washer-10',
    name: 'غسالة أوتوماتيك 10 كيلو',
    cat: 'wash',
    price: 15400,
    short: '10 كيلو، 1200 لفة، برامج قطن وسريع وشتاء.',
    desc: 'تكفي غسيل بيت كامل في دورة واحدة، ومناسبة للبطاطين. فيها برنامج سريع نص ساعة للحاجات المستعجلة، وبرنامج تنظيف للحلة، وباب أمان للأطفال.',
    specs: ['السعة: 10 كيلو', 'سرعة العصر: 1200 لفة', '8 برامج غسيل', 'قفل أمان للأطفال'],
    img: 'washer'
  },
  {
    id: 'cooker-5',
    name: 'بوتاجاز 5 شعلة ستانلس',
    cat: 'cook',
    price: 12300,
    short: '5 شعلات، أمان كامل، فرن 60 سم وشواية.',
    desc: 'بوتاجاز ستانلس بيتحمل الشغل اليومي. الشعلة الكبيرة للقلي والكبيرة للطبيخ البطيء، والفرن 60 سم بياخد صينية كبيرة. فيه أمان بيقطع الغاز لو النار طفت.',
    specs: ['5 شعلات — واحدة تريبل', 'فرن 60 سم + شواية', 'أمان كامل على كل الشعلات', 'شبكة حديد وغطاء زجاج'],
    img: 'cooker'
  },
  {
    id: 'ac-15',
    name: 'تكييف سبليت 1.5 حصان',
    cat: 'cool',
    price: 23900, old: 25500,
    badge: 'سعر خاص',
    short: 'بارد فقط، فلتر بلازما، والتركيب علينا داخل ملوي.',
    desc: 'تكييف 1.5 حصان بيغطي أوضة 4×4 تقريبًا. بارد فقط وده اللي بيخليه أرخص وأقل أعطال. الفلتر بيتغسل بالماء، والوحدة الخارجية بتشتغل هادية.',
    specs: ['1.5 حصان — بارد فقط', 'فلتر بلازما قابل للغسل', 'ريموت وشاشة داخلية', 'التركيب مجانًا داخل ملوي'],
    img: 'ac'
  },
  {
    id: 'micro-25',
    name: 'ميكروويف 25 لتر',
    cat: 'cook',
    price: 4250,
    short: '25 لتر، شواية، و5 مستويات للقدرة.',
    desc: 'ميكروويف بحجم يناسب أطباق كبيرة. فيه شواية فوق لتسوية الوش، و5 مستويات قدرة، ومؤقت وبرامج تسوية سريعة للتفريز.',
    specs: ['السعة: 25 لتر', 'شواية + ميكروويف', '5 مستويات قدرة', 'قفل أمان للأطفال'],
    img: 'microwave'
  },
  {
    id: 'fan-ceiling',
    name: 'مروحة سقف 3 سرعات',
    cat: 'small',
    price: 1150,
    short: '3 سرعات، ريموت، وإضاءة LED في النص.',
    desc: 'مروحة سقف هادية ومناسبة للصالة والأوض. 3 سرعات بالريموت، وريش خشب متوازنة من غير رجة، ونور LED في النص بيوفر لمبة.',
    specs: ['3 سرعات + ريموت', 'إضاءة LED مدمجة', 'ريش خشب 120 سم', 'مناسبة لسقف عالي وواطي'],
    img: 'fan'
  },
  {
    id: 'heater-50',
    name: 'سخان كهرباء 50 لتر',
    cat: 'small',
    price: 3650,
    short: '50 لتر، ترموستات، وأمان ضد الصدأ.',
    desc: 'سخان عمودي للحمام، 50 لتر تكفي البيت كله ورا بعضه. الترموستات بيظبط الحرارة اللي تحبها، والجسم معزول فالمية بتفضل سخنة فترة.',
    specs: ['السعة: 50 لتر', 'ترموستات قابل للضبط', 'عزل حراري وحماية من الصدأ', 'مؤشر تشغيل وسخونة'],
    img: 'heater'
  },
  {
    id: 'blender-500',
    name: 'خلاط 500 وات',
    cat: 'small',
    price: 1050,
    short: '500 وات، جرة زجاج، ومطحنتين توابل وقهوة.',
    desc: 'خلاط بيطحن الثلج ومش بيسخّن. الجرة زجاج سميك بتتشطف بسهولة، وفيه مطحنة توابل ومطحنة قهوة، وسرعتين ونبض.',
    specs: ['قدرة: 500 وات', 'جرة زجاج 1.5 لتر', '2 مطحنة (توابل وقهوة)', 'سرعتين + نبض'],
    img: 'blender'
  },
  {
    id: 'iron-steam',
    name: 'مكواة بخار',
    cat: 'small',
    price: 780,
    short: 'بخار قوي، قاعدة سيراميك، وخزان 300 مل.',
    desc: 'مكواة بخار خفيفة على الإيد وقاعدتها سيراميك مش بتحرق القماش. بخار عمودي لتعليق القمصان، ورشاش ماء وخزان 300 مل.',
    specs: ['قاعدة سيراميك', 'بخار عمودي للتعليق', 'خزان ماء 300 مل', 'قدرة 2200 وات'],
    img: 'iron'
  },
  {
    id: 'hood-90',
    name: 'شفاط مطبخ 90 سم',
    cat: 'cook',
    price: 2250,
    short: '90 سم، 3 سرعات، وفلتر ألومنيوم بيتغسل.',
    desc: 'شفاط ستانلس 90 سم بيشيل الدهون والريحة من المطبخ. 3 سرعات، ونور LED على البوتاجاز، وفلتر ألومنيوم بيتغسل بالماء.',
    specs: ['العرض: 90 سم', '3 سرعات شفط', 'فلتر ألومنيوم قابل للغسل', 'إضاءة LED'],
    img: 'hood'
  },
  {
    id: 'tv-43',
    name: 'تلفزيون 43 بوصة سمارت',
    cat: 'tv',
    price: 13700,
    short: '43 بوصة، سمارت، واي فاي، و2 مدخل HDMI.',
    desc: 'تلفزيون سمارت 43 بوصة بصورة FHD. فيه واي فاي ومتصفح ويوتيوب ونتفليكس جاهزين، و2 HDMI و2 USB، وريموت بالعربي.',
    specs: ['المقاس: 43 بوصة FHD', 'سمارت + واي فاي', '2 HDMI و2 USB', 'ضمان سنة'],
    img: 'tv'
  },
  {
    id: 'freezer-200',
    name: 'فريزر رأسي 200 لتر',
    cat: 'cool',
    price: 18300,
    short: '200 لتر، 6 أدراج، ونوفروست من غير تلج.',
    desc: 'فريزر رأسي بيوفر مساحة في المطبخ. 6 أدراج مقسمة للحمة والفراخ والخضار، ونوفروست فمش هتحتاج تفك تلج كل شهر.',
    specs: ['السعة: 200 لتر', '6 أدراج', 'نوفروست', 'إنذار لو الباب فتح'],
    img: 'freezer'
  }
];

const byId = id => PRODUCTS.find(p => p.id === id);
const fmt = n => n.toLocaleString('en-US');
const imgPath = p => `assets/img/${p.img}.webp`;

/* ---------------- state ---------------- */
let activeCat = 'all';
let cart = loadCart();
let sheetProduct = null;
let sheetQty = 1;

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem('alnour-cart-v1') || '[]');
    return Array.isArray(raw) ? raw.filter(it => byId(it.id) && it.qty > 0) : [];
  } catch (e) { return []; }
}
function saveCart() {
  try { localStorage.setItem('alnour-cart-v1', JSON.stringify(cart)); } catch (e) {}
}
const cartCount = () => cart.reduce((n, it) => n + it.qty, 0);
const cartTotal = () => cart.reduce((n, it) => n + byId(it.id).price * it.qty, 0);

/* ---------------- elements ---------------- */
const $ = s => document.querySelector(s);
const grid = $('#grid');
const filters = $('#filters');
const empty = $('#empty');
const cartEl = $('#cart');
const scrim = $('#scrim');
const sheet = $('#sheet');
const toastEl = $('#toast');

/* ---------------- render products ---------------- */
function renderFilters() {
  filters.innerHTML = CATS.map(c =>
    `<button class="chip" type="button" role="tab" data-cat="${c.id}" aria-selected="${c.id === activeCat}">${c.label}</button>`
  ).join('');
}

function renderGrid() {
  const list = activeCat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeCat);
  empty.hidden = list.length > 0;
  grid.innerHTML = list.map(p => {
    const badge = p.badge
      ? `<span class="badge${p.badge === 'سعر خاص' ? ' sale' : ''}">${p.badge}</span>` : '';
    const old = p.old ? `<s>${fmt(p.old)}</s>` : '';
    const catLabel = (CATS.find(c => c.id === p.cat) || {}).label || '';
    return `
      <article class="card">
        <button class="card-media" type="button" data-open="${p.id}" aria-label="تفاصيل ${p.name}">
          ${badge}
          <img src="${imgPath(p)}" alt="${p.name}" width="600" height="600" loading="lazy" decoding="async">
        </button>
        <div class="card-body">
          <p class="cat">${catLabel}</p>
          <h3>${p.name}</h3>
          <p class="desc">${p.short}</p>
          <div class="card-foot">
            <div class="price"><span class="amount">${fmt(p.price)}</span><span class="cur">ج.م</span>${old}</div>
            <button class="add" type="button" data-add="${p.id}" aria-label="أضف ${p.name} للسلة">أضف</button>
          </div>
        </div>
      </article>`;
  }).join('');
}

/* ---------------- cart ---------------- */
function renderCart() {
  const count = cartCount();
  const badge = $('#cartCount');
  badge.textContent = count;
  badge.classList.toggle('zero', count === 0);

  if (!cart.length) {
    $('#cartItems').innerHTML = '<p class="cart-empty">السلة فاضية. اختار جهاز من اللي فوق وابدأ طلبك.</p>';
  } else {
    $('#cartItems').innerHTML = cart.map(it => {
      const p = byId(it.id);
      return `
        <div class="citem">
          <img src="${imgPath(p)}" alt="" width="64" height="64" loading="lazy">
          <div>
            <h4>${p.name}</h4>
            <p class="cprice">${fmt(p.price)} ج.م × ${it.qty} = <b>${fmt(p.price * it.qty)}</b> ج.م</p>
            <div class="cqty">
              <button type="button" data-dec="${p.id}" aria-label="تقليل ${p.name}">−</button>
              <span>${it.qty}</span>
              <button type="button" data-inc="${p.id}" aria-label="زيادة ${p.name}">+</button>
            </div>
          </div>
          <button class="rm" type="button" data-rm="${p.id}" aria-label="حذف ${p.name}">حذف</button>
        </div>`;
    }).join('');
  }
  $('#cartTotal').textContent = fmt(cartTotal());
  $('#sendWa').disabled = !cart.length;
  $('#sendWa').style.opacity = cart.length ? '1' : '.55';
  saveCart();
}

function addToCart(id, qty = 1) {
  const line = cart.find(it => it.id === id);
  if (line) line.qty = Math.min(20, line.qty + qty);
  else cart.push({ id, qty });
  renderCart();
  const p = byId(id);
  showToast(`تمت إضافة ${p.name} للسلة`);
}

function setQty(id, delta) {
  const line = cart.find(it => it.id === id);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) cart = cart.filter(it => it.id !== id);
  renderCart();
}

/* ---------------- overlays ---------------- */
function lock(on) { document.body.classList.toggle('locked', on); }

function openCart() {
  cartEl.setAttribute('aria-hidden', 'false');
  $('#cartBtn').setAttribute('aria-expanded', 'true');
  scrim.hidden = false; lock(true);
  $('#cartClose').focus();
}
function closeCart() {
  cartEl.setAttribute('aria-hidden', 'true');
  $('#cartBtn').setAttribute('aria-expanded', 'false');
  scrim.hidden = true; lock(false);
}

function openSheet(id) {
  const p = byId(id);
  if (!p) return;
  sheetProduct = p; sheetQty = 1;
  const catLabel = (CATS.find(c => c.id === p.cat) || {}).label || '';
  $('#sheetImg').src = imgPath(p);
  $('#sheetImg').alt = p.name;
  $('#sheetCat').textContent = catLabel;
  $('#sheetTitle').textContent = p.name;
  $('#sheetDesc').textContent = p.desc;
  $('#sheetPrice').textContent = fmt(p.price);
  const oldEl = $('#sheetOld');
  oldEl.textContent = p.old ? fmt(p.old) : '';
  oldEl.style.display = p.old ? '' : 'none';
  $('#qVal').textContent = '1';
  $('#sheetSpecs').innerHTML = p.specs.map(s => `<li>${s}</li>`).join('');
  sheet.setAttribute('aria-hidden', 'false');
  lock(true);
  sheet.querySelector('.sheet-x').focus();
}
function closeSheet() {
  sheet.setAttribute('aria-hidden', 'true');
  if (cartEl.getAttribute('aria-hidden') === 'true') { scrim.hidden = true; lock(false); }
  sheetProduct = null;
}

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

/* ---------------- order preview (no external links) ---------------- */
const SAMPLE_ORDER = [{ id: 'fridge-16', qty: 1 }, { id: 'iron-steam', qty: 1 }];

function messageFor(items) {
  const lines = ['طلب جديد من موقع معرض النور', ''];
  let total = 0;
  items.forEach((it, i) => {
    const p = byId(it.id);
    total += p.price * it.qty;
    lines.push(`${i + 1}) ${p.name} — ${it.qty} × ${fmt(p.price)} = ${fmt(p.price * it.qty)} ج.م`);
  });
  lines.push('', `الإجمالي: ${fmt(total)} ج.م`);
  const name = $('#cName').value.trim();
  const addr = $('#cAddr').value.trim();
  const note = $('#cNote').value.trim();
  if (name) lines.push(`الاسم: ${name}`);
  if (addr) lines.push(`العنوان: ${addr}`);
  if (note) lines.push(`ملاحظات: ${note}`);
  return lines.join('\n');
}

const preview = $('#preview');
function openPreview() {
  if (cartEl.getAttribute('aria-hidden') === 'false') closeCart();
  const items = cart.length ? cart : SAMPLE_ORDER;
  $('#pvText').textContent = messageFor(items);
  preview.setAttribute('aria-hidden', 'false');
  lock(true);
  preview.querySelector('.sheet-x').focus();
}
function closePreview() {
  preview.setAttribute('aria-hidden', 'true');
  if (cartEl.getAttribute('aria-hidden') === 'true' && sheet.getAttribute('aria-hidden') === 'true') lock(false);
}

/* ---------------- events ---------------- */
filters.addEventListener('click', e => {
  const b = e.target.closest('[data-cat]');
  if (!b) return;
  activeCat = b.dataset.cat;
  renderFilters();
  renderGrid();
});

grid.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) { addToCart(add.dataset.add); return; }
  const open = e.target.closest('[data-open]');
  if (open) openSheet(open.dataset.open);
});

$('#cartItems').addEventListener('click', e => {
  const inc = e.target.closest('[data-inc]');
  const dec = e.target.closest('[data-dec]');
  const rm = e.target.closest('[data-rm]');
  if (inc) setQty(inc.dataset.inc, 1);
  else if (dec) setQty(dec.dataset.dec, -1);
  else if (rm) { cart = cart.filter(it => it.id !== rm.dataset.rm); renderCart(); }
});

$('#cartBtn').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
scrim.addEventListener('click', () => { if (sheetProduct) closeSheet(); else closeCart(); });
sheet.addEventListener('click', e => { if (e.target.closest('[data-close-sheet]')) closeSheet(); });

$('#qMinus').addEventListener('click', () => { sheetQty = Math.max(1, sheetQty - 1); $('#qVal').textContent = sheetQty; });
$('#qPlus').addEventListener('click', () => { sheetQty = Math.min(20, sheetQty + 1); $('#qVal').textContent = sheetQty; });
$('#sheetAdd').addEventListener('click', () => {
  if (!sheetProduct) return;
  addToCart(sheetProduct.id, sheetQty);
  closeSheet();
  openCart();
});

$('#sendWa').addEventListener('click', () => {
  if (!cart.length) return;
  openPreview();
});

$('#shopWa').addEventListener('click', openPreview);
preview.addEventListener('click', e => { if (e.target.closest('[data-close-pv]')) closePreview(); });
$('#year').textContent = new Date().getFullYear();

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (preview.getAttribute('aria-hidden') === 'false') closePreview();
  else if (sheetProduct) closeSheet();
  else if (cartEl.getAttribute('aria-hidden') === 'false') closeCart();
});

/* ---------------- boot ---------------- */
renderFilters();
renderGrid();
renderCart();
