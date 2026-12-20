/* =========================================
   LIONARDY — portfolio.js v2
   ========================================= */

(function () {
  'use strict';

  /* Real agency case study data */
  const projects = [
    {
      id: 11, category: 'web',
      title: 'Revaz Aluminium Systems',
      client: 'Revaz — Jakarta',
      year: '2026',
      desc: 'Marketing site and product catalogue for a Jakarta aluminium systems brand. Windows, doors and curtain-wall ranges are laid out as performance systems with the specs that matter to architects, and a space calculator turns a visitor\'s own measurements into an enquiry the sales team can quote from. Project gallery, articles and WhatsApp-first contact paths run through the whole site.',
      result: 'Product catalogue, space calculator and enquiry flow',
      resultKind: 'delivered',
      tags: ['Web Design', 'Product Catalogue', 'Space Calculator', 'WhatsApp CTA'],
      image: 'img/revaz.jpg',
      color: '#8fa31e',
    },
    {
      id: 12, category: 'web',
      title: 'Loyal2Nature',
      client: 'Loyal2Nature — organic beauty',
      year: '2026',
      desc: 'Online store for an organic beauty and skincare brand. Category browsing for nail care, facial, eyelash, makeup and massage, a searchable product catalogue with pricing and stock, and WhatsApp ordering for customers who would rather ask before they buy.',
      result: 'Online store with category catalogue and WhatsApp ordering',
      resultKind: 'delivered',
      tags: ['E-Commerce', 'Product Catalogue', 'WordPress', 'WhatsApp Ordering'],
      image: 'img/loyal2nature.jpg',
      color: '#b08968',
    },
    {
      id: 13, category: 'web',
      title: 'ESSE1998',
      client: 'PT. Essence Cantika Indonesia',
      year: '2026',
      desc: 'Bilingual corporate site for a natural cosmeceutical manufacturer. Custom formulation, contract manufacturing and private label are set out as three separate service paths for brands shopping for a manufacturing partner, with certifications, a product catalogue, resources and location pages behind them.',
      result: 'Bilingual corporate site with three service paths',
      resultKind: 'delivered',
      tags: ['Corporate Site', 'Bilingual ID/EN', 'Certifications', 'Product Catalogue'],
      image: 'img/esse1998.jpg',
      color: '#c2185b',
    },
    {
      id: 14, category: 'web',
      title: 'HKW Consultant',
      client: 'CV. HKW Tax Consultant — Jakarta',
      year: '2023',
      desc: 'Company profile site for an Indonesian tax and business-services consultancy. Tax, accounting and payroll outsourcing are set out as three separate service paths, backed by an About page covering the firm\'s tax compliance, individual and corporate tax work, and a tax-news section on SPT filing, EFIN registration and customs exchange rates for clients who look the firm up before they call.',
      result: 'Company profile with three service paths and a tax-news section',
      resultKind: 'delivered',
      tags: ['Company Profile', 'WordPress', 'Service Pages', 'Tax News'],
      image: 'img/hkw.jpg',
      color: '#c9a227',
    },
    {
      id: 4, category: 'web',
      title: 'SnowandBelle',
      client: 'SnowandBelle Boutique',
      year: '2022',
      desc: 'Complete web design and brand identity system for SnowandBelle, an artisan boutique. We delivered a high-end digital experience and a visual story that attracts premium clientele.',
      result: 'Premium brand positioning & seamless web experience',
      tags: ['Web Design', 'Brand Strategy', 'Logo Design', 'Figma'],
      image: 'img/snowandbelle.png',
      color: '#f59e0b',
    },
    {
      id: 6, category: 'branding',
      title: 'Ruang Arsitektur',
      client: 'Ruang Architecture Studio',
      year: '2023',
      desc: 'Visual identity system for a Jakarta-based architecture firm specializing in eco-sustainable commercial spaces. The brand — minimal, material, monumental — carries from the website through to the print collateral and the drawings that go out with every proposal.',
      result: 'Identity system, brand guidelines and print collateral',
      tags: ['Visual Identity', 'Brand Guidelines', 'Web Design', 'Print'],
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
      color: '#3b82f6',
    },
    {
      id: 8, category: 'web',
      title: 'Firma Hukum Permata',
      client: 'Permata Legal Group',
      year: '2024',
      desc: 'Digital marketing site and client portal for a boutique corporate law firm in Jakarta. Built with a bespoke CMS that lets the lawyers publish their own articles, plus a secure client intake flow wired into the firm\'s case management system.',
      result: 'Lawyer-editable articles and a secure client intake flow',
      tags: ['WordPress', 'PHP', 'SEO', 'Custom CMS'],
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
      color: '#1e293b',
    },
    {
      id: 9, category: 'web',
      title: 'Vantis Prosperindo',
      client: 'Vantis Prosperindo Management',
      year: '2023',
      desc: 'Corporate website development for a leading investment management firm. We delivered a clean, professional digital presence focusing on trust and transparency, featuring real-time market data integration and a secure investor document portal.',
      result: 'Investor document portal and live market data on the corporate site',
      tags: ['Web Development', 'Fintech UI', 'Corporate Branding'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      color: '#21bda1',
    },
    {
      id: 10, category: 'web',
      title: 'BQuik Indonesia',
      client: 'BQuik Indonesia',
      year: '2023',
      desc: 'Integrated digital solution for an automotive service network. End-to-end website development plus performance marketing: an outlet finder, a service booking form and promo pages, with localised search and display ads pointed at that booking form.',
      result: 'Outlet finder, service booking form and localised ad campaigns',
      tags: ['Website', 'Performance Ads', 'Lead Generation'],
      image: 'img/bquik.jpg',
      color: '#f59e0b',
    },
  ];

  const grid    = document.getElementById('portfolio-grid');
  const modal   = document.getElementById('project-modal');
  const mClose  = document.getElementById('modal-close');
  const mBody   = document.getElementById('modal-body');
  if (!grid) return;

  function createCard(p) {
    const card = document.createElement('article');
    card.className = 'project-card reveal';
    card.setAttribute('data-category', p.category);
    card.setAttribute('data-id', p.id);
    card.setAttribute('role', 'listitem');
    card.innerHTML = `
      <div class="project-card-visual" style="--c:${p.color}">
        <img src="${p.image}" alt="${p.title}" class="project-card-img" loading="lazy" onerror="this.onerror=null;this.src='img/project-fallback.svg'">
        <div class="card-overlay">
          <span class="card-view-label">View Case Study</span>
        </div>
        <div class="card-meta-top">
          <span class="tag">${p.category}</span>
          <span class="card-year">${p.year}</span>
        </div>
      </div>
      <div class="project-card-body">
        <div class="card-client">${p.client}</div>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-result">${p.result}</p>
        <div class="card-tags">
          ${p.tags.slice(0,3).map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      </div>
    `;
    card.addEventListener('click', () => openModal(p));
    return card;
  }

  function renderCards(filter) {
    grid.innerHTML = '';
    const list = filter === 'all' ? projects : projects.filter(p => p.category === filter);
    list.forEach((p, i) => {
      const card = createCard(p);
      card.style.transitionDelay = `${i * 0.05}s`;
      grid.appendChild(card);
    });
    // Re-observe
    setTimeout(() => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
      }, { threshold: 0.08 });
      document.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el));
      // Re-init tilt
      if (window.__LD_initTilt) window.__LD_initTilt(document.querySelectorAll('.project-card'));
    }, 80);
  }

  // Filter tabs
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderCards(tab.getAttribute('data-filter'));
    });
  });

  renderCards('all');

  /* Modal */
  function openModal(p) {
    if (!modal || !mBody) return;
    mBody.innerHTML = `
      <div class="modal-hero">
        <img src="${p.image}" alt="${p.title}" class="modal-hero-img">
        <div class="modal-hero-overlay" style="background: linear-gradient(to bottom, transparent, rgba(15, 23, 42, 0.9))"></div>
        <div class="modal-hero-info">
          <span class="tag" style="background:${p.color}; color:#fff; border:none;">${p.category}</span>
          <h2 class="modal-title">${p.title}</h2>
          <div class="modal-client">${p.client} · ${p.year}</div>
        </div>
      </div>
      <div class="modal-content">
        <div class="modal-result-badge">
          <span class="result-icon">${p.resultKind === 'delivered' ? '📦' : '🏆'}</span>
          <span>${p.result}</span>
        </div>
        <p class="modal-desc">${p.desc}</p>
        <div class="modal-tech">
          <div class="modal-tech-label">Technologies Used</div>
          <div class="modal-tags">${p.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
        </div>
        <div class="modal-actions">
          <a href="contact.html" class="btn btn-primary glimmer-btn">Start a Similar Project</a>
          <button id="modal-close-alt" class="btn btn-outline">Close</button>
        </div>
      </div>
    `;
    const inner = modal.querySelector('.modal-inner');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => { if (inner) inner.classList.add('in'); });

    const closeAlt = document.getElementById('modal-close-alt');
    if (closeAlt) closeAlt.addEventListener('click', closeModal);
  }

  function closeModal() {
    const inner = modal && modal.querySelector('.modal-inner');
    if (inner) inner.classList.remove('in');
    setTimeout(() => {
      if (modal) modal.classList.remove('open');
      document.body.style.overflow = '';
    }, 360);
  }

  if (mClose)  mClose.addEventListener('click', closeModal);
  if (modal)   modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeModal(); });

})();
