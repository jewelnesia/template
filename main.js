// ===============================
// Nadama Clean Main JS
// ===============================

// SAFE HELPER
function safe(val) {
  return val ?? '';
}

// ===============================
// PRODUCT IMAGE FIX
// ===============================
function fixProductImages() {
  document.querySelectorAll('.is_loop article').forEach(article => {
    let img = article.querySelector('img');

    // Kalau tidak ada img → skip
    if (!img) return;

    // Fix data-src → src (lazy load issue)
    if (img.dataset.src && !img.src) {
      img.src = img.dataset.src;
    }

    // Fallback kalau kosong
    if (!img.src || img.src.trim() === '') {
      img.src = 'https://via.placeholder.com/300x300?text=Nadama';
    }

    // Force visible
    img.style.opacity = 1;
  });
}

// ===============================
// LAZY LOAD SIMPLE
// ===============================
function lazyLoad() {
  const images = document.querySelectorAll('img[data-src]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;

        img.src = img.dataset.src;
        img.removeAttribute('data-src');

        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => observer.observe(img));
}

// ===============================
// DEBUG MODE (optional)
// ===============================
function debugProducts() {
  document.querySelectorAll('.is_loop article').forEach((el, i) => {
    const title = safe(el.querySelector('.title')?.innerText);
    const price = safe(el.querySelector('.price')?.innerText);
    const img = el.querySelector('img');

    console.log(`Product ${i}:`, {
      title,
      price,
      img: img ? img.src : 'NO IMAGE'
    });
  });
}

// ===============================
// INIT
// ===============================
window.addEventListener('load', () => {
  try {
    fixProductImages();
    lazyLoad();

    // optional debug
    // debugProducts();

    console.log("✅ Nadama main.js loaded clean");
  } catch (err) {
    console.error("❌ JS Error:", err);
  }
});
