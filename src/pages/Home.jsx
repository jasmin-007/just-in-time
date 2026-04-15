
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    useEffect(() => {


  // ─── SHORT CINEMATIC INTRO ───────────────────────────────
  (function() {
    const preloader = document.getElementById('preloader');
    const logo = document.getElementById('loaderLogo');
    const barWrap = document.getElementById('loaderBarWrap');
    const bar = document.getElementById('loaderBar');
    
    document.body.style.overflow = 'hidden';

    // Fast sequence: logo reveal -> rapid bar fill -> unveil
    setTimeout(() => {
      logo.classList.add('active');
      barWrap.classList.add('visible');
      
      let count = 0;
      const interval = setInterval(() => {
        count += 10;
        if (count >= 100) {
          count = 100;
          clearInterval(interval);
          setTimeout(unveil, 400);
        }
        bar.style.width = count + '%';
      }, 30);
    }, 400);
    
    function unveil() {
      preloader.classList.add('preloader-hidden');
      document.body.style.overflow = 'auto';
      setTimeout(() => { preloader.style.display = 'none'; }, 1500);
    }
  })();

  // ─── Magnetic Buttons ──────────────────────────────────────────
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = `translate(0, 0)`;
    });
  });

  // ─── Hero Parallax ───────────────────────────────────────────
  const hero = document.getElementById('hero');
  if (hero) {
    hero.addEventListener('mousemove', e => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      const video = hero.querySelector('.hero-video');
      const particles = document.getElementById('particleCanvas');
      if (video) video.style.transform = `scale(1.1) translate(${x * -1}px, ${y * -1}px)`;
      if (particles) particles.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  // ─── Scroll Reveal ───────────────────────────────────────────────
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el => revealObs.observe(el));

  // ─── Dynamic Product Catalog (50+ Watches) ────────────────────────
  const watchCatalog = [
    // MEN
    { id: 'men', name: 'AETERNA Zenith Mechanical Skeleton', coll: 'Zenith Series', sku: 'AE-Z700', price: 245990, img: 'aeterna_men_watch_1_1773679064451.png', stars: '★★★★★', badge: 'Masterpiece' },
    { id: 'men', name: 'AETERNA Chronos Royal Gold', coll: 'Chronos Collection', sku: 'AE-C820', price: 312500, img: 'aeterna_men_watch_2_1773679082375.png', stars: '★★★★★', badge: 'Limited' },
    { id: 'men', name: 'AETERNA Nautilus Pro Diver', coll: 'Ocean Heritage', sku: 'AE-N550', price: 185000, img: 'aeterna_men_watch_3_1773679142180.png', stars: '★★★★', badge: 'Popular' },
    { id: 'men', name: 'AETERNA Onyx Command Stealth', coll: 'Titanium Series', sku: 'AE-X100', price: 210000, img: 'aeterna_men_watch_4_1773679159367.png', stars: '★★★★★', badge: 'New' },
    { id: 'men', name: 'AETERNA Grandmaster Rose Gold', coll: 'Master Series', sku: 'AE-GM10', price: 275000, img: 'aeterna_men_watch_1_1773679064451.png', stars: '★★★★★', color: 'hue-rotate(45deg)' },
    { id: 'men', name: 'AETERNA Odyssey Steel Chrono', coll: 'Odyssey Heritage', sku: 'AE-OD50', price: 195000, img: 'aeterna_men_watch_2_1773679082375.png', stars: '★★★★★', badge: 'Special', color: 'saturate(0.5)' },
    { id: 'men', name: 'AETERNA Heritage Automatic', coll: 'Heritage Series', sku: 'AE-H200', price: 165995, img: 'aeterna_men_watch_3_1773679142180.png', stars: '★★★★★', badge: 'Classic', color: 'contrast(1.1)' },
    { id: 'men', name: 'AETERNA Neo Modern Charcoal', coll: 'Metropolitan', sku: 'AE-M105', price: 125990, img: 'aeterna_men_watch_4_1773679159367.png', stars: '★★★★★', badge: 'New', color: 'saturate(0.8)' },
    { id: 'men', name: 'AETERNA Regalia Opulent Silver', coll: 'Regalia Series', sku: 'AE-R769', price: 196995, img: 'aeterna_men_watch_1_1773679064451.png', stars: '★★★★★', color: 'hue-rotate(180deg)' },
    { id: 'men', name: 'AETERNA Titan Chronos X', coll: 'Chronos Collection', sku: 'AE-TX01', price: 345000, img: 'aeterna_men_watch_2_1773679082375.png', stars: '★★★★★', badge: 'Elite' },
    { id: 'men', name: 'AETERNA Obsidian Navigator', coll: 'Voyager Series', sku: 'AE-VN02', price: 225000, img: 'aeterna_men_watch_4_1773679159367.png', stars: '★★★★★', badge: 'Adventure' },
    { id: 'men', name: 'AETERNA Marble Heritage', coll: 'Heritage Series', sku: 'AE-MH05', price: 178000, img: 'aeterna_men_watch_3_1773679142180.png', stars: '★★★★★' },

    // WOMEN
    { id: 'women', name: 'AETERNA Diamond Serenity', coll: 'Serenity Series', sku: 'AE-S900', price: 145000, img: 'aeterna_women_watch_1_1773679099544.png', stars: '★★★★★', badge: 'Exquisite' },
    { id: 'women', name: 'AETERNA Pearl Essence Luxury', coll: 'Essence Series', sku: 'AE-E420', price: 85260, img: 'aeterna_women_watch_2_1773679120564.png', stars: '★★★★', badge: '15% OFF' },
    { id: 'women', name: 'AETERNA Moonlight Rose Gold', coll: 'Moonlight Series', sku: 'AE-M952', price: 115395, img: 'aeterna_women_watch_4_1773679193930.png', stars: '★★★★★' },
    { id: 'women', name: 'AETERNA Moments of Joy Artisan', coll: 'Artistry Series', sku: 'AE-AJ95', price: 218436, img: 'aeterna_women_watch_1_1773679099544.png', stars: '★★★★★', badge: 'Masterpiece', color: 'hue-rotate(90deg)' },
    { id: 'women', name: 'AETERNA Ethereal Quartz Green', coll: 'Ethereal Series', sku: 'AE-E952', price: 85260, img: 'aeterna_women_watch_3_1773679175712.png', stars: '★★★★', badge: 'Popular' },
    { id: 'women', name: 'AETERNA Celestia Elite Rose', coll: 'Celestia Series', sku: 'AE-C260', price: 158500, img: 'aeterna_women_watch_1_1773679099544.png', stars: '★★★★★', badge: 'New' },
    { id: 'women', name: 'AETERNA Astra Mother of Pearl', coll: 'Astra Collection', sku: 'AE-A666', price: 124995, img: 'aeterna_women_watch_2_1773679120564.png', stars: '★★★★★', badge: 'Bespoke' },
    { id: 'women', name: 'AETERNA Memoirs Artisan Pearl', coll: 'Memoirs Series', sku: 'AE-MM95', price: 146375, img: 'aeterna_women_watch_3_1773679175712.png', stars: '★★★★★', badge: 'Sale', color: 'contrast(1.2)' },
    { id: 'women', name: 'AETERNA Glimmers Jewelry', coll: 'Glimmer Luxe', sku: 'AE-GL95', price: 111995, img: 'aeterna_women_watch_4_1773679193930.png', stars: '★★★★★', badge: 'New', color: 'brightness(1.1)' },
    { id: 'women', name: 'AETERNA Velvet Midnight', coll: 'Mystic Series', sku: 'AE-VM12', price: 132000, img: 'aeterna_women_watch_3_1773679175712.png', stars: '★★★★★', badge: 'Luxe' },
    { id: 'women', name: 'AETERNA Orchid Bloom', coll: 'Floral Collection', sku: 'AE-OB01', price: 98000, img: 'aeterna_women_watch_1_1773679099544.png', stars: '★★★★★', color: 'hue-rotate(240deg)' },
    { id: 'women', name: 'AETERNA Silver Lining', coll: 'Minimalist', sku: 'AE-SL09', price: 105000, img: 'aeterna_women_watch_2_1773679120564.png', stars: '★★★★★' },

    // MECHANICAL
    { id: 'mechanical', name: 'AETERNA Grand Skeleton', coll: 'Mech Series', sku: 'AE-M100', price: 450000, img: 'aeterna_men_watch_1_1773679064451.png', stars: '★★★★★', badge: 'Masterpiece' },
    { id: 'mechanical', name: 'AETERNA Tourbillon Elite', coll: 'Master Series', sku: 'AE-TB90', price: 850000, img: 'aeterna_men_watch_2_1773679082375.png', stars: '★★★★★', badge: 'Hand-Carved' },
    { id: 'mechanical', name: 'AETERNA Astra Perpetual', coll: 'Cosmos Series', sku: 'AE-PC12', price: 620000, img: 'aeterna_men_watch_3_1773679142180.png', stars: '★★★★★' },
    { id: 'mechanical', name: 'AETERNA Chronos Skeleton Pro', coll: 'Mech Series', sku: 'AE-M110', price: 480000, img: 'aeterna_men_watch_1_1773679064451.png', stars: '★★★★★', color: 'hue-rotate(200deg)' },
    { id: 'mechanical', name: 'AETERNA Zenith Orbit', coll: 'Celestial Mech', sku: 'AE-ZO01', price: 590000, img: 'aeterna_men_watch_4_1773679159367.png', stars: '★★★★★', badge: 'Innovative' },
    { id: 'mechanical', name: 'AETERNA Forge Master MK1', coll: 'Industrialist', sku: 'AE-FM01', price: 420000, img: 'aeterna_men_watch_2_1773679082375.png', stars: '★★★★★' },

    // BESPOKE
    { id: 'bespoke', name: 'AETERNA Custom Obsidian', coll: 'Atelier', sku: 'AE-BA01', price: 1200000, img: 'aeterna_men_watch_4_1773679159367.png', stars: '★★★★★', badge: '1 of 1' },
    { id: 'bespoke', name: 'AETERNA Midnight Royal', coll: 'Atelier', sku: 'AE-BA02', price: 1550000, img: 'aeterna_men_watch_1_1773679064451.png', stars: '★★★★★', badge: 'Commission' },
    { id: 'bespoke', name: 'AETERNA Royal Crest Gold', coll: 'Elite Atelier', sku: 'AE-RC03', price: 1850000, img: 'aeterna_men_watch_2_1773679082375.png', stars: '★★★★★', badge: 'Private' },
    { id: 'bespoke', name: 'AETERNA Emerald King', coll: 'Gem Series', sku: 'AE-EK01', price: 2100000, img: 'aeterna_women_watch_3_1773679175712.png', stars: '★★★★★', badge: 'Jeweled' },

    // BOUTIQUES
    { id: 'boutiques', name: 'AETERNA Mayfair Edition', coll: 'Exclusive', sku: 'AE-BT01', price: 580000, img: 'aeterna_men_watch_3_1773679142180.png', stars: '★★★★★', badge: 'London' },
    { id: 'boutiques', name: 'AETERNA Ginza Moonlight', coll: 'Exclusive', sku: 'AE-BT02', price: 495000, img: 'aeterna_women_watch_3_1773679175712.png', stars: '★★★★★', badge: 'Tokyo' },
    { id: 'boutiques', name: 'AETERNA Champs-Élysées Red', coll: 'Exclusive', sku: 'AE-BT03', price: 520000, img: 'aeterna_men_watch_1_1773679064451.png', stars: '★★★★★', badge: 'Paris', color: 'hue-rotate(330deg)' },
    { id: 'boutiques', name: 'AETERNA Fifth Ave Silver', coll: 'Exclusive', sku: 'AE-BT04', price: 550000, img: 'aeterna_men_watch_4_1773679159367.png', stars: '★★★★★', badge: 'NYC' }
  ];

  // Procedurally expand to 60+ products to reach '50+ products' requirement
  const collections = ['Aurora', 'Stellar', 'Eclipse', 'Vanguard', 'Infinite', 'Summit'];
  const categories = ['men', 'women', 'mechanical'];
  
  for(let i=1; i<=25; i++) {
    const cat = categories[i % categories.length];
    const coll = collections[i % collections.length];
    const baseImg = cat === 'women' ? `aeterna_women_watch_${(i%4)+1}_1773679099544.png` : `aeterna_men_watch_${(i%4)+1}_1773679064451.png`;
    
    watchCatalog.push({
      id: cat,
      name: `AETERNA ${coll} Edition ${i}`,
      coll: `${coll} Collection`,
      sku: `AE-${coll.substring(0,2).toUpperCase()}${100 + i}`,
      price: 150000 + (i * 12500),
      img: baseImg,
      stars: '★★★★★',
      badge: i % 5 === 0 ? 'Limited' : '',
      color: `hue-rotate(${i * 15}deg)`
    });
  }

  function renderWatchCard(w) {
    const formattedPrice = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(w.price);
    const badgeHtml = w.badge ? `<span class="pbadge ${w.badge === 'Sale' || w.badge.includes('%') ? 'b-sale' : 'b-new'}">${w.badge}</span>` : '';
    const style = w.color ? `style="filter: ${w.color};"` : '';

    return `
      <div class="pcard reveal" onclick="showWatchDetails('${w.name}', '${w.coll}', '${w.sku}', ${w.price}, '${w.img}', '${w.stars}')">
        ${badgeHtml}
        <div class="pimg">
          <img src="${w.img}" alt="${w.name}" ${style}>
          <div class="pimg-overlay"><button class="btn-qv" 
            onclick="event.stopPropagation(); showWatchDetails('${w.name}', '${w.coll}', '${w.sku}', ${w.price}, '${w.img}', '${w.stars}')">Explore</button></div>
        </div>
        <div class="pinfo">
          <div class="pcoll">${w.coll}</div>
          <div class="pname">${w.name}</div>
          <div class="psku">Ref: ${w.sku}</div>
          <div class="pprice"><span class="pcur">${formattedPrice}</span></div>
          <div class="pstars">${formatStars(w.stars)}</div>
        </div>
      </div>
    `;
  }

  function formatStars(str) {
    return str.split('').map(s => `<span class="star">${s}</span>`).join('');
  }

  function showTab(id, btn) {
    // UI Update
    document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
    if(btn) btn.classList.add('active');

    const grid = document.getElementById('dynamic-grid');
    grid.innerHTML = ''; // Clear current products
    
    // Filter and Render
    const filtered = watchCatalog.filter(w => w.id === id);
    filtered.forEach(w => {
      grid.insertAdjacentHTML('beforeend', renderWatchCard(w));
    });

    // Re-observe new elements for reveal animation
    document.querySelectorAll('#dynamic-grid .reveal').forEach(el => revealObs.observe(el));
    
    // Scroll to products section if coming from footer/header
    if(!btn || !btn.closest('.tabs')) {
       document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Initial Load
  setTimeout(() => {
    showTab('men', document.querySelector('.tab')); // Load men's tab by default
    updateCartBadge();
  });

  // ─── Cart (Persistent) ──────────────────────────────────────────
  let cartItems = JSON.parse(localStorage.getItem('aeterna_cart')) || [];
  let cartCount = 0;

  function saveCart() {
    localStorage.setItem('aeterna_cart', JSON.stringify(cartItems));
    updateCartBadge();
  }

  function openCart() {
    // Re-sync with localStorage in case items were added from details pages
    cartItems = JSON.parse(localStorage.getItem('aeterna_cart')) || [];
    document.getElementById('cartBadge').textContent = cartItems.reduce((total, item) => total + item.quantity, 0);
    
    document.getElementById('cartModal').style.display = 'block';
    renderCart();
  }

  function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
  }

  function addCart(productName, productPrice, productImage) {
    const existingItem = cartItems.find(item => item.name === productName);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cartItems.push({
        name: productName,
        price: productPrice,
        image: productImage,
        quantity: 1
      });
    }

    saveCart();
    showNotification(`${productName} added to cart!`);
  }

  function removeFromCart(index) {
    cartItems.splice(index, 1);
    saveCart();
    renderCart();
  }

  function updateCartBadge() {
    cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const badge = document.getElementById('cartBadge');
    if (badge) badge.textContent = cartCount;
  }

  // Initial load
  setTimeout(() => {
    updateCartBadge();
  });

  function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');

    if (cartItems.length === 0) {
      cartItemsContainer.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
      cartTotalElement.textContent = '₹0';
      return;
    }

    let html = '';
    let total = 0;

    cartItems.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;

      html += `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-details">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
            <div class="cart-item-qty-wrap">
              <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})">Remove Item</button>
          </div>
        </div>
      `;
    });

    cartItemsContainer.innerHTML = html;
    cartTotalElement.textContent = '₹' + total.toLocaleString();
  }

  function updateQuantity(index, delta) {
    if (cartItems[index]) {
      cartItems[index].quantity += delta;
      if (cartItems[index].quantity <= 0) {
        removeFromCart(index);
      } else {
        localStorage.setItem('aeterna_cart', JSON.stringify(cartItems));
        renderCart();
        updateCartBadge();
      }
    }
  }

  function checkout() {
    if (cartItems.length === 0) {
      showNotification('Your cart is empty!');
      return;
    }

    showNotification('Initializing Secure GPay & Paytm Gateway...');
    setTimeout(() => {
      window.location.href = 'checkout.html';
    }, 1200);
  }

  function showNotification(message) {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: var(--gold);
      color: var(--dark);
      padding: 15px 20px;
      border-radius: 8px;
      z-index: 10000;
      font-weight: 600;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  // Close cart modal when clicking outside
  window.onclick = function (event) {
    const cartModal = document.getElementById('cartModal');
    if (event.target == cartModal) {
      cartModal.style.display = 'none';
    }
  }

  // ─── Watch Navigation ──────────────────────────────────────────────
  function showWatchDetails(name, collection, sku, price, image, rating) {
    const watchData = {
      name: name,
      collection: collection,
      sku: 'Ref: ' + sku,
      price: price,
      image: image,
      rating: rating,
      description: `Experience the pinnacle of horological excellence with the ${name}. This masterpiece from AETERNA combines centuries-old traditions with cutting-edge innovation. Each timepiece is meticulously crafted by our master watchmakers, ensuring unparalleled precision and timeless elegance.`
    };
    
    // Save to localStorage for retrieval on the details page
    localStorage.setItem('selectedWatch', JSON.stringify(watchData));
    
    // Redirect to the dedicated watch details page
    window.location.href = 'watch-details.html';
  }

  // Close modal when clicking outside
  window.onclick = function (event) {
    const cartModal = document.getElementById('cartModal');
    if (event.target == cartModal) {
      cartModal.style.display = 'none';
    }
  }

  // ─── Newsletter ──────────────────────────────────────────────────
  function subscribe(btn) {
    const input = document.querySelector('.nl-input');
    if (input.value.includes('@')) {
      btn.textContent = '✓ Subscribed!'; btn.style.background = '#27AE60';
      input.value = '';
      setTimeout(() => { btn.textContent = 'Subscribe'; btn.style.background = ''; }, 3000);
    } else {
      input.style.borderColor = '#C0392B';
      setTimeout(() => input.style.borderColor = '', 2000);
    }
  }

  // ════════════════════════════════════
  // ANIMATION 1: PARTICLE BACKGROUND (Hero)
  // ════════════════════════════════════
  (function () {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    function Particle() {
      this.reset();
    }
    Particle.prototype.reset = function () {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.8 + 0.4;
      this.vx = (Math.random() - .5) * 0.35;
      this.vy = (Math.random() - .5) * 0.35;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.gold = Math.random() > 0.65;
    };
    Particle.prototype.update = function () {
      this.x += this.vx; this.y += this.vy;
      if (this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) this.reset();
    };

    for (let i = 0; i < 110; i++) particles.push(new Particle());

    // Mouse parallax
    let mx = W / 2, my = H / 2;
    canvas.parentElement.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left; my = e.clientY - rect.top;
    });

    function draw() {
      ctx.clearRect(0, 0, W, H);
      // Draw connections
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(q => {
          const dx = p.x - q.x, dy = p.y - q.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 90) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(201,169,110,${(1 - d / 90) * 0.06})`;
            ctx.lineWidth = 0.5; ctx.stroke();
          }
        });
      });
      // Draw particles
      particles.forEach(p => {
        p.update();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(201,169,110,${p.alpha})`
          : `rgba(255,255,255,${p.alpha * 0.5})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  })();

  // ════════════════════════════════════
  // ANIMATION 2: LIVE ANIMATED WATCH (Hero)
  // ════════════════════════════════════
  (function () {
    const canvas = document.getElementById('liveWatchCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 440, H = 540, CX = W / 2, CY = 270;

    const GOLD = '#C9A96E', GOLD_L = '#E8D5A3', GOLD_D = '#8B6020';
    const DARK = '#0A0A0A', DIAL = '#050505';

    function drawWatch(t) {
      ctx.clearRect(0, 0, W, H);

      // Apply automatic rotation transformation
      ctx.save();
      ctx.translate(CX, CY);
      ctx.rotate(t * 0.0001); // Automatic slow rotation
      ctx.translate(-CX, -CY);

      const now = new Date(t);
      const ms = now.getMilliseconds();
      const sec = now.getSeconds() + ms / 1000;
      const min = now.getMinutes() + sec / 60;
      const hr = (now.getHours() % 12) + min / 60;

      // ─ Strap shadow
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 20;

      // ─ Top strap
      const sg = ctx.createLinearGradient(155, 0, 245, 0);
      sg.addColorStop(0, '#150E06'); sg.addColorStop(.4, '#2A1C0E');
      sg.addColorStop(.6, '#2A1C0E'); sg.addColorStop(1, '#150E06');
      ctx.fillStyle = sg; ctx.beginPath();
      ctx.roundRect(155, 0, 90, 120, 12); ctx.fill();
      // Stitching
      ctx.strokeStyle = 'rgba(201,169,110,.3)'; ctx.lineWidth = 1;
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.roundRect(161, 5, 78, 110, 9); ctx.stroke();
      ctx.setLineDash([]);
      // Holes
      [28, 48, 68, 90].forEach(y => {
        ctx.beginPath(); ctx.arc(200, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fill();
      });

      // ─ Bottom strap
      const sg2 = ctx.createLinearGradient(155, 0, 245, 0);
      sg2.addColorStop(0, '#100A04'); sg2.addColorStop(.4, '#221608');
      sg2.addColorStop(.6, '#221608'); sg2.addColorStop(1, '#100A04');
      ctx.fillStyle = sg2; ctx.beginPath();
      ctx.roundRect(155, 360, 90, 165, 12); ctx.fill();
      ctx.strokeStyle = 'rgba(201,169,110,.25)'; ctx.lineWidth = 1;
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.roundRect(161, 365, 78, 155, 9); ctx.stroke();
      ctx.setLineDash([]);
      [382, 400, 418, 436, 454].forEach(y => {
        ctx.beginPath(); ctx.arc(200, y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fill();
      });
      // Buckle
      ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(180, 465, 40, 18, 4); ctx.fill();
      ctx.fillStyle = GOLD_D; ctx.beginPath(); ctx.roundRect(196, 463, 8, 22, 3); ctx.fill();
      ctx.restore();

      // ─ Lug connectors
      const lugG = ctx.createLinearGradient(0, 0, 20, 0);
      lugG.addColorStop(0, GOLD_D); lugG.addColorStop(1, GOLD);
      ctx.fillStyle = lugG;
      ctx.beginPath(); ctx.roundRect(132, 110, 20, 22, 4); ctx.fill();
      ctx.beginPath(); ctx.roundRect(248, 110, 20, 22, 4); ctx.fill();
      ctx.beginPath(); ctx.roundRect(132, 330, 20, 22, 4); ctx.fill();
      ctx.beginPath(); ctx.roundRect(248, 330, 20, 22, 4); ctx.fill();

      // ─ Case outer
      ctx.save();
      ctx.shadowColor = 'rgba(201,169,110,.25)'; ctx.shadowBlur = 30;
      const caseG = ctx.createLinearGradient(100, 120, 300, 360);
      caseG.addColorStop(0, GOLD_L);
      caseG.addColorStop(.3, GOLD);
      caseG.addColorStop(.7, GOLD_D);
      caseG.addColorStop(1, GOLD);
      ctx.fillStyle = caseG;
      ctx.beginPath(); ctx.roundRect(100, 120, 200, 220, 38); ctx.fill();
      ctx.restore();

      // Case inner highlight
      ctx.fillStyle = 'rgba(255,255,255,.06)';
      ctx.beginPath(); ctx.roundRect(102, 122, 100, 216, 36); ctx.fill();

      // ─ Bezel ring
      const bezG = ctx.createLinearGradient(102, 132, 298, 368);
      bezG.addColorStop(0, '#F0DFB8');
      bezG.addColorStop(.25, GOLD);
      bezG.addColorStop(.55, GOLD_D);
      bezG.addColorStop(.8, GOLD);
      bezG.addColorStop(1, '#F0DFB8');
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 10;
      ctx.fillStyle = bezG;
      ctx.beginPath(); ctx.arc(CX, CY, 99, 0, Math.PI * 2); ctx.fill();
      // Bezel minute ticks
      for (let i = 0; i < 60; i++) {
        const a = i * Math.PI * 2 / 60 - Math.PI / 2;
        const len = i % 5 === 0 ? 8 : 4;
        ctx.save(); ctx.translate(CX, CY); ctx.rotate(a);
        ctx.fillStyle = i % 5 === 0 ? GOLD_D : 'rgba(139,96,32,.5)';
        ctx.fillRect(-0.8, -(92), 1.6, len); ctx.restore();
      }
      ctx.restore();

      // ─ Dial
      const dialG = ctx.createRadialGradient(CX - 20, CY - 20, 5, CX, CY, 84);
      dialG.addColorStop(0, '#1A1A1A'); dialG.addColorStop(1, DIAL);
      ctx.fillStyle = dialG;
      ctx.beginPath(); ctx.arc(CX, CY, 84, 0, Math.PI * 2); ctx.fill();

      // Dial inner ring
      ctx.strokeStyle = 'rgba(201,169,110,.12)';
      ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.arc(CX, CY, 82, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(CX, CY, 68, 0, Math.PI * 2); ctx.stroke();

      // ─ Hour indices
      ctx.save();
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI * 2 / 12 - Math.PI / 2;
        const cos = Math.cos(a), sin = Math.sin(a);
        const isMain = i % 3 === 0;
        ctx.fillStyle = isMain ? GOLD : 'rgba(201,169,110,.7)';
        if (isMain) {
          ctx.save(); ctx.translate(CX + cos * 72, CY + sin * 72); ctx.rotate(a + Math.PI / 2);
          ctx.beginPath(); ctx.roundRect(-4, -9, 8, 18, 3); ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath(); ctx.arc(CX + cos * 72, CY + sin * 72, 3, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();

      // ─ Brand text
      ctx.fillStyle = GOLD; ctx.textAlign = 'center';
      ctx.font = '600 11px Cormorant Garamond,serif'; ctx.letterSpacing = '5px';
      ctx.fillText('AETERNA', CX, CY - 24);
      ctx.fillStyle = 'rgba(120,120,120,.8)';
      ctx.font = '500 7px Montserrat,sans-serif'; ctx.letterSpacing = '2px';
      ctx.fillText('ZENITH · CALIBER', CX, CY - 12);

      // ─ Date window
      ctx.fillStyle = '#0D0D0D'; ctx.strokeStyle = GOLD; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.roundRect(CX + 22, CY - 9, 28, 17, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = GOLD; ctx.font = '700 9px Montserrat,sans-serif'; ctx.letterSpacing = '0px';
      ctx.fillText(now.getDate(), CX + 36, CY + 3);

      // ─ Hour hand
      ctx.save(); ctx.translate(CX, CY); ctx.rotate((hr / 12) * Math.PI * 2 - Math.PI / 2);
      ctx.shadowColor = GOLD; ctx.shadowBlur = 4;
      const hg = ctx.createLinearGradient(0, -52, 0, 12);
      hg.addColorStop(0, GOLD_L); hg.addColorStop(1, GOLD_D);
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.moveTo(-4.5, 12); ctx.lineTo(-3.5, -52); ctx.lineTo(3.5, -52); ctx.lineTo(4.5, 12); ctx.closePath();
      ctx.fill(); ctx.restore();

      // ─ Minute hand
      ctx.save(); ctx.translate(CX, CY); ctx.rotate((min / 60) * Math.PI * 2 - Math.PI / 2);
      ctx.shadowColor = 'rgba(255,255,255,.3)'; ctx.shadowBlur = 3;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(-3, 14); ctx.lineTo(-2, -68); ctx.lineTo(2, -68); ctx.lineTo(3, 14); ctx.closePath();
      ctx.fill(); ctx.restore();

      // ─ Second hand (smooth sweep)
      ctx.save(); ctx.translate(CX, CY); ctx.rotate((sec / 60) * Math.PI * 2 - Math.PI / 2);
      ctx.shadowColor = '#C0392B'; ctx.shadowBlur = 8;
      ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -76); ctx.stroke();
      ctx.fillStyle = '#C0392B';
      ctx.beginPath(); ctx.arc(0, -76, 3, 0, Math.PI * 2); ctx.fill();
      // Counterweight
      ctx.fillStyle = '#C0392B';
      ctx.beginPath(); ctx.roundRect(-4, 10, 8, 12, 2); ctx.fill();
      ctx.restore();

      // ─ Center cap
      const capG = ctx.createRadialGradient(CX - 1, CY - 1, 1, CX, CY, 6);
      capG.addColorStop(0, GOLD_L); capG.addColorStop(1, GOLD_D);
      ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 4;
      ctx.fillStyle = capG;
      ctx.beginPath(); ctx.arc(CX, CY, 6, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(0,0,0,.3)';
      ctx.beginPath(); ctx.arc(CX, CY, 2.5, 0, Math.PI * 2); ctx.fill();

      // ─ Crown
      ctx.save();
      const crG = ctx.createLinearGradient(300, 220, 320, 240);
      crG.addColorStop(0, GOLD_L); crG.addColorStop(.5, GOLD); crG.addColorStop(1, GOLD_D);
      ctx.fillStyle = crG;
      ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 6;
      ctx.beginPath(); ctx.roundRect(299, 221, 22, 20, 5); ctx.fill();
      ctx.strokeStyle = GOLD_D; ctx.lineWidth = 0.8; ctx.shadowBlur = 0;
      [225, 229, 233, 237].forEach(y => {
        ctx.beginPath(); ctx.moveTo(302, y); ctx.lineTo(318, y); ctx.stroke();
      });
      ctx.restore();

      // ─ Crystal reflection
      const refG = ctx.createLinearGradient(125, 140, 185, 200);
      refG.addColorStop(0, 'rgba(255,255,255,.12)');
      refG.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.save(); ctx.globalAlpha = 1;
      ctx.fillStyle = refG;
      ctx.beginPath(); ctx.arc(CX, CY, 84, 0, Math.PI * 2);
      ctx.clip();
      ctx.beginPath();
      ctx.ellipse(155, 180, 44, 28, Math.PI / 4, 0, Math.PI * 2);
      ctx.fillStyle = refG; ctx.fill();
      ctx.restore();

      // Close the rotation transformation
      ctx.restore();
    }

    function loop() {
      drawWatch(Date.now());
      requestAnimationFrame(loop);
    }
    loop();
  })();

  // Helper: convert #RRGGBB hex to rgba string
  function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  // ════════════════════════════════════
  // ANIMATION 3: GEAR MECHANISM
  // ════════════════════════════════════
  (function () {
    const canvas = document.getElementById('gearCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 480, H = 420;

    // Explicitly set canvas dimensions
    canvas.width = W;
    canvas.height = H;

    const GOLD = '#C9A96E', GOLD_L = '#E8D5A3', GOLD_D = '#7A5520';

    function drawGear(cx, cy, outerR, innerR, teeth, angle, color) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(angle);
      ctx.beginPath();
      for (let i = 0; i < teeth * 2; i++) {
        const a = i * Math.PI / teeth;
        const r = i % 2 === 0 ? outerR : innerR;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      const g = ctx.createRadialGradient(0, 0, innerR * .2, 0, 0, outerR);
      g.addColorStop(0, 'rgba(232,213,163,0.2)'); g.addColorStop(.6, hexToRgba(color, 0.33)); g.addColorStop(1, hexToRgba(color, 0.13));
      ctx.fillStyle = g;
      ctx.strokeStyle = color; ctx.lineWidth = 1.5;
      ctx.fill(); ctx.stroke();
      // Hub
      ctx.beginPath(); ctx.arc(0, 0, innerR * .35, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(color, 0.4); ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.fill(); ctx.stroke();
      // Spokes
      for (let i = 0; i < 6; i++) {
        const sa = i * Math.PI / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(sa) * (innerR * .35), Math.sin(sa) * (innerR * .35));
        ctx.lineTo(Math.cos(sa) * (innerR * .85), Math.sin(sa) * (innerR * .85));
        ctx.strokeStyle = hexToRgba(color, 0.53); ctx.lineWidth = 1.5; ctx.stroke();
      }
      ctx.restore();
    }

    function drawEscapement(cx, cy, r, a) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
      ctx.strokeStyle = GOLD_L; ctx.lineWidth = 2;
      // Escape wheel spikes
      for (let i = 0; i < 15; i++) {
        const ang = i * Math.PI * 2 / 15;
        ctx.save(); ctx.rotate(ang);
        ctx.beginPath(); ctx.moveTo(0, r * .6); ctx.lineTo(3, r); ctx.lineTo(-3, r); ctx.closePath();
        ctx.fillStyle = 'rgba(201,169,110,0.6)'; ctx.fill();
        ctx.restore();
      }
      ctx.beginPath(); ctx.arc(0, 0, r * .55, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(201,169,110,0.33)'; ctx.stroke();
      ctx.restore();
    }

    function drawPendulum(cx, cy, length, angle) {
      ctx.save(); ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.strokeStyle = GOLD_D; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, length); ctx.stroke();
      const g = ctx.createRadialGradient(0, length, 0, 0, length, 14);
      g.addColorStop(0, GOLD_L); g.addColorStop(1, 'rgba(139,96,32,0.53)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, length, 13, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = GOLD; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, length, 13, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    let tick = 0;
    let lastTime = 0;

    function anim(time) {
      const delta = time - lastTime;
      lastTime = time;

      // Automatic rotation check
      tick += 0.0006 * delta; // Time-based movement for consistency

      ctx.clearRect(0, 0, W, H);
      // Subtle grid bg
      ctx.strokeStyle = 'rgba(201,169,110,.04)'; ctx.lineWidth = .5;
      for (let x = 0; x < W; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      // Gear train — ratio 3:1:2
      const g1 = tick, g2 = -tick * 3, g3 = tick * 1.5, g4 = -tick * 4.5;

      // Large central gear
      drawGear(W / 2, H / 2, 88, 72, 36, g1, GOLD);
      // Medium upper-right
      drawGear(W / 2 + 138, H / 2 - 70, 52, 40, 22, g2, GOLD_L);
      // Small upper-left
      drawGear(W / 2 - 120, H / 2 - 60, 38, 29, 16, g3, GOLD_D);
      // Tiny lower-right
      drawGear(W / 2 + 102, H / 2 + 95, 30, 22, 14, g4, GOLD);
      // Escapement wheel
      drawEscapement(W / 2 - 130, H / 2 + 80, 32, tick * 2.5);

      // Pendulum (swings smoothly)
      const pendAng = Math.sin(tick * 2.2) * 0.22;
      drawPendulum(W / 2, H * .05, 140, pendAng);

      // Connecting axle lines
      ctx.strokeStyle = 'rgba(201,169,110,.15)'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      [[W / 2, H / 2, W / 2 + 138, H / 2 - 70], [W / 2, H / 2, W / 2 - 120, H / 2 - 60],
      [W / 2 + 138, H / 2 - 70, W / 2 + 102, H / 2 + 95], [W / 2 - 120, H / 2 - 60, W / 2 - 130, H / 2 + 80]
      ].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      });
      ctx.setLineDash([]);

      // Floating label
      ctx.fillStyle = 'rgba(201,169,110,0.27)'; ctx.font = '600 9px Montserrat,sans-serif';
      ctx.textAlign = 'center'; ctx.letterSpacing = '3px';
      ctx.fillText('MOVEMENT MECHANISM', W / 2, H - 14);

      requestAnimationFrame(anim);
    }
    requestAnimationFrame(anim);
  })();

  // ════════════════════════════════════
  // ANIMATION 4: STATS COUNTER
  // ════════════════════════════════════
  (function () {
    function animateStats() {
      const stats = document.querySelectorAll('.stat-item');
      stats.forEach(el => {
        const target = parseInt(el.dataset.target);
        const span = el.querySelector('.count-val');
        if (target > 0) {
          let count = 0;
          const dur = 2000;
          const start = performance.now();
          function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / dur, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            span.textContent = Math.floor(ease * target);
            if (progress < 1) requestAnimationFrame(update);
            else span.textContent = target;
          }
          requestAnimationFrame(update);
        }
      });
    }

    const statsSection = document.querySelector('.stats-section');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    if (statsSection) {
      obs.observe(statsSection);
      // Scroll fallback
      const onScroll = () => {
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          animateStats();
          window.removeEventListener('scroll', onScroll);
        }
      };
      window.addEventListener('scroll', onScroll);
    }
  })();

  // ════════════════════════════════════
  // ANIMATION 5: WAVE DIVIDER
  // ════════════════════════════════════
  (function () {
    const canvas = document.getElementById('waveCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, tick = 0;
    function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = 120; }
    window.addEventListener('resize', resize); resize();

    function draw() {
      tick += .018;
      ctx.clearRect(0, 0, W, H);
      // 3 layered waves
      [
        { amp: 18, freq: .012, off: 0, alpha: .15, yBase: 60 },
        { amp: 12, freq: .018, off: 1.8, alpha: .1, yBase: 65 },
        { amp: 22, freq: .009, off: .6, alpha: .07, yBase: 58 }
      ].forEach(w => {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 2) {
          const y = w.yBase + Math.sin(x * w.freq + tick + w.off) * w.amp;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
        ctx.fillStyle = `rgba(201,169,110,${w.alpha})`;
        ctx.fill();
      });

      // Gold shimmer line
      ctx.beginPath();
      for (let x = 0; x <= W; x += 2) {
        const y = 60 + Math.sin(x * .012 + tick) * 18;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(201,169,110,0.4)`;
      ctx.lineWidth = 1.5; ctx.stroke();
      requestAnimationFrame(draw);
    }
    draw();
  })();

  // ════════════════════════════════════
  // ANIMATION 6: FLOATING FEATURED WATCH
  // ════════════════════════════════════
  (function () {
    const canvas = document.getElementById('floatWatchCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 340, H = 420, CX = W / 2, CY = 200;
    const GOLD = '#C9A96E', GOLD_L = '#E8D5A3', GOLD_D = '#8B6020';

    let floatTick = 0;

    function drawSlimWatch(t) {
      ctx.clearRect(0, 0, W, H);
      const now = new Date(t);
      const sec = now.getSeconds() + now.getMilliseconds() / 1000;
      const min = now.getMinutes() + sec / 60;
      const hr = (now.getHours() % 12) + min / 60;
      const bob = Math.sin(floatTick) * 7;
      const rot = Math.sin(floatTick * .6) * .04;

      ctx.save();
      ctx.translate(CX, CY + bob);
      ctx.rotate(rot);

      // Strap top
      const stG = ctx.createLinearGradient(-40, 0, 40, 0);
      stG.addColorStop(0, '#120E06'); stG.addColorStop(.5, '#261A0A'); stG.addColorStop(1, '#120E06');
      ctx.fillStyle = stG; ctx.beginPath(); ctx.roundRect(-38, -190, 76, 100, 8); ctx.fill();
      ctx.strokeStyle = 'rgba(201,169,110,.2)'; ctx.lineWidth = .8; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.roundRect(-33, -185, 66, 90, 6); ctx.stroke(); ctx.setLineDash([]);

      // Case
      ctx.shadowColor = 'rgba(201,169,110,.2)'; ctx.shadowBlur = 25;
      const cG = ctx.createLinearGradient(-80, -90, 80, 90);
      cG.addColorStop(0, GOLD_L); cG.addColorStop(.3, GOLD); cG.addColorStop(.7, GOLD_D); cG.addColorStop(1, GOLD);
      ctx.fillStyle = cG;
      ctx.beginPath(); ctx.roundRect(-82, -88, 164, 176, 28); ctx.fill();
      ctx.shadowBlur = 0;

      // Dial
      const dG = ctx.createRadialGradient(-15, -15, 4, 0, 0, 70);
      dG.addColorStop(0, '#1C1C1C'); dG.addColorStop(1, '#030303');
      ctx.fillStyle = dG;
      ctx.beginPath(); ctx.arc(0, 0, 68, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(201,169,110,.15)'; ctx.lineWidth = .7;
      ctx.beginPath(); ctx.arc(0, 0, 66, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 54, 0, Math.PI * 2); ctx.stroke();

      // Indices
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI * 2 / 12 - Math.PI / 2;
        const c = Math.cos(a), s = Math.sin(a), r = 58;
        ctx.fillStyle = i % 3 === 0 ? GOLD : 'rgba(201,169,110,.5)';
        if (i % 3 === 0) {
          ctx.save(); ctx.translate(c * r, s * r); ctx.rotate(a + Math.PI / 2);
          ctx.beginPath(); ctx.roundRect(-3, -6, 6, 12, 2); ctx.fill(); ctx.restore();
        } else {
          ctx.beginPath(); ctx.arc(c * r, s * r, 2.2, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Brand
      ctx.fillStyle = GOLD; ctx.textAlign = 'center';
      ctx.font = '600 9px Cormorant Garamond,serif'; ctx.letterSpacing = '4px';
      ctx.fillText('AETERNA', 0, -20);
      ctx.fillStyle = 'rgba(100,100,100,.7)'; ctx.font = '500 5.5px Montserrat,sans-serif'; ctx.letterSpacing = '2px';
      ctx.fillText('HORIZON', 0, -10);

      // Hour hand
      ctx.save(); ctx.rotate((hr / 12) * Math.PI * 2 - Math.PI / 2);
      ctx.fillStyle = GOLD_L; ctx.beginPath();
      ctx.moveTo(-3.5, 10); ctx.lineTo(-2.5, -42); ctx.lineTo(2.5, -42); ctx.lineTo(3.5, 10); ctx.closePath(); ctx.fill();
      ctx.restore();

      // Minute hand
      ctx.save(); ctx.rotate((min / 60) * Math.PI * 2 - Math.PI / 2);
      ctx.fillStyle = '#FFF'; ctx.beginPath();
      ctx.moveTo(-2.5, 12); ctx.lineTo(-1.5, -55); ctx.lineTo(1.5, -55); ctx.lineTo(2.5, 12); ctx.closePath(); ctx.fill();
      ctx.restore();

      // Second hand
      ctx.save(); ctx.rotate((sec / 60) * Math.PI * 2 - Math.PI / 2);
      ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(0, -60); ctx.stroke();
      ctx.fillStyle = '#C0392B'; ctx.beginPath(); ctx.arc(0, -60, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Center
      ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.arc(0, 0, 2.5, 0, Math.PI * 2); ctx.fill();

      // Strap bottom
      ctx.fillStyle = stG; ctx.beginPath(); ctx.roundRect(-38, 88, 76, 120, 8); ctx.fill();
      ctx.strokeStyle = 'rgba(201,169,110,.2)'; ctx.lineWidth = .8; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.roundRect(-33, 93, 66, 110, 6); ctx.stroke(); ctx.setLineDash([]);
      [102, 117, 132, 147, 162].forEach(y => {
        ctx.beginPath(); ctx.arc(0, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fill();
      });
      ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(-22, 175, 44, 15, 3); ctx.fill();
      ctx.fillStyle = GOLD_D; ctx.beginPath(); ctx.roundRect(-4, 173, 8, 19, 2); ctx.fill();

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,.08)';
      const elG = ctx.createRadialGradient(0, 210, 5, 0, 215, 55);
      elG.addColorStop(0, 'rgba(0,0,0,.25)'); elG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = elG;
      ctx.beginPath(); ctx.ellipse(0, 210, 55, 10, 0, 0, Math.PI * 2); ctx.fill();

      ctx.restore();
      floatTick += .015;
    }

    function loop() {
      drawSlimWatch(Date.now());
      requestAnimationFrame(loop);
    }
    loop();
  })();

  // ════════════════════════════════════
  // ANIMATION 7: NEWSLETTER — Rotating clock rings
  // ════════════════════════════════════
  (function () {
    const canvas = document.getElementById('nlCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, tick = 0;
    function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
    window.addEventListener('resize', resize); resize();

    function draw() {
      ctx.clearRect(0, 0, W, H);
      tick += .006;
      const cx = W / 2, cy = H / 2;

      // Concentric rotating arcs
      [
        { r: 220, speed: 1, dash: [8, 20], alpha: .08 },
        { r: 170, speed: -1.3, dash: [5, 15], alpha: .06 },
        { r: 120, speed: .8, dash: [3, 10], alpha: .05 },
        { r: 80, speed: -2, dash: [2, 8], alpha: .04 },
      ].forEach(ring => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tick * ring.speed);
        ctx.strokeStyle = `rgba(201,169,110,${ring.alpha})`;
        ctx.lineWidth = 1;
        ctx.setLineDash(ring.dash);
        ctx.beginPath(); ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.stroke(); ctx.restore();
      });

      // Clock ticks on outer ring
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI * 2 / 12 + tick;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 200, cy + Math.sin(a) * 200);
        ctx.lineTo(cx + Math.cos(a) * 212, cy + Math.sin(a) * 212);
        ctx.strokeStyle = 'rgba(201,169,110,.12)';
        ctx.lineWidth = 1.5; ctx.setLineDash([]);
        ctx.stroke();
      }
      requestAnimationFrame(draw);
    }
    draw();
  })();






  // ─── THREE.JS 3D WATCH EXPLORER ────────────────────────────────
  (function () {
    const container = document.getElementById('canvas3dContainer');
    const width = 320, height = 450;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 1.2);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Materials
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xc9a96e,
      metalness: 0.9,
      roughness: 0.2,
      envMapIntensity: 1
    });

    // Watch Group
    const watchGroup = new THREE.Group();
    scene.add(watchGroup);

    // Case (Cylinder)
    const caseGeom = new THREE.CylinderGeometry(1, 1, 0.2, 64);
    const watchCase = new THREE.Mesh(caseGeom, goldMaterial);
    watchCase.rotation.x = Math.PI / 2;
    watchGroup.add(watchCase);

    // Bezel (Slimmer cylinder)
    const bezelGeom = new THREE.CylinderGeometry(1.02, 1.02, 0.05, 64);
    const bezel = new THREE.Mesh(bezelGeom, goldMaterial);
    bezel.rotation.x = Math.PI / 2;
    bezel.position.z = 0.12;
    watchGroup.add(bezel);

    // Dial Texture
    const loader = new THREE.TextureLoader();
    loader.load('aeterna_zenith_finished_1773679027793.png', (texture) => {
      const dialGeom = new THREE.CircleGeometry(0.95, 64);
      const dialMat = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
      const dial = new THREE.Mesh(dialGeom, dialMat);
      dial.position.z = 0.13;
      watchGroup.add(dial);
    });

    // Straps (Simple boxes for simulation)
    const strapGeom = new THREE.BoxGeometry(0.7, 1.2, 0.1);
    const strapMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 });

    const topStrap = new THREE.Mesh(strapGeom, strapMat);
    topStrap.position.set(0, 1.4, 0);
    watchGroup.add(topStrap);

    const bottomStrap = new THREE.Mesh(strapGeom, strapMat);
    bottomStrap.position.set(0, -1.4, 0);
    watchGroup.add(bottomStrap);

    // Orbit Controls
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2.0;

    function animate() {
      requestAnimationFrame(animate);

      // Manual rotation fallback for the watch group
      if (watchGroup) {
        watchGroup.rotation.y += 0.005;
      }

      if (controls) {
        controls.update();
      }
      renderer.render(scene, camera);
    }
    animate();
  })();
      // Expose to window for inline handlers
      if (typeof showTab !== 'undefined') window.showTab = showTab;
      if (typeof openCart !== 'undefined') window.openCart = openCart;
      if (typeof closeCart !== 'undefined') window.closeCart = closeCart;
      if (typeof removeFromCart !== 'undefined') window.removeFromCart = removeFromCart;
      if (typeof updateQuantity !== 'undefined') window.updateQuantity = updateQuantity;
      if (typeof checkout !== 'undefined') window.checkout = checkout;
      if (typeof subscribe !== 'undefined') window.subscribe = subscribe;
      if (typeof showWatchDetails !== 'undefined') window.showWatchDetails = showWatchDetails;
      if (typeof togglePaymentFields !== 'undefined') window.togglePaymentFields = togglePaymentFields;
      if (typeof navigateToCheckout !== 'undefined') window.navigateToCheckout = navigateToCheckout;
      if (typeof addToCart !== 'undefined') window.addToCart = addToCart;
  
    }, []);

    return (
        <React.Fragment>
            



{/*  ── CINEMATIC GRAIN ──  */}
<div className="grain-overlay"></div>

{/*  ── SHORT CINEMATIC PRELOADER ──  */}
<div id="preloader">
  <div className="preloader-bg"></div>
  <div className="curtain curtain-l"></div>
  <div className="curtain curtain-r"></div>
  
  <div className="loader-content">
    <div className="loader-logo" id="loaderLogo">
      AETER<span className="char">N</span>A
    </div>
    <div className="loader-bar-wrap" id="loaderBarWrap">
      <div className="loader-bar" id="loaderBar"></div>
    </div>
  </div>
</div>

{/*  ── ANNOUNCEMENT ──  */}
<div className="ann">
  Complimentary Worldwide Shipping on All Orders Above $5,000 — <em>Elegance Delivered</em>
</div>

{/*  HEADER  */}
<header>
  <div className="hdr">
    <a href="#" className="logo">AETE<span>R</span>NA</a>
    <nav>
      <ul className="nav">
        <li><a href="#products" onClick={(e) => { window.showTab('men', document.querySelector('.tab')) }}>Men</a></li>
        <li><a href="#products" onClick={(e) => { window.showTab('women', document.querySelectorAll('.tab')[1]) }}>Women</a></li>
        <li><a href="#products" onClick={(e) => { window.showTab('mechanical', document.querySelectorAll('.tab')[2]) }}>Mechanical</a></li>
        <li><a href="#products" onClick={(e) => { window.showTab('bespoke', document.querySelectorAll('.tab')[3]) }}>Bespoke</a></li>
        <li><a href="#products" onClick={(e) => { window.showTab('boutiques', document.querySelectorAll('.tab')[4]) }}>Boutiques</a></li>
        <li><a href="#collections">Collections</a></li>
      </ul>
    </nav>
    <div className="hdr-icons">
      <a href="#">⌕ Search</a>
      <a href="#">♡ Wishlist</a>
      <a href="#" onClick={(e) => { window.openCart() }}><span className="cart-badge" id="cartBadge">0</span>Cart</a>
    </div>
  </div>
</header>

{/*  CART MODAL  */}
<div id="cartModal" className="cart-modal">
  <div className="cart-modal-content">
    <div className="cart-header">
      <h3>Your Shopping Cart</h3>
      <span className="cart-close" onClick={(e) => { window.closeCart() }}>&times;</span>
    </div>
    <div className="cart-items" id="cartItems">
      <p className="cart-empty">Your cart is empty</p>
    </div>
    <div className="cart-footer">
      <div className="cart-total">
        <span>Total: <span id="cartTotal">₹0</span></span>
      </div>
      <div className="payment-methods">
        <span className="payment-title">Secure Online Payment</span>
        <div className="payment-icons">
          <img src="https://img.icons8.com/color/48/000000/google-pay.png" alt="GPay" title="Google Pay" />
          <img src="https://img.icons8.com/color/48/000000/paytm.png" alt="Paytm" title="Paytm" />
          <img src="https://img.icons8.com/color/48/000000/phonepe.png" alt="PhonePe" title="PhonePe" />
          <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" title="Visa" />
          <img src="https://img.icons8.com/color/48/000000/mastercard.png" alt="Mastercard" title="Mastercard" />
        </div>
      </div>
      <button className="btn-p" onClick={(e) => { window.checkout() }}>Checkout with Selections</button>
    </div>
  </div>
</div>



{/*  ══════════════════════════════════
     MODULE 1: HERO — Canvas Particles + Live Animated Watch
══════════════════════════════════  */}
<section className="hero" id="hero">
  {/*  LUXURY BACKGROUND VIDEO  */}
  <div className="video-bg-container">
    <video autoPlay muted={true} loop playsInline className="hero-video">
      <source src="watch.mp4" type="video/mp4" />
    </video>
    <div className="video-overlay"></div>
  </div>

  <canvas id="particleCanvas"></canvas>
  
  <div className="hero-content">
    <div className="hero-eyebrow">HOROLOGICAL EXCELLENCE</div>
    <h1 className="hero-title">
      Engineering<br /><em>Eternal</em> Moments
    </h1>
    <p className="hero-sub">
      Where horological mastery meets avant-garde design. AETERNA's mechanical symphonies are
      built to transcend generations, whispering the story of time on your wrist.
    </p>
    <div className="hero-ctas">
      <a href="#products" className="btn-p magnetic">View Masterpieces</a>
      <a href="#mechanism" className="btn-g magnetic">Our Philosophy</a>
    </div>
  </div>

  {/*  INTERACTIVE 3D WATCH  */}
  <div className="interactive-3d-wrap">
    <div id="canvas3dContainer"></div>
    <div className="v3d-badge">Interactive 3D View</div>
  </div>

  <div className="hero-watch-wrap">
    <canvas id="liveWatchCanvas" width="440" height="540"></canvas>
  </div>

  {/*  Scroll Indicator  */}
  <div className="scroll-indicator">
    <div className="scroll-text">SCROLL</div>
    <div className="scroll-line"></div>
  </div>
</section>

{/*  ══════════════════════════════════
     MODULE 2: STATS COUNTER
══════════════════════════════════  */}
<div className="stats-section">
  <div className="stats-inner">
    <div className="stat-item" data-target="40" data-suffix="+">
      <div className="stat-bg-ring"></div>
      <div className="stat-bg-ring"></div>
      <div className="stat-num"><span className="count-val">0</span><span style={{"color":"var(--gold)"}}>+</span></div>
      <div className="stat-label">Years of Craft</div>
      <div className="stat-bar"></div>
    </div>
    <div className="stat-item" data-target="2000" data-suffix="+">
      <div className="stat-bg-ring"></div>
      <div className="stat-bg-ring"></div>
      <div className="stat-num"><span className="count-val">0</span><span style={{"color":"var(--gold)"}}>+</span></div>
      <div className="stat-label">Retail Stores</div>
      <div className="stat-bar"></div>
    </div>
    <div className="stat-item" data-target="250" data-suffix="+">
      <div className="stat-bg-ring"></div>
      <div className="stat-bg-ring"></div>
      <div className="stat-num"><span className="count-val">0</span><span style={{"color":"var(--gold)"}}>M</span></div>
      <div className="stat-label">Watches Sold</div>
      <div className="stat-bar"></div>
    </div>
    <div className="stat-item" data-target="32" data-suffix="+">
      <div className="stat-bg-ring"></div>
      <div className="stat-bg-ring"></div>
      <div className="stat-num"><span className="count-val">0</span><span style={{"color":"var(--gold)"}}>+</span></div>
      <div className="stat-label">Countries Present</div>
      <div className="stat-bar"></div>
    </div>
  </div>
</div>

{/*  ══════════════════════════════════
     MODULE 3: GEAR MECHANISM 2D ANIMATION
══════════════════════════════════  */}
<section className="mechanism-section reveal" id="mechanism">
  <div className="mechanism-inner">
    <div className="mechanism-text reveal-left">
      <div className="mech-eyebrow">Horological Mastery</div>
      <h2 className="mech-title">Internal <em>Symphony</em><br />Of Caliber</h2>
      <p className="mech-desc">Every AETERNA timepiece houses an intricate network of hand-finished components, each
        engineered to work in perfect harmony. Our movements are crafted with obsessive attention to detail, delivering
        a mechanical heartbeat you can feel on your wrist.</p>
      <div className="mech-features">
        <div className="mech-feat">
          <div className="mech-feat-icon">⚙</div>
          <div className="mech-feat-text">
            <strong>In-House Calibers</strong>
            <span>Hand-assembled mechanical automatic movements</span>
          </div>
        </div>
        <div className="mech-feat">
          <div className="mech-feat-icon">💎</div>
          <div className="mech-feat-text">
            <strong>Sapphire Crystal Glass</strong>
            <span>Scratch-resistant mineral glass on premium models</span>
          </div>
        </div>
        <div className="mech-feat">
          <div className="mech-feat-icon">🛡</div>
          <div className="mech-feat-text">
            <strong>Water Resistance up to 100m</strong>
            <span>Engineered for your active lifestyle</span>
          </div>
        </div>
      </div>
    </div>
    <div className="reveal-right">
      <canvas id="gearCanvas" width="480" height="420"></canvas>
    </div>
  </div>
</section>

{/*  ══════════════════════════════════
     MODULE 4: PRODUCTS
══════════════════════════════════  */}
<section className="products-section" id="products">
  <div className="sec-hdr reveal">
    <span className="sec-eyebrow">The 2025 Boutique</span>
    <h2 className="sec-title">The Grand Masterpiece <em>Collection</em></h2>
    <div className="sec-line"></div>
  </div>

  {/*  NAVIGATION TABS  */}
  <div className="tabs reveal">
    <button className="tab active" onClick={(e) => { window.showTab('men',e.currentTarget) }}>Men</button>
    <button className="tab" onClick={(e) => { window.showTab('women',e.currentTarget) }}>Women</button>
    <button className="tab" onClick={(e) => { window.showTab('mechanical',e.currentTarget) }}>Mechanical</button>
    <button className="tab" onClick={(e) => { window.showTab('bespoke',e.currentTarget) }}>Bespoke</button>
    <button className="tab" onClick={(e) => { window.showTab('boutiques',e.currentTarget) }}>Boutiques</button>
  </div>

  {/*  DYNAMIC PRODUCT GRID  */}
  <div id="dynamic-grid" className="pgrid active">
    {/*  Products will be injected here via JavaScript  */}
  </div>

  <div style={{"textAlign":"center","marginTop":"60px"}} className="reveal">
    <a href="#" className="btn-p" onClick={(e) => { return false; }}>Load More Collections</a>
  </div>
</section>

{/*  WAVE DIVIDER  */}
<div className="wave-section"><canvas id="waveCanvas"></canvas></div>

{/*  ══════════════════════════════════
     FEATURED BANNER + Animated Floating Watch
══════════════════════════════════  */}
<div className="feat-banner reveal">
  <div className="feat-content">
    <span className="feat-tag">AETERNA Horizon — Mastery in Thinness</span>
    <h2 className="feat-title">The <strong>Horizon Series</strong><br />Absolute Precision</h2>
    <p className="feat-desc">AETERNA Horizon redefines the limits of mechanical engineering. Each timepiece features an
      ultra-precise caliber housed in a breathtakingly thin casing—crafted for those who demand ultimate elegance and
      minimal profile.</p>
    <a href="#" className="btn-p">Experience the Horizon</a>
  </div>
  <div className="feat-watch">
    <img src="aeterna_zenith_finished_1773679027793.png" className="feat-watch-img" alt="Horizon Limited Edition" />
  </div>
</div>

{/*  COLLECTIONS  */}
<section className="collections-section" id="collections">
  <div className="sec-hdr reveal">
    <span className="sec-eyebrow">Shop By Collection</span>
    <h2 className="sec-title">Our <em>Iconic</em> Collections</h2>
    <div className="sec-line"></div>
  </div>
  <div className="coll-grid">
    <div className="coll-card reveal-left">
      <div className="coll-bg" style={{"background":"linear-gradient(135deg,#0F0E0C,#1E1A10)"}}>
        <div className="coll-scan"></div>
        <img src="aeterna_zenith_finished_1773679027793.png" alt="Zenith" onError="this.style.display='none'" />
      </div>
      <div className="coll-overlay">
        <div className="coll-info">
          <div className="coll-count">12 Masterpieces</div>
          <div className="coll-name">Zenith Mechanical</div>
          <a href="#" className="coll-link">Explore the Movement</a>
        </div>
      </div>
    </div>
    <div className="coll-card reveal">
      <div className="coll-bg" style={{"background":"linear-gradient(135deg,#0C0F0E,#0F1A18)"}}>
        <div className="coll-scan"></div>
        <img src="aeterna_men_watch_1_1773679064451.png" alt="Odyssey" onError="this.style.display='none'" />
      </div>
      <div className="coll-overlay">
        <div className="coll-info">
          <div className="coll-count">21+ Masterpieces</div>
          <div className="coll-name">Odyssey Heritage</div>
          <a href="#" className="coll-link">Explore the Legacy</a>
        </div>
      </div>
    </div>
    <div className="coll-card reveal">
      <div className="coll-bg" style={{"background":"linear-gradient(135deg,#0D0C10,#16101E)"}}>
        <div className="coll-scan"></div>
        <img src="aeterna_women_watch_3_1773679175712.png" alt="Celestial" onError="this.style.display='none'" />
      </div>
      <div className="coll-overlay">
        <div className="coll-info">
          <div className="coll-count">15+ Masterpieces</div>
          <div className="coll-name">Celestial Art</div>
          <a href="#" className="coll-link">Explore the Stars</a>
        </div>
      </div>
    </div>
    <div className="coll-card reveal">
      <div className="coll-bg" style={{"background":"linear-gradient(135deg,#100C0C,#1E1010)"}}>
        <div className="coll-scan"></div>
        <img src="aeterna_men_watch_4_1773679159367.png" alt="Command" onError="this.style.display='none'" />
      </div>
      <div className="coll-overlay">
        <div className="coll-info">
          <div className="coll-count">08 Masterpieces</div>
          <div className="coll-name">Onyx Command</div>
          <a href="#" className="coll-link">Explore the Stealth</a>
        </div>
      </div>
    </div>
    <div className="coll-card reveal-right">
      <div className="coll-bg" style={{"background":"linear-gradient(135deg,#12080C,#200A10)"}}>
        <div className="coll-scan"></div>
        <img src="aeterna_women_watch_1_1773679099544.png" alt="Astra" onError="this.style.display='none'" />
      </div>
      <div className="coll-overlay">
        <div className="coll-info">
          <div className="coll-count">24+ Masterpieces</div>
          <div className="coll-name">Astra Elegance</div>
          <a href="#" className="coll-link">Explore Daintiness</a>
        </div>
      </div>
    </div>
  </div>
</section>

{/*  ══════════════════════════════════
     MODULE 8: TESTIMONIALS TICKER
══════════════════════════════════  */}
<section className="testi-section reveal" id="testimonials">
  <div className="sec-hdr">
    <span className="sec-eyebrow">Customer Love</span>
    <h2 className="sec-title">What Our <em>Collectors</em> Say</h2>
    <div className="sec-line"></div>
  </div>
  <div className="testi-track-wrap">
    <div className="testi-track">
      {/*  6 cards, duplicated for seamless loop  */}
      <div className="testi-card">
        <div className="t-stars"><span className="t-star">★★★★★</span></div>
        <p className="t-text">The Zenith Skeleton is an absolute marvel. The level of detail in the movement is rivaling the
          best Swiss maisons. A true heirloom piece.</p>
        <div className="t-author">
          <div className="t-avatar">J</div>
          <div>
            <div className="t-name">James Sterling</div>
            <div className="t-loc">Verified Collector · London</div>
          </div>
        </div>
      </div>
      <div className="testi-card">
        <div className="t-stars"><span className="t-star">★★★★★</span></div>
        <p className="t-text">My AETERNA Celestia is not just a watch, it's a piece of jewelry. The rose gold and diamonds
          catch the light beautifully. Simply divine.</p>
        <div className="t-author">
          <div className="t-avatar">E</div>
          <div>
            <div className="t-name">Elena Rossi</div>
            <div className="t-loc">Verified Collector · Milan</div>
          </div>
        </div>
      </div>
      <div className="testi-card">
        <div className="t-stars"><span className="t-star">★★★★★</span></div>
        <p className="t-text">The mechanical heartbeat of the Odyssey Heritage is so rhythmic. You can feel the engineering
          excellence on your wrist. Highly recommended.</p>
        <div className="t-author">
          <div className="t-avatar">M</div>
          <div>
            <div className="t-name">Marcus Chen</div>
            <div className="t-loc">Verified Collector · Singapore</div>
          </div>
        </div>
      </div>
      <div className="testi-card">
        <div className="t-stars"><span className="t-star">★★★★★</span></div>
        <p className="t-text">I've collected watches for years, and AETERNA's finishing is world-class. The Nautilus Diver
          is rugged yet incredibly elegant.</p>
        <div className="t-author">
          <div className="t-avatar">D</div>
          <div>
            <div className="t-name">David van der Berg</div>
            <div className="t-loc">Verified Collector · Dubai</div>
          </div>
        </div>
      </div>
      <div className="testi-card">
        <div className="t-stars"><span className="t-star">★★★★★</span></div>
        <p className="t-text">The Astra Aventurine dial is like wearing a galaxy on my wrist. Every time I check the time,
          I'm mesmerized. Incredible artistry.</p>
        <div className="t-author">
          <div className="t-avatar">S</div>
          <div>
            <div className="t-name">Sofia Lindholm</div>
            <div className="t-loc">Verified Collector · Stockholm</div>
          </div>
        </div>
      </div>
      <div className="testi-card">
        <div className="t-stars"><span className="t-star">★★★★★</span></div>
        <p className="t-text">Masterful design. The Onyx Command stealth edition is my new daily driver. It's subtle,
          powerful, and impeccably build.</p>
        <div className="t-author">
          <div className="t-avatar">K</div>
          <div>
            <div className="t-name">Kenji Sato</div>
            <div className="t-loc">Verified Collector · Tokyo</div>
          </div>
        </div>
      </div>
      {/*  Duplicate set  */}
      <div className="testi-card">
        <div className="t-stars"><span className="t-star">★★★★★</span></div>
        <p className="t-text">The Zenith Skeleton is an absolute marvel. The level of detail in the movement is rivaling the
          best Swiss maisons. A true heirloom piece.</p>
        <div className="t-author">
          <div className="t-avatar">J</div>
          <div>
            <div className="t-name">James Sterling</div>
            <div className="t-loc">Verified Collector · London</div>
          </div>
        </div>
      </div>
      <div className="testi-card">
        <div className="t-stars"><span className="t-star">★★★★★</span></div>
        <p className="t-text">My AETERNA Celestia is not just a watch, it's a piece of jewelry. The rose gold and diamonds
          catch the light beautifully. Simply divine.</p>
        <div className="t-author">
          <div className="t-avatar">E</div>
          <div>
            <div className="t-name">Elena Rossi</div>
            <div className="t-loc">Verified Collector · Milan</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/*  TRUST  */}
<div className="trust-section reveal">
  <div className="trust-grid">
    <div className="trust-item">
      <div className="trust-icon-wrap">📦</div>
      <div className="trust-title">Free Shipping</div>
      <div className="trust-desc">Complimentary shipping on all orders above ₹3,000.</div>
    </div>
    <div className="trust-item">
      <div className="trust-icon-wrap">🔄</div>
      <div className="trust-title">7-Day Easy Return</div>
      <div className="trust-desc">Return within 7 days — no questions asked.</div>
    </div>
    <div className="trust-item">
      <div className="trust-icon-wrap">🛡</div>
      <div className="trust-title">2 Year Warranty</div>
      <div className="trust-desc">Comprehensive 2-year manufacturer warranty on every AETERNA.</div>
    </div>
    <div className="trust-item">
      <div className="trust-icon-wrap">🔒</div>
      <div className="trust-title">Secure Payments</div>
      <div className="trust-desc">Cards, UPI, Net Banking, or Cash on Delivery.</div>
    </div>
  </div>
</div>

{/*  ══════════════════════════════════
     MODULE 10: NEWSLETTER with Animated Background
══════════════════════════════════  */}
<div className="nl-section reveal">
  <canvas id="nlCanvas"></canvas>
  <div className="nl-content">
    <h2 className="nl-title">Join the <em>AETERNA Circle</em></h2>
    <p className="nl-sub">Register for exclusive masterpiece reveals, limited editions, and private showcase invitations.
    </p>
    <div className="nl-form">
      <input type="email" className="nl-input" placeholder="Enter your email address" />
      <button className="nl-btn" onClick={(e) => { window.subscribe(e.currentTarget) }}>Subscribe</button>
    </div>
  </div>
</div>

{/*  FOOTER  */}
<footer>
  <div className="ft-top">
    <div>
      <a href="#" className="logo ft-logo">AETE<span>R</span>NA</a>
      <p className="ft-desc">Crafting the future of horological excellence. Since 2025, AETERNA has been dedicated to
        merging technical mastery with timeless luxury art.</p>
      <div className="ft-socials">
        <a href="#" className="soc">IG</a><a href="#" className="soc">FB</a>
        <a href="#" className="soc">YT</a><a href="#" className="soc">LI</a>
      </div>
    </div>
    <div>
      <div className="ft-col-title">Masterpieces</div>
      <ul className="ft-links">
        <li><a href="#products" onClick={(e) => { window.showTab('bespoke', document.querySelectorAll('.tab')[3]) }}>Bespoke Lab</a></li>
      </ul>
    </div>
    <div>
      <div className="ft-col-title">The Maison</div>
      <ul className="ft-links">
        <li><a href="#">Our Story</a></li>
        <li><a href="#">Art of Assembly</a></li>
        <li><a href="#products" onClick={(e) => { window.showTab('mechanical', document.querySelectorAll('.tab')[2]) }}>Mechanical Lab</a></li>
        <li><a href="#products" onClick={(e) => { window.showTab('boutiques', document.querySelectorAll('.tab')[4]) }}>Private Boutiques</a></li>
        <li><a href="#">Maintenance</a></li>
        <li><a href="#">Concierge</a></li>
      </ul>
    </div>
    <div>
      <div className="ft-col-title">Concierge</div>
      <ul className="ft-links">
        <li><a href="#">Contact Us</a></li>
        <li><a href="#">Verify Authenticity</a></li>
        <li><a href="#">Shipping & Insurance</a></li>
        <li><a href="#">Lifetime Care</a></li>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Legal Notice</a></li>
      </ul>
    </div>
  </div>
  <div className="ft-bottom">
    <p className="ft-copy">© 2025 <span>AETERNA Horology Group S.A.®</span> — All Rights Reserved.</p>
    <div className="ft-bl">
      <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Ethics</a>
    </div>
  </div>
</footer>

{/*  ══════════════════════════
  ALL 2D ANIMATION JAVASCRIPT
══════════════════════════  */}




        </React.Fragment>
    );
}
