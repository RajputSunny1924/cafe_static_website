import React, { useState, useEffect } from 'react';

// ============================================================================
// DATA: FEATURED SPECIALTIES (STRICTLY 6 ITEMS AS SPECIFIED)
// ============================================================================
const FEATURED_ITEMS = [
  {
    id: 'f1',
    name: 'Cold Coffee',
    category: 'Coffee & Drinks',
    price: '₹120',
    desc: 'Velvety chilled espresso blended with fresh dairy richness, vanilla, and chocolate drizzle.',
    image: '/images/cold-coffee.jpg',
    isVeg: true,
    badge: 'Bestseller'
  },
  {
    id: 'f2',
    name: 'Margherita Pizza',
    category: 'Food',
    price: '₹210',
    desc: 'Hand-stretched crispy crust with herb tomato sauce, fresh mozzarella cheese & aromatic basil.',
    image: '/images/margherita-pizza.jpg',
    isVeg: true,
    badge: 'Chef Special'
  },
  {
    id: 'f3',
    name: 'Classic Burger',
    category: 'Food',
    price: '₹160',
    desc: 'Grilled patty layered with melted cheddar, crisp lettuce, caramelized onions, and house secret sauce.',
    image: '/images/classic-burger.jpg',
    isVeg: false,
    badge: 'Popular'
  },
  {
    id: 'f4',
    name: 'Peri Peri Fries',
    category: 'Snacks',
    price: '₹130',
    desc: 'Golden crisp french fries dusted generously in fiery African peri-peri spices. Served with creamy dip.',
    image: '/images/peri-peri-fries.jpg',
    isVeg: true,
    badge: 'Must Try'
  },
  {
    id: 'f5',
    name: 'Creamy Pasta',
    category: 'Food',
    price: '₹220',
    desc: 'Al dente penne pasta tossed in rich garlic parmesan cheese cream sauce with herbs and black olives.',
    image: '/images/creamy-pasta.jpg',
    isVeg: true,
    badge: 'Rich & Cheesy'
  },
  {
    id: 'f6',
    name: 'Blue Lagoon Mocktail',
    category: 'Coffee & Drinks',
    price: '₹140',
    desc: 'Chilled blue curacao citrus cordial topped with lemon fizz, sparkling soda, and fragrant fresh mint.',
    image: '/images/blue-lagoon.jpg',
    isVeg: true,
    badge: 'Refresher'
  }
];

// ============================================================================
// DATA: MENU SECTION (FILTERABLE BY: Coffee & Drinks, Food, Snacks)
// ============================================================================
const MENU_ITEMS = [
  // Coffee & Drinks
  {
    id: 'm1',
    name: 'Classic Cold Coffee',
    category: 'Coffee & Drinks',
    price: '₹120',
    desc: 'Thick blended iced espresso with vanilla essence & chocolate swirl.',
    image: '/images/cold-coffee.jpg',
    isVeg: true
  },
  {
    id: 'm2',
    name: 'Artisan Hot Cappuccino',
    category: 'Coffee & Drinks',
    price: '₹110',
    desc: 'Rich dark roast espresso with silky microfoam latte art.',
    image: '/images/latte-art.jpg',
    isVeg: true
  },
  {
    id: 'm3',
    name: 'Blue Lagoon Cooler',
    category: 'Coffee & Drinks',
    price: '₹140',
    desc: 'Vibrant blue curacao, lime spritz, and fresh mint over ice.',
    image: '/images/blue-lagoon.jpg',
    isVeg: true
  },
  // Food
  {
    id: 'm4',
    name: 'Artisanal Margherita Pizza',
    category: 'Food',
    price: '₹210',
    desc: 'Crisp stone-baked dough, tomato sugo, mozzarella & basil.',
    image: '/images/margherita-pizza.jpg',
    isVeg: true
  },
  {
    id: 'm5',
    name: 'Classic Gourmet Burger',
    category: 'Food',
    price: '₹160',
    desc: 'Seared patty, sharp cheddar, gherkins & brioche bun.',
    image: '/images/classic-burger.jpg',
    isVeg: false
  },
  {
    id: 'm6',
    name: 'Creamy Alfredo Pasta',
    category: 'Food',
    price: '₹220',
    desc: 'Penne in white garlic parmesan reduction with fresh herbs.',
    image: '/images/creamy-pasta.jpg',
    isVeg: true
  },
  // Snacks
  {
    id: 'm7',
    name: 'Peri Peri Spiced Fries',
    category: 'Snacks',
    price: '₹130',
    desc: 'Crisp hand-cut potato fries tossed in tangy peri-peri spice.',
    image: '/images/peri-peri-fries.jpg',
    isVeg: true
  },
  {
    id: 'm8',
    name: 'Cheesy Garlic Fries',
    category: 'Snacks',
    price: '₹150',
    desc: 'Golden hot fries smothered in warm cheese sauce & roasted garlic.',
    image: '/images/peri-peri-fries.jpg',
    isVeg: true
  }
];

// ============================================================================
// DATA: GALLERY ITEMS (STRICTLY 6 IMAGES)
// ============================================================================
const GALLERY_ITEMS = [
  {
    id: 1,
    src: '/images/cold-coffee.jpg',
    title: 'Signature Chilled Coffee',
    category: 'Coffee'
  },
  {
    id: 2,
    src: '/images/margherita-pizza.jpg',
    title: 'Stone-Baked Margherita',
    category: 'Pizza'
  },
  {
    id: 3,
    src: '/images/classic-burger.jpg',
    title: 'Gourmet Cheese Burger',
    category: 'Burgers'
  },
  {
    id: 4,
    src: '/images/creamy-pasta.jpg',
    title: 'Creamy White Sauce Pasta',
    category: 'Food'
  },
  {
    id: 5,
    src: '/images/blue-lagoon.jpg',
    title: 'Blue Lagoon Mocktail',
    category: 'Mocktails'
  },
  {
    id: 6,
    src: '/images/friends-cafe.jpg',
    title: 'Warm Cafe Conversations',
    category: 'Atmosphere'
  }
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function App() {
  // Navigation State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Menu Category Filter State
  const [activeCategory, setActiveCategory] = useState('All');

  // Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  // Lock body scroll when mobile menu or lightbox is open
  useEffect(() => {
    if (mobileMenuOpen || lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen, lightboxIndex]);

  // Filtered menu items
  const filteredMenuItems = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="cafe-app">
      {/* ----------------------------------------------------------------------
          1. TOP ANNOUNCEMENT BAR
          ---------------------------------------------------------------------- */}
      <div className="top-banner">
        <div className="container top-banner-container">
          <div className="top-banner-left">
            <span className="pulse-indicator"></span>
            <span>Open Daily: <strong>11:00 AM – 2:00 AM</strong> (Midnight Cafe)</span>
          </div>
          <div className="top-banner-right">
            <span className="location-pill">Opposite Achole Talav, Nalasopara East</span>
            <span className="top-sep">·</span>
            <a href="tel:+917977275542" className="top-phone-link">
              +91 79772 75542
            </a>
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------------------------
          2. NAVBAR
          ---------------------------------------------------------------------- */}
      <header className={`site-header ${scrolled ? 'header-scrolled' : ''}`}>
        <div className="container header-container">
          <a href="#hero" className="brand-logo" aria-label="Sukoon Cafe Home">
            <div className="brand-symbol">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                <line x1="6" y1="1" x2="6" y2="4"></line>
                <line x1="10" y1="1" x2="10" y2="4"></line>
                <line x1="14" y1="1" x2="14" y2="4"></line>
              </svg>
            </div>
            <div className="brand-names">
              <span className="brand-title">SUKOON</span>
              <span className="brand-tag">CAFE &amp; GOOD MOMENTS</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-links">
              <li><a href="#hero" className="nav-item">Home</a></li>
              <li><a href="#about" className="nav-item">About</a></li>
              <li><a href="#featured" className="nav-item">Featured</a></li>
              <li><a href="#menu" className="nav-item">Menu</a></li>
              <li><a href="#experience" className="nav-item">Experience</a></li>
              <li><a href="#gallery" className="nav-item">Gallery</a></li>
              <li><a href="#visit" className="nav-item">Visit Us</a></li>
            </ul>
          </nav>

          {/* Header Action Button */}
          <div className="header-action-group">
            <a href="#menu" className="btn btn-outline btn-sm">Explore Menu</a>
            <a
              href="https://wa.me/917977275542?text=Hello%20Sukoon%20Cafe%2C%20I%20would%20like%20to%20know%20more%20about%20your%20menu"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm btn-whatsapp-top"
              aria-label="Chat with Sukoon Cafe on WhatsApp"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z" />
              </svg>
              <span>WhatsApp</span>
            </a>

            {/* Hamburger Button */}
            <button
              className={`hamburger-btn ${mobileMenuOpen ? 'open' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="line"></span>
              <span className="line"></span>
              <span className="line"></span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`mobile-drawer ${mobileMenuOpen ? 'drawer-open' : ''}`}>
          <ul className="mobile-links">
            <li><a href="#hero" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setMobileMenuOpen(false)}>About Us</a></li>
            <li><a href="#featured" onClick={() => setMobileMenuOpen(false)}>Featured Specials</a></li>
            <li><a href="#menu" onClick={() => setMobileMenuOpen(false)}>Our Menu</a></li>
            <li><a href="#experience" onClick={() => setMobileMenuOpen(false)}>The Experience</a></li>
            <li><a href="#gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</a></li>
            <li><a href="#visit" onClick={() => setMobileMenuOpen(false)}>Visit Us</a></li>
          </ul>
          <div className="mobile-drawer-cta">
            <a href="tel:+917977275542" className="btn btn-outline btn-block">
              Call +91 79772 75542
            </a>
            <a
              href="https://wa.me/917977275542"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-block"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* ----------------------------------------------------------------------
          3. HERO SECTION
          ---------------------------------------------------------------------- */}
      <section className="hero-section" id="hero">
        <div className="container hero-container">
          <div className="hero-text-col">
            <div className="hero-badge">
              <span className="badge-sparkle">✦</span>
              <span>Your neighbourhood coffee &amp; food spot.</span>
            </div>

            <h1 className="hero-heading">
              Find Your Little Moment of <span className="highlight-serif">Sukoon.</span>
            </h1>

            <p className="hero-subheading">
              Good coffee, delicious bites and moments worth slowing down for.
            </p>

            <div className="hero-actions">
              <a href="#menu" className="btn btn-primary btn-lg">
                <span>Explore Menu</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a href="#visit" className="btn btn-secondary btn-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>Visit Our Cafe</span>
              </a>
            </div>

            <div className="hero-perks">
              <div className="perk-item">
                <span className="perk-icon">☕</span>
                <div className="perk-details">
                  <strong>Freshly Brewed</strong>
                  <small>Cold Coffee &amp; Artisan Blends</small>
                </div>
              </div>
              <div className="perk-item">
                <span className="perk-icon">🌙</span>
                <div className="perk-details">
                  <strong>Open Till 2 AM</strong>
                  <small>Late-Night Conversations</small>
                </div>
              </div>
              <div className="perk-item">
                <span className="perk-icon">🌊</span>
                <div className="perk-details">
                  <strong>Achole Talav Breeze</strong>
                  <small>Opposite Gate No. 2</small>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-image-col">
            <div className="hero-image-frame">
              <img
                src="/images/hero-cafe.jpg"
                alt="Artisan cup of coffee in warm bright cafe"
                className="hero-main-img"
              />
              <div className="hero-floating-card">
                <div className="floating-card-icon">✨</div>
                <div className="floating-card-text">
                  <strong>Open Daily: 11 AM – 2 AM</strong>
                  <span>Nalasopara East, Vasai-Virar</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------------
          4. ABOUT SECTION
          ---------------------------------------------------------------------- */}
      <section className="section about-section" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-media-col">
              <div className="about-img-wrapper">
                <img
                  src="/images/about-cafe.jpg"
                  alt="Warm aesthetic wooden interior of Sukoon Cafe"
                  className="about-img"
                  loading="lazy"
                />
                <div className="about-quote-box">
                  <span className="quote-mark">“</span>
                  <p>Every moment deserves a little sukoon.</p>
                </div>
              </div>
            </div>

            <div className="about-text-col">
              <div className="section-eyebrow">
                <span className="eyebrow-line"></span>
                <span>Our Philosophy</span>
              </div>

              <h2 className="section-title">
                A Little Taste of Sukoon.
              </h2>

              <p className="about-lead">
                Some moments are better with good food and great coffee. Whether you're catching up with friends, enjoying a little break or simply craving something delicious, Sukoon Cafe is the perfect place to slow down and enjoy the moment.
              </p>

              <div className="about-points">
                <div className="about-point">
                  <div className="point-number">01</div>
                  <div className="point-body">
                    <h3>Handcrafted Cold Coffee &amp; Coolers</h3>
                    <p>Thick velvety blends, frothy iced lattes, and tropical refreshers made to recharge your day.</p>
                  </div>
                </div>

                <div className="about-point">
                  <div className="point-number">02</div>
                  <div className="point-body">
                    <h3>Savoury Fresh Cravings</h3>
                    <p>Oven-hot stone pizzas, juicy loaded burgers, creamy pastas, and crispy peri-peri seasoned fries.</p>
                  </div>
                </div>

                <div className="about-point">
                  <div className="point-number">03</div>
                  <div className="point-body">
                    <h3>A Peaceful Neighbourhood Space</h3>
                    <p>Sitting right across Achole Talav with open late-night hours up to 2:00 AM for unforgettable memories.</p>
                  </div>
                </div>
              </div>

              <div className="sukoon-definition">
                <div className="def-term">
                  <strong>Sukoon</strong> <span className="def-phonetic">/suːˈkuːn/</span> <span className="def-script">सुकून</span>
                </div>
                <div className="def-meaning">
                  <em>noun</em> · A tranquil feeling of peace, calmness, and quiet contentment in the heart.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------------
          5. FEATURED MENU (6 CARDS STRICTLY)
          ---------------------------------------------------------------------- */}
      <section className="section featured-section" id="featured">
        <div className="container">
          <div className="section-header text-center">
            <div className="section-eyebrow center">
              <span className="eyebrow-line"></span>
              <span>Chef's Selection</span>
              <span className="eyebrow-line"></span>
            </div>
            <h2 className="section-title">Featured Specialties</h2>
            <p className="section-subtitle">
              Our 6 most beloved dishes and drinks — prepared fresh with passion and quality ingredients.
            </p>
            <div className="demo-notice-tag">
              <span>✦ Demonstration menu concept &amp; indicative pricing</span>
            </div>
          </div>

          <div className="featured-grid">
            {FEATURED_ITEMS.map((item) => (
              <article key={item.id} className="featured-card">
                <div className="featured-card-media">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="card-category-pill">{item.category}</span>
                  <span className={`diet-indicator ${item.isVeg ? 'veg' : 'non-veg'}`} title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}></span>
                </div>
                <div className="featured-card-content">
                  <div className="card-title-row">
                    <h3 className="card-title">{item.name}</h3>
                    <span className="card-price">
                      {item.price} <small className="demo-lbl">demo</small>
                    </span>
                  </div>
                  <p className="card-description">{item.desc}</p>
                  <div className="card-footer-row">
                    <span className="badge-specialty">{item.badge}</span>
                    <a href="#menu" className="card-order-btn">View in Menu &rarr;</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------------
          6. MENU SECTION (FILTERABLE BY CATEGORY)
          ---------------------------------------------------------------------- */}
      <section className="section menu-section" id="menu">
        <div className="container">
          <div className="section-header text-center">
            <div className="section-eyebrow center">
              <span className="eyebrow-line"></span>
              <span>Taste the Goodness</span>
              <span className="eyebrow-line"></span>
            </div>
            <h2 className="section-title">Our Cafe Menu</h2>
            <p className="section-subtitle">
              Select a category below to explore our delicious beverages, comforting meals, and savory snacks.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="menu-tabs-wrapper">
            {['All', 'Coffee & Drinks', 'Food', 'Snacks'].map((cat) => (
              <button
                key={cat}
                className={`category-tab-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="menu-items-grid">
            {filteredMenuItems.map((item) => (
              <div key={item.id} className="menu-item-row">
                <div className="menu-item-thumbnail">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
                <div className="menu-item-info">
                  <div className="menu-item-heading">
                    <div className="menu-item-title-wrap">
                      <span className={`diet-indicator-small ${item.isVeg ? 'veg' : 'non-veg'}`}></span>
                      <h4 className="menu-item-title">{item.name}</h4>
                    </div>
                    <span className="menu-item-price-tag">
                      {item.price} <small className="demo-lbl">demo</small>
                    </span>
                  </div>
                  <span className="menu-item-cat-label">{item.category}</span>
                  <p className="menu-item-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="menu-footer-note text-center">
            <p>
              <em>* Note: Menu items and prices shown above are representative demonstration items for the cafe website concept.</em>
            </p>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------------
          7. EXPERIENCE SECTION
          ---------------------------------------------------------------------- */}
      <section className="section experience-section" id="experience">
        <div className="container">
          <div className="section-header text-center">
            <div className="section-eyebrow center">
              <span className="eyebrow-line"></span>
              <span>The Sukoon Vibe</span>
              <span className="eyebrow-line"></span>
            </div>
            <h2 className="section-title">Good Food. Better Moments.</h2>
            <p className="section-subtitle">
              Life moves fast. We created a space where you can pause, laugh, and relish the simple things.
            </p>
          </div>

          <div className="experience-cards-grid">
            <div className="experience-card">
              <div className="exp-image-wrap">
                <img src="/images/latte-art.jpg" alt="Hot artisan latte art" loading="lazy" />
              </div>
              <div className="exp-card-body">
                <span className="exp-step">01</span>
                <h3>Coffee &amp; Conversations</h3>
                <p>Silky cappuccinos and thick cold coffees brewed to spark heartfelt chats with the people who matter most.</p>
              </div>
            </div>

            <div className="experience-card">
              <div className="exp-image-wrap">
                <img src="/images/margherita-pizza.jpg" alt="Artisan stone-baked pizza" loading="lazy" />
              </div>
              <div className="exp-card-body">
                <span className="exp-step">02</span>
                <h3>Delicious Comfort Food</h3>
                <p>Cheesy stone-baked pizzas, crunchy burgers, and steaming pasta bowls crafted to satisfy every craving.</p>
              </div>
            </div>

            <div className="experience-card">
              <div className="exp-image-wrap">
                <img src="/images/cafe-ambience.jpg" alt="Cozy sunlit cafe seating" loading="lazy" />
              </div>
              <div className="exp-card-body">
                <span className="exp-step">03</span>
                <h3>Relaxed Cafe Moments</h3>
                <p>A quiet escape by Achole Talav where you can unwind, read, listen to soothing tunes, or relax late into the night.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------------
          8. GALLERY SECTION & LIGHTBOX
          ---------------------------------------------------------------------- */}
      <section className="section gallery-section" id="gallery">
        <div className="container">
          <div className="section-header text-center">
            <div className="section-eyebrow center">
              <span className="eyebrow-line"></span>
              <span>Captured Moments</span>
              <span className="eyebrow-line"></span>
            </div>
            <h2 className="section-title">A Glimpse of Sukoon</h2>
            <p className="section-subtitle">
              Click any photograph to view in high resolution.
            </p>
          </div>

          <div className="gallery-masonry-grid">
            {GALLERY_ITEMS.map((item, index) => (
              <div
                key={item.id}
                className="gallery-card"
                onClick={() => setLightboxIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(index);
                  }
                }}
                aria-label={`View photo: ${item.title}`}
              >
                <img src={item.src} alt={item.title} loading="lazy" />
                <div className="gallery-card-hover">
                  <span className="gallery-badge">{item.category}</span>
                  <h4 className="gallery-hover-title">{item.title}</h4>
                  <span className="gallery-zoom-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      <line x1="11" y1="8" x2="11" y2="14"></line>
                      <line x1="8" y1="11" x2="14" y2="11"></line>
                    </svg>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible React Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="lightbox-overlay" role="dialog" aria-modal="true">
          <div className="lightbox-backdrop" onClick={() => setLightboxIndex(null)}></div>
          <div className="lightbox-modal-content">
            <button
              className="lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image lightbox"
            >
              &times;
            </button>

            <div className="lightbox-image-box">
              <img
                src={GALLERY_ITEMS[lightboxIndex].src}
                alt={GALLERY_ITEMS[lightboxIndex].title}
              />
            </div>

            <div className="lightbox-caption-bar">
              <div>
                <span className="lightbox-cat">{GALLERY_ITEMS[lightboxIndex].category}</span>
                <h4 className="lightbox-title">{GALLERY_ITEMS[lightboxIndex].title}</h4>
              </div>
              <span className="lightbox-index-pill">
                {lightboxIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>

            <button
              className="lightbox-nav-arrow prev"
              onClick={() => setLightboxIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)}
              aria-label="Previous image"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <button
              className="lightbox-nav-arrow next"
              onClick={() => setLightboxIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)}
              aria-label="Next image"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------------------------
          9. LOCATION SECTION
          ---------------------------------------------------------------------- */}
      <section className="section location-section" id="visit">
        <div className="container">
          <div className="section-header text-center">
            <div className="section-eyebrow center">
              <span className="eyebrow-line"></span>
              <span>Find Our Door</span>
              <span className="eyebrow-line"></span>
            </div>
            <h2 className="section-title">Come Find Us.</h2>
            <p className="section-subtitle">
              Located right opposite the serene waters of Achole Talav Gate No. 2 on Achole Road.
            </p>
          </div>

          <div className="location-split-grid">
            {/* Address Details Card */}
            <div className="location-info-card">
              <div className="loc-badge">
                <span>📍 Nalasopara East</span>
              </div>
              <h3 className="loc-card-title">Sukoon Cafe</h3>
              <p className="loc-landmark-tag">Opposite Achole Talav, Gate No. 2</p>

              <div className="loc-details-group">
                <div className="detail-entry">
                  <span className="entry-label">Address</span>
                  <address className="entry-val not-italic">
                    Shop No. 2, Laxmi Dhule Complex,<br />
                    Achole Road, Opposite Achole Talav,<br />
                    Gate No. 2, Nalasopara East,<br />
                    Vasai-Virar, Maharashtra 401209, India.
                  </address>
                </div>

                <div className="detail-entry">
                  <span className="entry-label">Opening Hours</span>
                  <p className="entry-val">
                    <strong>11:00 AM – 2:00 AM</strong> Daily
                  </p>
                  <small className="entry-sub">Serving late night food &amp; coffee every day</small>
                </div>

                <div className="detail-entry">
                  <span className="entry-label">Phone Direct</span>
                  <a href="tel:+917977275542" className="entry-phone-link">
                    +91 79772 75542
                  </a>
                </div>
              </div>

              <div className="loc-card-buttons">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sukoon+Cafe+Achole+Talav+Nalasopara+East"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-block"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                  </svg>
                  <span>Get Directions</span>
                </a>
                <a
                  href="https://wa.me/917977275542?text=Hello%20Sukoon%20Cafe%2C%20I%20am%20heading%20your%20way!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-block"
                >
                  Notify via WhatsApp
                </a>
              </div>
            </div>

            {/* Embedded Google Maps */}
            <div className="location-map-wrapper">
              <iframe
                title="Sukoon Cafe Google Maps Location"
                src="https://maps.google.com/maps?q=Shop+No.+2,+Laxmi+Dhule+Complex,+Achole+Road,+Opposite+Achole+Talav,+Gate+No.+2,+Nalasopara+East,+Vasai-Virar,+Maharashtra+401209&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="map-bottom-note">
                <span>📍 Laxmi Dhule Complex, Opp. Achole Talav Gate 2</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sukoon+Cafe+Achole+Talav+Nalasopara+East"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-link-btn"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------------
          10. CONTACT SECTION
          ---------------------------------------------------------------------- */}
      <section className="section contact-section" id="contact">
        <div className="container">
          <div className="contact-box-card">
            <div className="contact-box-content">
              <div className="section-eyebrow">
                <span className="eyebrow-line"></span>
                <span>Get in Touch</span>
              </div>
              <h2 className="contact-heading">Let's Connect &amp; Catch Up.</h2>
              <p className="contact-intro">
                Whether you want to place a quick takeaway order, plan a meet with friends, or ask about our specials, we are just a tap away.
              </p>

              <div className="contact-features-grid">
                <div className="contact-feature-card">
                  <div className="feature-icon-box">📞</div>
                  <div className="feature-card-text">
                    <span className="feat-lbl">Phone Number</span>
                    <a href="tel:+917977275542" className="feat-val">+91 79772 75542</a>
                    <small>Tap to place an instant call</small>
                  </div>
                </div>

                <div className="contact-feature-card">
                  <div className="feature-icon-box whatsapp-box">💬</div>
                  <div className="feature-card-text">
                    <span className="feat-lbl">WhatsApp Support</span>
                    <a
                      href="https://wa.me/917977275542?text=Hello%20Sukoon%20Cafe%2C%20I%20have%20an%20inquiry%20regarding%20your%20menu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="feat-val"
                    >
                      Chat on WhatsApp
                    </a>
                    <small>Fast replies for questions &amp; orders</small>
                  </div>
                </div>

                <div className="contact-feature-card">
                  <div className="feature-icon-box">⏰</div>
                  <div className="feature-card-text">
                    <span className="feat-lbl">Opening Hours</span>
                    <span className="feat-val">11 AM – 2 AM</span>
                    <small>Open late 7 days a week</small>
                  </div>
                </div>
              </div>

              <div className="contact-cta-buttons">
                <a href="tel:+917977275542" className="btn btn-primary btn-lg">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/917977275542?text=Hello%20Sukoon%20Cafe%2C%20I%20would%20like%20to%20visit%20today!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sukoon+Cafe+Achole+Talav+Nalasopara+East"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-lg"
                >
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------------
          11. FOOTER
          ---------------------------------------------------------------------- */}
      <footer className="site-footer">
        <div className="container footer-container">
          <div className="footer-top-grid">
            <div className="footer-col-main">
              <a href="#hero" className="brand-logo footer-brand">
                <div className="brand-symbol">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                    <line x1="6" y1="1" x2="6" y2="4"></line>
                    <line x1="10" y1="1" x2="10" y2="4"></line>
                    <line x1="14" y1="1" x2="14" y2="4"></line>
                  </svg>
                </div>
                <div className="brand-names">
                  <span className="brand-title">SUKOON</span>
                  <span className="brand-tag">CAFE &amp; GOOD MOMENTS</span>
                </div>
              </a>
              <p className="footer-motto">
                Good coffee, delicious bites and moments worth slowing down for. Your local boutique cafe opposite Achole Talav.
              </p>
              <div className="footer-location-line">
                <span>📍 Laxmi Dhule Complex, Opp. Achole Talav, Nalasopara East</span>
              </div>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Navigation</h4>
              <ul className="footer-nav-list">
                <li><a href="#hero">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#featured">Featured</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#visit">Visit Us</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Opening Hours</h4>
              <p className="footer-time-val">11:00 AM – 2:00 AM</p>
              <p className="footer-time-lbl">Open Monday to Sunday</p>
              <h4 className="footer-heading" style={{ marginTop: '20px' }}>Phone</h4>
              <a href="tel:+917977275542" className="footer-phone-val">+91 79772 75542</a>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Location</h4>
              <address className="footer-address not-italic">
                Shop No. 2, Laxmi Dhule Complex,<br />
                Achole Road, Opposite Achole Talav,<br />
                Gate No. 2, Nalasopara East,<br />
                Vasai-Virar, Maharashtra 401209.
              </address>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Sukoon+Cafe+Achole+Talav+Nalasopara+East"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm footer-dir-btn"
              >
                Open Google Maps
              </a>
            </div>
          </div>

          <div className="footer-disclaimer-strip">
            <p>
              <strong>Demo Website Concept:</strong> Designed exclusively as a concept presentation for Sukoon Cafe. Menu items, prices, and imagery are illustrative demonstration content.
            </p>
          </div>

          <div className="footer-bottom-bar">
            <p>&copy; {new Date().getFullYear()} Sukoon Cafe. All rights reserved.</p>
            <a href="#hero" className="back-top-link">
              Back to Top &uarr;
            </a>
          </div>
        </div>
      </footer>

      {/* ----------------------------------------------------------------------
          12. FLOATING MOBILE QUICK-ACTION BAR
          ---------------------------------------------------------------------- */}
      <div className="floating-mobile-bar" aria-label="Mobile quick actions">
        <a href="tel:+917977275542" className="mobile-action-btn" aria-label="Call Sukoon Cafe">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
          <span>Call</span>
        </a>

        <a
          href="https://wa.me/917977275542?text=Hello%20Sukoon%20Cafe%2C%20I%20would%20like%20to%20know%20more%20about%20your%20menu"
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-action-btn whatsapp-action"
          aria-label="WhatsApp Sukoon Cafe"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z" />
          </svg>
          <span>WhatsApp</span>
        </a>

        <a href="#menu" className="mobile-action-btn" aria-label="Explore Menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <span>Menu</span>
        </a>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Sukoon+Cafe+Achole+Talav+Nalasopara+East"
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-action-btn"
          aria-label="Google Maps Directions"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
          </svg>
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
