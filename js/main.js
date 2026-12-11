function toggleSiteNavDrawer(forceState) {
  const drawer = document.getElementById('site-nav-drawer');
  const backdrop = document.getElementById('site-nav-backdrop');
  const toggleBtn = document.getElementById('site-nav-toggle');
  if (!drawer) return;

  const isOpen = drawer.classList.contains('drawer-open');
  const shouldOpen = typeof forceState === 'boolean' ? forceState : !isOpen;

  if (shouldOpen) {
    drawer.classList.add('drawer-open');
    if (backdrop) backdrop.classList.add('backdrop-open');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('nav-drawer-open');
    document.body.classList.add('nav-drawer-open');
  } else {
    drawer.classList.remove('drawer-open');
    if (backdrop) backdrop.classList.remove('backdrop-open');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('nav-drawer-open');
    document.body.classList.remove('nav-drawer-open');
  }
}

window.addEventListener('resize', () => {
  if (window.innerWidth >= 1280) {
    const drawer = document.getElementById('site-nav-drawer');
    if (drawer && drawer.classList.contains('drawer-open')) {
      toggleSiteNavDrawer(false);
    }
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const drawer = document.getElementById('site-nav-drawer');
    if (drawer && drawer.classList.contains('drawer-open')) {
      toggleSiteNavDrawer(false);
    }
    closeEstimateDrawer();
  }
});

const capabilitiesData = [
  {
    tag: 'Commercial Division',
    title: 'Commercial Brick & CMU Block',
    desc: 'We partner with general contractors across Lafayette and Central Indiana to deliver structural CMU block walls, fire-rated partitions, and architectural brick veneers that pass inspection the first time.',
    bullets: [
      'Structural CMU Block & Grouted Walls',
      'Commercial Face Brick & Architectural Veneers',
      'Blueprint Plan Review & Timely Bid Turnaround'
    ],
    img: 'https://static.wixstatic.com/media/11062b_bcb4dee641a142c58b9f1972cd2725b1~mv2.jpeg/v1/fill/w_800,h_900,al_c,q_85,enc_avif,quality_auto/11062b_bcb4dee641a142c58b9f1972cd2725b1~mv2.jpeg',
    serviceValue: 'Commercial Brick & CMU Block'
  },
  {
    tag: 'Architectural Stonework',
    title: 'Custom Stonework & Veneers',
    desc: 'Enhance commercial entrances and residential exteriors with hand-fitted natural limestone, fieldstone, and manufactured stone veneers laid with clean, weather-resistant mortar joints.',
    bullets: [
      'Full-Bed & Thin Natural / Cultured Stone Veneers',
      'Custom Interior & Exterior Fireplace Surrounds',
      'Stone Pillars, Wainscoting & Retaining Walls'
    ],
    img: 'https://static.wixstatic.com/media/95f186_655b5e91757c45dfa3573ad5bbcdd465~mv2.jpeg/v1/fill/w_800,h_900,al_c,q_85,enc_avif,quality_auto/95f186_655b5e91757c45dfa3573ad5bbcdd465~mv2.jpeg',
    serviceValue: 'Custom Stonework & Veneers'
  },
  {
    tag: 'Residential & Restoration',
    title: 'Residential Masonry & Repairs',
    desc: 'From new custom home brick exteriors to structural tuckpointing and chimney rebuilds, we protect Indiana homes against freeze-thaw wear with precision color-matched mortar.',
    bullets: [
      'New Residential Brick & Block Foundations',
      'Chimney Rebuilds, Crowns & Flashing Repair',
      'Tuckpointing, Brick Replacement & Outdoor Living'
    ],
    img: 'https://static.wixstatic.com/media/95f186_25aa290e0baf4b8ea37cecd7251c78f4~mv2.jpeg/v1/fill/w_800,h_900,al_c,q_85,enc_avif,quality_auto/95f186_25aa290e0baf4b8ea37cecd7251c78f4~mv2.jpeg',
    serviceValue: 'Residential Masonry & Repairs'
  }
];

function setActiveCapability(idx) {
  const item = capabilitiesData[idx];
  if (!item) return;

  document.querySelectorAll('.cap-tab').forEach((t) => {
    const isSelected = Number(t.dataset.cap) === idx;
    t.classList.toggle('active', isSelected);
    t.classList.toggle('border-brand-red', isSelected);
    t.classList.toggle('bg-brand-cream', isSelected);
    t.classList.toggle('shadow-md', isSelected);
    t.classList.toggle('border-transparent', !isSelected);
    t.classList.toggle('bg-brand-cream/55', !isSelected);
  });

  document.querySelectorAll('.mobile-cap-pill').forEach((p) => {
    const isSelected = Number(p.dataset.cap) === idx;
    p.classList.toggle('bg-brand-red', isSelected);
    p.classList.toggle('text-brand-cream', isSelected);
    p.classList.toggle('bg-brand-cream', !isSelected);
    p.classList.toggle('text-brand-ink', !isSelected);
    p.classList.toggle('border', !isSelected);
    p.classList.toggle('border-brand-red/25', !isSelected);
  });

  const capTag = document.getElementById('cap-tag');
  const capTitle = document.getElementById('cap-title');
  const capDesc = document.getElementById('cap-desc');
  const capImage = document.getElementById('cap-image');
  const capCtaBtn = document.getElementById('cap-cta-btn');
  const bulletsEl = document.getElementById('cap-bullets');

  if (capTag) capTag.textContent = item.tag;
  if (capTitle) capTitle.textContent = item.title;
  if (capDesc) capDesc.textContent = item.desc;
  if (capImage) capImage.src = item.img;
  if (capCtaBtn) capCtaBtn.setAttribute('onclick', `openEstimateDrawer('${item.serviceValue}')`);

  if (bulletsEl) {
    bulletsEl.innerHTML = item.bullets
      .map((b) => `<li class="flex items-start gap-2.5"><i class="fa-solid fa-square-check text-brand-red mt-1"></i> <span>${b}</span></li>`)
      .join('');
  }
}

document.querySelectorAll('.cap-tab, .mobile-cap-pill').forEach((el) => {
  el.addEventListener('click', () => setActiveCapability(Number(el.dataset.cap)));
});

function openEstimateDrawer(preselectService) {
  if (preselectService) {
    const sel = document.getElementById('drawer-service-select');
    if (sel) sel.value = preselectService;
  }
  const backdrop = document.getElementById('estimate-drawer-backdrop');
  const drawer = document.getElementById('estimate-drawer');
  if (backdrop) backdrop.classList.remove('hidden');
  if (drawer) drawer.classList.remove('translate-x-full');
  document.body.style.overflow = 'hidden';
}

function closeEstimateDrawer() {
  const backdrop = document.getElementById('estimate-drawer-backdrop');
  const drawer = document.getElementById('estimate-drawer');
  if (backdrop) backdrop.classList.add('hidden');
  if (drawer) drawer.classList.add('translate-x-full');
  document.body.style.overflow = '';
}

document.querySelectorAll('.faq-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const panel = btn.nextElementSibling;
    const symbol = btn.querySelector('span:last-child');
    const isOpen = panel && !panel.classList.contains('hidden');
    document.querySelectorAll('.faq-panel').forEach((p) => p.classList.add('hidden'));
    document.querySelectorAll('.faq-trigger span:last-child').forEach((s) => {
      s.textContent = '+';
    });
    if (!isOpen && panel) {
      panel.classList.remove('hidden');
      if (symbol) symbol.textContent = '−';
    }
  });
});

const drawerQuoteForm = document.getElementById('drawer-quote-form');
if (drawerQuoteForm) {
  drawerQuoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('drawer-success-msg');
    if (msg) msg.classList.remove('hidden');
    e.target.reset();
  });
}

const footerNewsletter = document.getElementById('footer-newsletter');
if (footerNewsletter) {
  footerNewsletter.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('footer-news-msg');
    if (msg) msg.classList.remove('hidden');
    e.target.reset();
  });
}

const __NTB_DEV_SIGNATURE__ = Object.freeze({
  agency: 'NTB Development',
  client: 'LBM Masonry LLC',
  buildYear: 2026,
  architecture: 'Custom Static HTML/CSS/JS',
  signatureId: 'NTB-DEV-08DF79DC2589628D763C7496',
  inquiry: 'If you need a website developed, please fill out this form: https://form.jotform.com/263145075701048'
});
if (typeof window !== 'undefined') {
  Object.defineProperty(window, '__NTB_DEV_SIGNATURE__', {
    value: __NTB_DEV_SIGNATURE__,
    writable: false,
    configurable: false,
    enumerable: false
  });
}
