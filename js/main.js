document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const scrollTopBtn = document.getElementById('scrollTop');
  const themeToggle = document.getElementById('themeToggle');

  const initLoader = () => {
    setTimeout(() => {
      loader?.classList.add('hide');
    }, 1000);
  };

  const initMobileMenu = () => {
    hamburger?.addEventListener('click', () => {
      navLinks?.classList.toggle('open');
    });
  };

  const initScrollTop = () => {
    window.addEventListener('scroll', () => {
      scrollTopBtn?.classList.toggle('show', window.scrollY > 400);
    });

    scrollTopBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const initThemeToggle = () => {
    const savedTheme = localStorage.getItem('shop-theme');
    if (savedTheme === 'dark') {
      document.body.classList.add('dark');
      themeToggle?.querySelector('i')?.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle?.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      localStorage.setItem('shop-theme', isDark ? 'dark' : 'light');
      const icon = themeToggle.querySelector('i');
      icon.classList.toggle('fa-moon', !isDark);
      icon.classList.toggle('fa-sun', isDark);
    });
  };

  const initRevealOnScroll = () => {
    const items = document.querySelectorAll('.card, .service-card, .testimonial-card, .reason-grid > div, .about-grid > div');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('reveal', 'show');
      });
    }, { threshold: 0.15 });

    items.forEach((item) => observer.observe(item));
  };

  const renderFeaturedProducts = () => {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    container.innerHTML = featuredProducts.map((product) => `
      <article class="card product-card" data-aos="fade-up">
        <img src="${product.image}" alt="${product.name}" />
        <div class="product-content">
          <span class="badge ${product.badge.toLowerCase()}">${product.badge}</span>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="stars">${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)}</div>
          <div class="price-row">
            <div>
              <span class="old-price">$${product.oldPrice}</span>
              <div class="price">$${product.price}</div>
            </div>
            <button class="btn btn-primary add-btn">Ajouter</button>
          </div>
        </div>
      </article>
    `).join('');
  };

  const renderProducts = () => {
    const container = document.getElementById('productGrid');
    const pagination = document.getElementById('pagination');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortSelect = document.getElementById('sortSelect');

    if (!container) return;

    let filteredProducts = [...products];
    const itemsPerPage = 6;
    let currentPage = 1;

    const applyFilters = () => {
      const query = searchInput?.value.toLowerCase() || '';
      const category = categoryFilter?.value || 'all';

      filteredProducts = products.filter((product) => {
        const matchesCategory = category === 'all' || product.category === category;
        const matchesSearch = product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
      });

      if (sortSelect?.value === 'price-asc') filteredProducts.sort((a, b) => a.price - b.price);
      if (sortSelect?.value === 'price-desc') filteredProducts.sort((a, b) => b.price - a.price);
      if (sortSelect?.value === 'name') filteredProducts.sort((a, b) => a.name.localeCompare(b.name));

      currentPage = 1;
      renderPage();
    };

    const renderPage = () => {
      const start = (currentPage - 1) * itemsPerPage;
      const end = start + itemsPerPage;
      const pageItems = filteredProducts.slice(start, end);

      container.innerHTML = pageItems.map((product) => `
        <article class="card product-card" data-aos="fade-up">
          <img src="${product.image}" alt="${product.name}" />
          <div class="product-content">
            <span class="badge ${product.badge.toLowerCase()}">${product.badge}</span>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="stars">${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)}</div>
            <div class="price-row">
              <div>
                <span class="old-price">$${product.oldPrice}</span>
                <div class="price">$${product.price}</div>
              </div>
              <button class="btn btn-primary add-btn">Ajouter</button>
            </div>
          </div>
        </article>
      `).join('');

      const pages = Math.ceil(filteredProducts.length / itemsPerPage);
      pagination.innerHTML = Array.from({ length: pages }, (_, index) => `
        <button class="${currentPage === index + 1 ? 'active' : ''}" data-page="${index + 1}">${index + 1}</button>
      `).join('');

      document.querySelectorAll('.pagination button').forEach((button) => {
        button.addEventListener('click', () => {
          currentPage = Number(button.getAttribute('data-page'));
          renderPage();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    };

    searchInput?.addEventListener('input', applyFilters);
    categoryFilter?.addEventListener('change', applyFilters);
    sortSelect?.addEventListener('change', applyFilters);

    renderPage();
  };

  const initHeroAutoSlider = () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const images = [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80'
    ];
    let index = 0;
    setInterval(() => {
      index = (index + 1) % images.length;
      hero.style.background = `linear-gradient(90deg, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.3)), url('${images[index]}') center/cover`;
    }, 6000);
  };

  const initAnimations = () => {
    AOS.init({ duration: 800, once: true, offset: 80 });
  };

  const initCounters = () => {
    const counters = document.querySelectorAll('.counter-value');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const counter = entry.target;
        const target = Number(counter.dataset.target || 0);
        let current = 0;
        const step = Math.max(1, Math.floor(target / 60));
        const interval = setInterval(() => {
          current += step;
          if (current >= target) {
            counter.textContent = target.toLocaleString();
            clearInterval(interval);
          } else {
            counter.textContent = current.toLocaleString();
          }
        }, 25);
        observer.unobserve(counter);
      });
    }, { threshold: 0.6 });

    counters.forEach((counter) => observer.observe(counter));
  };

  const initFaq = () => {
    document.querySelectorAll('.faq-item').forEach((item) => {
      item.querySelector('.faq-question')?.addEventListener('click', () => {
        item.classList.toggle('active');
      });
    });
  };

  initLoader();
  initMobileMenu();
  initScrollTop();
  initThemeToggle();
  initRevealOnScroll();
  initHeroAutoSlider();
  initAnimations();
  initCounters();
  initFaq();
  renderFeaturedProducts();
  renderProducts();
});
