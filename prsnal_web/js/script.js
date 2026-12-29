/* ==========================================
   一、導覽列捲動效果
   ========================================== */
// 監聽視窗捲動事件，捲動超過 50px 時加上 .scrolled 樣式
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

/* ==========================================
   二、第一本書（#book-about）點擊展開/收合
   ========================================== */
// 取得第一本書的 DOM 元素
const aboutBook = document.getElementById('book-about');

// 點擊第一本書時切換 .open 類別（0.6 秒 CSS 動畫）
if (aboutBook) {
  aboutBook.addEventListener('click', function(e) {
    e.preventDefault();
    this.classList.toggle('open');
  });
}

/* === 點擊作品書本：先蓋上書頁並切換內容，再立體翻開 === */
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.createElement('div');
  overlay.className = 'page-flip-overlay';
  const sheet = document.createElement('div');
  sheet.className = 'page-flip-sheet';
  overlay.appendChild(sheet);
  document.body.appendChild(overlay);

  const targetBooks = document.querySelectorAll('.books-container .book:nth-child(n+2)');

  targetBooks.forEach((book) => {
    book.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = book.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (!targetSection) return;

      // 1. 先讓整張書頁覆蓋畫面
      overlay.classList.remove('flipping');
      overlay.classList.add('active');
      void overlay.offsetWidth; // 強制重繪

      // 2. 在書頁遮住畫面的瞬間（0.15 秒後），悄悄把背景切到作品區
      setTimeout(() => {
        targetSection.scrollIntoView({ behavior: 'auto', block: 'start' });
        // 3. 緊接著把書頁向左掀開，露出下面的新頁面
        overlay.classList.add('flipping');
      }, 150);

      // 4. 動畫結束後隱藏遮罩
      setTimeout(() => {
        overlay.classList.remove('active', 'flipping');
      }, 1150);
    });
  });
});


/* ==========================================
   四、右下角「回目錄」書籤按鈕
   ========================================== */
// 取得書籤按鈕與書架區塊
const bookmarkBtn = document.getElementById('back-to-top');
const bookshelf = document.getElementById('bookshelf');

if (bookmarkBtn && bookshelf) {
  bookmarkBtn.addEventListener('click', function(e) {
    e.preventDefault();
    // 點擊後平滑捲回書架目錄
    bookshelf.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}