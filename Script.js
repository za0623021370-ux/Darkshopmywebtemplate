// 1. ระบบเปลี่ยนภาษา (TH / EN)
let currentLang = 'TH';
const translations = {
    'TH': {
        home: 'หน้าหลัก', shop: 'ช้อป', login: 'เข้าสู่ระบบ',
        filter: 'ตัวกรอง', category: 'หมวดหมู่', price: 'ราคา',
        search: 'ค้นหาสินค้า แบรนด์ หรือชื่อสินค้า'
    },
    'EN': {
        home: 'Home', shop: 'Shop', login: 'Login',
        filter: 'Filter', category: 'Category', price: 'Price',
        search: 'Search products, brands...'
    }
};

function toggleLanguage() {
    currentLang = currentLang === 'TH' ? 'EN' : 'TH';
    document.getElementById('lang-btn').innerText = currentLang + ' ⌄';
    
    // เปลี่ยนข้อความในหน้าเว็บตามภาษาที่เลือก
    const lang = translations[currentLang];
    document.getElementById('text-home').innerText = lang.home;
    document.getElementById('text-shop').innerText = lang.shop;
    document.getElementById('text-login').innerText = lang.login;
    document.getElementById('text-filter').innerText = lang.filter;
    document.getElementById('text-category').innerText = lang.category;
    document.getElementById('text-price').innerText = lang.price;
    document.getElementById('searchInput').placeholder = lang.search;
}

// 2. ระบบค้นหาสินค้า (Search Function)
function searchProduct() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const productCards = document.getElementsByClassName('product-card');

    for (let i = 0; i < productCards.length; i++) {
        const name = productCards[i].querySelector('.name').innerText.toLowerCase();
        // ถ้าชื่อสินค้ามีคำที่พิมพ์ในช่องค้นหา ให้แสดง ถ้าไม่มีให้ซ่อน
        if (name.includes(input)) {
            productCards[i].style.display = "block";
        } else {
            productCards[i].style.display = "none";
        }
    }
}