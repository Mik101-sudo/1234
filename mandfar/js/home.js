/* ============================================
   HOMEPAGE JAVASCRIPT
   ============================================ */

// ---- HERO SLIDESHOW ----
(function() {
  const slides = document.querySelectorAll('.hero-bg-slide');
  if (!slides.length) return;
  
  let current = 0;
  slides[0].classList.add('active');
  
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
})();

// ---- HERO TEXT ANIMATION ----
(function() {
  const heroTitle = document.querySelector('.hero-title');
  const heroSub = document.querySelector('.hero-subtitle');
  const heroActions = document.querySelector('.hero-actions');
  
  if (!heroTitle) return;
  
  setTimeout(() => {
    heroTitle.style.opacity = '1';
    heroTitle.style.transform = 'translateY(0)';
  }, 200);
  
  if (heroSub) setTimeout(() => {
    heroSub.style.opacity = '1';
    heroSub.style.transform = 'translateY(0)';
  }, 400);
  
  if (heroActions) setTimeout(() => {
    heroActions.style.opacity = '1';
    heroActions.style.transform = 'translateY(0)';
  }, 600);
})();

// ---- SUB-COMPANY CARD IMAGE ROTATION ----
(function() {
  // Each card will rotate through multiple background images
  const cardImages = {
    'construction': [
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
      'https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=1200&q=80'
    ],
    'mining': [
      'https://images.unsplash.com/photo-1578307893043-7ee0d5cb0e35?w=1200&q=80',
      'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=1200&q=80',
      'https://images.unsplash.com/photo-1529928526548-8ca30de5a852?w=1200&q=80'
    ],
    'electro': [
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80',
      'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1200&q=80',
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&q=80'
    ]
  };
  
  Object.keys(cardImages).forEach(key => {
    const card = document.querySelector(`.sub-card[data-type="${key}"]`);
    if (!card) return;
    const bg = card.querySelector('.sub-card-bg');
    let idx = 0;
    bg.style.backgroundImage = `url('${cardImages[key][0]}')`;
    
    setInterval(() => {
      idx = (idx + 1) % cardImages[key].length;
      bg.style.backgroundImage = `url('${cardImages[key][idx]}')`;
    }, 4000 + Math.random() * 2000);
  });
})();

// ---- PARTNER LOGOS DUPLICATION (infinite scroll) ----
(function() {
  const track = document.querySelector('.partners-track');
  if (!track) return;
  const items = track.innerHTML;
  track.innerHTML = items + items; // duplicate for seamless loop
})();
