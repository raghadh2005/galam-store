const products = [
    { id: 1, name: 'مقدمة في إدارة الأعمال', category: 'books', price: 35, icon: '📘', color: '#d7ebe5' },
    { id: 2, name: 'مبادئ المحاسبة', category: 'books', price: 40, icon: '📗', color: '#e3efd7' },
    { id: 3, name: 'التسويق الرقمي', category: 'books', price: 30, icon: '📙', color: '#f7e6cf' },
    { id: 4, name: 'دفتر جامعي 200 ورقة', category: 'stationery', price: 8, icon: '📓', color: '#e9e2f5' },
    { id: 5, name: 'طقم أقلام ملونة', category: 'stationery', price: 12, icon: '🖍️', color: '#f9dede' },
    { id: 6, name: 'ملفات بلاستيكية (10 قطع)', category: 'stationery', price: 6, icon: '🗂️', color: '#dde8f6' },
    { id: 7, name: 'آلة حاسبة علمية', category: 'tools', price: 45, icon: '🧮', color: '#e6e6e6' },
    { id: 8, name: 'مسطرة وأدوات هندسية', category: 'tools', price: 10, icon: '📐', color: '#fbeccb' }
];

// ===== اختيار العناصر (الأسبوع 9) =====
const grid = document.getElementById('productsGrid');
const emptyMsg = document.getElementById('emptyMsg');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter');
const cartCount = document.getElementById('cartCount');
const themeToggle = document.getElementById('themeToggle');
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');

let currentCategory = 'all';

// ===== عرض المنتجات =====
function renderProducts() {
    const term = searchInput.value.trim();
    const visible = products.filter(p =>
        (currentCategory === 'all' || p.category === currentCategory) && p.name.includes(term)
    );

    grid.innerHTML = '';
    visible.forEach(p => {
        const card = document.createElement('article');
        card.className = 'product';
        card.innerHTML = `
            <div class="product-cover" style="background:${p.color}">${p.icon}</div>
            <div class="product-body">
                <h3></h3>
                <span class="price">${p.price} ₪</span>
                <button class="btn btn-primary" data-id="${p.id}">أضف إلى السلة</button>
            </div>`;
        card.querySelector('h3').textContent = p.name; // textContent أكثر أماناً للنصوص
        grid.appendChild(card);
    });

    emptyMsg.hidden = visible.length > 0;
}

// ===== التصفية حسب الفئة =====
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderProducts();
    });
});

// ===== البحث أثناء الكتابة =====
searchInput.addEventListener('input', renderProducts);

// ===== السلة: تفويض الأحداث + localStorage (الأسبوعان 9 و 10) =====
let cart = Number(localStorage.getItem('qalam-cart')) || 0;
cartCount.textContent = cart;

grid.addEventListener('click', e => {
    if (!e.target.matches('button[data-id]')) return;
    cart++;
    localStorage.setItem('qalam-cart', cart);
    cartCount.textContent = cart;
    cartCount.parentElement.classList.remove('bump');
    void cartCount.parentElement.offsetWidth; // لإعادة تشغيل الحركة
    cartCount.parentElement.classList.add('bump');
});

// ===== الوضع الليلي مع حفظ الاختيار =====
function applyTheme(theme) {
    document.body.classList.toggle('dark', theme === 'dark');
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}
applyTheme(localStorage.getItem('qalam-theme') || 'light');

themeToggle.addEventListener('click', () => {
    const next = document.body.classList.contains('dark') ? 'light' : 'dark';
    localStorage.setItem('qalam-theme', next);
    applyTheme(next);
});

// ===== قائمة الجوال =====
menuBtn.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
});
mainNav.addEventListener('click', e => {
    if (e.target.tagName === 'A') mainNav.classList.remove('open');
});

// ===== التحقق من نموذج التواصل =====
const form = document.getElementById('contactForm');

function setError(id, message) {
    document.getElementById(id + 'Error').textContent = message;
    document.getElementById(id).classList.toggle('invalid', message !== '');
}

form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();
    let ok = true;

    if (name.length < 3) { setError('name', 'اكتب اسمك (3 أحرف على الأقل).'); ok = false; }
    else setError('name', '');

    if (!/^05\d{8}$/.test(phone)) { setError('phone', 'رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام.'); ok = false; }
    else setError('phone', '');

    if (message.length < 10) { setError('message', 'الرسالة قصيرة جداً (10 أحرف على الأقل).'); ok = false; }
    else setError('message', '');

    if (ok) {
        document.getElementById('successMsg').hidden = false;
        form.reset();
    }
});

// ===== السنة الحالية في التذييل =====
document.getElementById('year').textContent = new Date().getFullYear();

renderProducts();