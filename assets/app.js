/* ============================================================
   MARMORARIA ST — Distribuidora de Mármores & Rochas Nobres
   Interações, catálogo, simulador de superfície e cotação
   ============================================================ */

const STONES = [
  {
    id: 'calacatta-viola',
    name: 'Calacatta Viola',
    classification: 'Mármore Brechado',
    origin: 'Itália',
    region: 'Carrara, Toscana',
    tone: 'exoticos',
    lot: 'LOTE ST-418',
    status: 'available',
    statusLabel: 'Em estoque',
    slabsInStock: 18,
    dimensions: '2,95 × 1,85 m',
    slabArea: 5.46,
    thicknesses: '20 mm · 30 mm',
    absorption: '0,28%',
    mohs: '3,5 – 4,0',
    density: '2.710 kg/m³',
    image: './assets/images/marmore-calacatta-viola.jpg',
    description:
      'Mármore italiano de rara dramaticidade visual, marcado por clastos em marfim cremoso unidos por veios profundos em bordô e violeta mineral. Ideal para peças protagonistas e paginações em bookmatch.',
    applications: ['Ilhas Monolíticas', 'Lavabos Esculturais', 'Painéis Bookmatch', 'Lareiras', 'Tampo de Mesa']
  },
  {
    id: 'branco-parana',
    name: 'Branco Paraná',
    classification: 'Mármore Dolomítico',
    origin: 'Brasil',
    region: 'Cerro Azul, Paraná',
    tone: 'brancos',
    lot: 'LOTE ST-204',
    status: 'available',
    statusLabel: 'Em estoque',
    slabsInStock: 34,
    dimensions: '3,05 × 1,92 m',
    slabArea: 5.86,
    thicknesses: '20 mm · 30 mm',
    absorption: '0,19%',
    mohs: '4,0 – 4,5',
    density: '2.840 kg/m³',
    image: './assets/images/marmore-branco-parana.jpg',
    description:
      'Orgulho da mineração brasileira: mármore dolomítico de maior dureza e baixa porosidade, com fundo branco luminoso cortado por veios suaves em cinza e ouro champanhe.',
    applications: ['Bancadas de Cozinha', 'Pisos Amplos', 'Escadas', 'Banheiros', 'Revestimentos']
  },
  {
    id: 'nero-marquina',
    name: 'Nero Marquina',
    classification: 'Mármore Calcítico',
    origin: 'Espanha',
    region: 'Markina, País Basco',
    tone: 'escuros',
    lot: 'LOTE ST-312',
    status: 'available',
    statusLabel: 'Em estoque',
    slabsInStock: 22,
    dimensions: '2,88 × 1,78 m',
    slabArea: 5.13,
    thicknesses: '20 mm · 30 mm',
    absorption: '0,24%',
    mohs: '3,5',
    density: '2.690 kg/m³',
    image: './assets/images/marmore-nero-marquina.jpg',
    description:
      'Negro mineral profundo de granulação finíssima, riscado por veios irregulares de calcita branca pura. Um clássico arquitetônico de contraste absoluto e elegância atemporal.',
    applications: ['Lavabos', 'Lareiras', 'Bares & Recepção', 'Painéis Verticais', 'Mobiliário']
  },
  {
    id: 'travertino-romano',
    name: 'Travertino Romano',
    classification: 'Rocha Calcária Sedimentar',
    origin: 'Itália',
    region: 'Tivoli, Lazio',
    tone: 'terrosos',
    lot: 'LOTE ST-109',
    status: 'available',
    statusLabel: 'Em estoque',
    slabsInStock: 41,
    dimensions: '2,90 × 1,80 m',
    slabArea: 5.22,
    thicknesses: '20 mm · 30 mm',
    absorption: '0,95%',
    mohs: '3,0 – 4,0',
    density: '2.480 kg/m³',
    image: './assets/images/marmore-travertino-romano.jpg',
    description:
      'Corte vein-cut que revela camadas sedimentares lineares em bege quente e areia. Disponível bruto, estucado ou levigado — traz calor orgânico e serenidade à arquitetura contemporânea.',
    applications: ['Pisos & Paredes', 'Fachadas Protegidas', 'Salas de Banho', 'Lareiras', 'Áreas Sociais']
  },
  {
    id: 'verde-alpi',
    name: 'Verde Alpi',
    classification: 'Mármore Serpentinita',
    origin: 'Itália',
    region: 'Vale de Aosta, Alpes',
    tone: 'exoticos',
    lot: 'LOTE ST-507',
    status: 'reserve',
    statusLabel: 'Sob reserva',
    slabsInStock: 9,
    dimensions: '2,80 × 1,75 m',
    slabArea: 4.90,
    thicknesses: '20 mm · 30 mm',
    absorption: '0,21%',
    mohs: '4,0',
    density: '2.760 kg/m³',
    image: './assets/images/marmore-verde-alpi.jpg',
    description:
      'Serpentinita alpina de tonalidade esmeralda profunda entrecortada por teias orgânicas de calcita clara. Rocha densa, de polimento intenso e presença escultórica inconfundível.',
    applications: ['Painéis de Destaque', 'Bancadas de Bar', 'Lavabos', 'Mesas Autorais', 'Recepções']
  },
  {
    id: 'taj-mahal',
    name: 'Quartzito Taj Mahal',
    classification: 'Quartzito Natural',
    origin: 'Brasil',
    region: 'Ceará, Nordeste',
    tone: 'terrosos',
    lot: 'LOTE ST-615',
    status: 'available',
    statusLabel: 'Em estoque',
    slabsInStock: 29,
    dimensions: '3,12 × 1,95 m',
    slabArea: 6.08,
    thicknesses: '20 mm · 30 mm',
    absorption: '0,12%',
    mohs: '7,0',
    density: '2.650 kg/m³',
    image: './assets/images/marmore-taj-mahal.jpg',
    description:
      'Quartzito brasileiro de altíssima resistência mecânica e química. Seu fundo areia perolado com leve translucidez e veios dourados sutis une estética de mármore com durabilidade extrema.',
    applications: ['Cozinhas Gourmet', 'Áreas Externas', 'Ilhas de Alto Uso', 'Pisos de Alto Tráfego', 'Escadas']
  },
  {
    id: 'statuario-venato',
    name: 'Statuario Venato',
    classification: 'Mármore Calcítico',
    origin: 'Itália',
    region: 'Carrara, Toscana',
    tone: 'brancos',
    lot: 'LOTE ST-128',
    status: 'reserve',
    statusLabel: 'Sob reserva',
    slabsInStock: 11,
    dimensions: '2,92 × 1,84 m',
    slabArea: 5.37,
    thicknesses: '20 mm · 30 mm',
    absorption: '0,22%',
    mohs: '3,5',
    density: '2.710 kg/m³',
    image: './assets/images/marmore-statuario.jpg',
    description:
      'O mármore branco mais reverenciado da Toscana: fundo alabastro puro atravessado por veios esculturais cinza-grafite. Selecionado em sequência de bloco para paginação contínua.',
    applications: ['Painéis Bookmatch', 'Salas de Banho', 'Halls Monumentais', 'Lareiras', 'Esculturas']
  },
  {
    id: 'rosso-levanto',
    name: 'Rosso Levanto',
    classification: 'Mármore Brechado',
    origin: 'Itália',
    region: 'Ligúria, Itália',
    tone: 'escuros',
    lot: 'LOTE ST-482',
    status: 'available',
    statusLabel: 'Em estoque',
    slabsInStock: 14,
    dimensions: '2,84 × 1,76 m',
    slabArea: 5.00,
    thicknesses: '20 mm · 30 mm',
    absorption: '0,25%',
    mohs: '3,5 – 4,0',
    density: '2.730 kg/m³',
    image: './assets/images/marmore-rosso-levanto.jpg',
    description:
      'Rico em óxido de ferro natural, combina fundo vinho-terracota profundo com veios marcantes de calcita branca cristalina. Traz personalidade arquitetônica e sofisticação clássica.',
    applications: ['Lavabos', 'Lareiras', 'Bares', 'Mobiliário Sob Medida', 'Detalhes Arquitetônicos']
  }
];

const FINISHES = {
  polido: {
    label: 'Polido',
    gloss: '90 – 98 GU',
    tactile: 'Espelhado e vítreo',
    usage: 'Bancadas, painéis bookmatch, lavabos e pisos internos'
  },
  levigado: {
    label: 'Levigado',
    gloss: '15 – 25 GU',
    tactile: 'Fosco acetinado e aveludado',
    usage: 'Pisos sociais, áreas de banho e arquitetura contemporânea'
  },
  escovado: {
    label: 'Escovado',
    gloss: '20 – 35 GU',
    tactile: 'Micro-relevo mineral orgânico',
    usage: 'Revestimentos táteis, escadas, varandas e bancadas rústicas'
  },
  flameado: {
    label: 'Flameado',
    gloss: '< 10 GU',
    tactile: 'Áspero de alta aderência',
    usage: 'Áreas externas, bordas de piscina e pisos de alto escorregamento'
  }
};

/* ----------------------------------------------------------
   1. NAV + ANO CICLANDO + MENU OVERLAY 3×2
---------------------------------------------------------- */
function initNav() {
  const nav = document.querySelector('.nav');
  const btn = document.querySelector('.nav__menu-btn');
  const menu = document.querySelector('#main-menu');
  const yearEl = document.querySelector('.nav__year');
  if (!nav) return;

  // Ciclo suave dos marcos históricos da distribuidora
  if (yearEl) {
    const years = ['1994', '2008', '2026'];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % years.length;
      yearEl.style.opacity = '0';
      yearEl.style.transform = 'translateY(-0.4em)';
      setTimeout(() => {
        yearEl.style.transition = 'none';
        yearEl.textContent = years[idx];
        yearEl.style.transform = 'translateY(0.4em)';
        yearEl.offsetHeight;
        yearEl.style.transition = '';
        yearEl.style.opacity = '1';
        yearEl.style.transform = 'translateY(0)';
      }, 600);
    }, 3400);
  }

  let isOpen = false;

  function openMenu() {
    isOpen = true;
    menu?.classList.add('is-open');
    menu?.setAttribute('aria-hidden', 'false');
    btn?.setAttribute('aria-expanded', 'true');
    if (btn) {
      btn.textContent = 'Fechar';
      btn.setAttribute('aria-label', 'Fechar menu');
    }
    nav.classList.remove('nav--hidden', 'nav--on-light');
    nav.classList.add('nav--menu-open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    isOpen = false;
    menu?.classList.remove('is-open');
    menu?.setAttribute('aria-hidden', 'true');
    btn?.setAttribute('aria-expanded', 'false');
    if (btn) {
      btn.textContent = 'Menu';
      btn.setAttribute('aria-label', 'Abrir menu');
    }
    nav.classList.remove('nav--menu-open');
    document.body.style.overflow = '';
  }

  btn?.addEventListener('click', () => (isOpen ? closeMenu() : openMenu()));

  menu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', (ev) => {
      if (!isOpen) return;
      closeMenu();
      if (link.hasAttribute('data-open-quote')) {
        ev.preventDefault();
        return;
      }
      const href = link.getAttribute('href');
      const target = href && href.length > 1 ? document.querySelector(href) : null;
      if (target) {
        ev.preventDefault();
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth' });
          history.pushState(null, '', href);
        });
      }
    });
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && isOpen) closeMenu();
  });

  // Hide-on-scroll down, show-on-scroll up
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    if (isOpen) {
      ticking = false;
      return;
    }
    const y = window.scrollY;
    if (y <= 0) nav.classList.remove('nav--hidden');
    else if (y > lastY && y > 80) nav.classList.add('nav--hidden');
    else if (y < lastY) nav.classList.remove('nav--hidden');
    lastY = y;
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  // Fundo sólido quando sobre seções dark fora do hero
  const navH = nav.offsetHeight;
  const darkSections = document.querySelectorAll('[data-nav-theme="dark"]');
  const activeDark = new Set();

  if (darkSections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isOpen) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) activeDark.add(entry.target);
          else activeDark.delete(entry.target);
        });
        nav.classList.toggle('nav--solid', activeDark.size > 0);
      },
      { rootMargin: `0px 0px ${-(window.innerHeight - navH)}px 0px` }
    );
    darkSections.forEach((sec) => observer.observe(sec));
  }
}

/* ----------------------------------------------------------
   2. HERO TITLE AUTO-FIT
---------------------------------------------------------- */
function initHeroFit() {
  const hero = document.querySelector('[data-module="hero"]');
  const title = hero?.querySelector('.hero__title');
  if (!hero || !title) return;

  function fit() {
    title.style.fontSize = '100px';
    const parent = title.parentElement;
    const cs = getComputedStyle(parent);
    const available = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const w = title.scrollWidth;
    if (!w) {
      title.style.visibility = 'visible';
      return;
    }
    title.style.fontSize = `${(100 * available) / w}px`;
    title.style.visibility = 'visible';
  }

  new ResizeObserver(fit).observe(hero);
  if (document.fonts?.ready) {
    document.fonts.ready.then(fit);
  }
  fit();
}

/* ----------------------------------------------------------
   3. SHOWCASE — tipografia monumental preenchendo a largura
---------------------------------------------------------- */
function initShowcase() {
  const blocks = document.querySelectorAll('.showcase__block');
  if (!blocks.length) return;

  blocks.forEach((block) => {
    const label = block.dataset.label ?? 'Rocha Natural';
    const meta = block.dataset.meta ?? '';
    const weight = block.dataset.weight ?? '400';
    const style = block.dataset.style ?? 'normal';
    const paragraphs = Array.from(block.children).filter((el) => el.tagName === 'P');

    const info = document.createElement('div');
    info.className = 'showcase__info';
    info.innerHTML =
      `<span class="showcase__font-name">${label}</span>` +
      (meta ? `<span class="showcase__font-size">${meta}</span>` : '');

    const display = document.createElement('div');
    display.className = 'showcase__display';
    display.style.fontFamily = "'EB Garamond', serif";
    display.style.fontWeight = weight;
    display.style.fontStyle = style;
    paragraphs.forEach((p) => display.appendChild(p));

    block.innerHTML = '';
    block.appendChild(info);
    block.appendChild(display);
  });

  const ruler = document.createElement('span');
  ruler.setAttribute('aria-hidden', 'true');
  ruler.style.cssText =
    'position:fixed;left:-9999px;top:-9999px;white-space:nowrap;visibility:hidden;pointer-events:none;font-size:100px;line-height:1;';
  document.body.appendChild(ruler);

  function fitBlock(block) {
    const display = block.querySelector('.showcase__display');
    if (!display) return;
    const lines = Array.from(display.querySelectorAll('p'));
    const width = display.offsetWidth;
    if (!lines.length || !width) return;

    const cs = getComputedStyle(display);
    ruler.style.fontFamily = cs.fontFamily;
    ruler.style.fontWeight = cs.fontWeight;
    ruler.style.fontStyle = cs.fontStyle;
    ruler.style.letterSpacing = cs.letterSpacing;
    ruler.style.textTransform = cs.textTransform;

    let maxW = 0;
    lines.forEach((p) => {
      ruler.textContent = p.textContent;
      maxW = Math.max(maxW, ruler.offsetWidth);
    });
    if (!maxW) return;

    const size = (100 * width) / maxW * 0.985;
    display.style.fontSize = `${size}px`;
  }

  const fitAll = () => blocks.forEach(fitBlock);
  if (document.fonts?.ready) {
    document.fonts.ready.then(fitAll);
  } else {
    window.addEventListener('load', fitAll, { once: true });
  }
  fitAll();

  let resizeTimer;
  window.addEventListener(
    'resize',
    () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(fitAll, 100);
    },
    { passive: true }
  );
}

/* ----------------------------------------------------------
   4. FADE & IMG REVEAL
---------------------------------------------------------- */
function initFade() {
  const nodes = document.querySelectorAll('[data-fade]');
  if (!nodes.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const children = el.querySelectorAll('[data-fade-delay]');
        if (children.length) {
          el.style.transition = 'none';
          el.classList.add('is-visible');
          el.offsetHeight;
          el.style.transition = '';
          children.forEach((child) => {
            const delay = parseInt(child.dataset.fadeDelay ?? '0', 10);
            setTimeout(() => child.classList.add('is-visible'), delay);
          });
        } else {
          const delay = parseInt(el.dataset.fadeDelay ?? '0', 10);
          setTimeout(() => el.classList.add('is-visible'), delay);
        }
        observer.unobserve(el);
      });
    },
    { threshold: 0.2 }
  );

  nodes.forEach((el) => observer.observe(el));
}

function initImgReveal() {
  const imgs = document.querySelectorAll('img.img-fade');
  if (!imgs.length) return;

  if (!('IntersectionObserver' in window)) {
    imgs.forEach((img) => img.classList.add('is-visible'));
    return;
  }

  const reveal = (img) => requestAnimationFrame(() => img.classList.add('is-visible'));
  const whenReady = (img) => {
    if (img.complete && img.naturalWidth > 0) reveal(img);
    else {
      img.addEventListener('load', () => reveal(img), { once: true });
      img.addEventListener('error', () => reveal(img), { once: true });
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          whenReady(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.01 }
  );

  imgs.forEach((img) => observer.observe(img));
}

/* ----------------------------------------------------------
   5. FIG-SLIDER — carrossel editorial de detalhes minerais
---------------------------------------------------------- */
function initFigSliders() {
  const DURATION = 3600;

  document.querySelectorAll('[data-module="fig-slider"]').forEach((slider) => {
    const progress = slider.querySelector('.fig-slider__progress');
    const items = Array.from(slider.querySelectorAll('.fig-slider__stage img'));
    const captionEl = slider.querySelector('figcaption');
    if (!progress || items.length < 2) return;

    let index = 0;
    let timer = null;
    let remaining = DURATION;
    let paused = false;
    let suppressClick = false;

    items.forEach(() => {
      const bar = document.createElement('div');
      bar.className = 'fig-slider__bar';
      const fill = document.createElement('div');
      fill.className = 'fig-slider__bar-fill';
      bar.appendChild(fill);
      progress.appendChild(bar);
    });

    const getFill = (i) => progress.querySelectorAll('.fig-slider__bar')[i]?.querySelector('.fig-slider__bar-fill');

    function animateBar(ms) {
      const fill = getFill(index);
      if (!fill) return;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          fill.style.transition = `width ${ms}ms linear`;
          fill.style.width = '100%';
        })
      );
    }

    function goTo(next) {
      const prev = index;
      index = ((next % items.length) + items.length) % items.length;
      if (timer) clearTimeout(timer);
      remaining = DURATION;

      progress.querySelectorAll('.fig-slider__bar').forEach((bar, i) => {
        const fill = bar.querySelector('.fig-slider__bar-fill');
        fill.style.transition = 'none';
        fill.style.width = i < index ? '100%' : '0%';
      });

      items[prev].classList.remove('is-active');
      items[index].classList.add('is-active');

      if (captionEl && items[index].dataset.caption) {
        captionEl.textContent = items[index].dataset.caption;
      }

      animateBar(DURATION);
      timer = setTimeout(() => goTo(index + 1), DURATION);
    }

    function pause() {
      if (timer) clearTimeout(timer);
      const fill = getFill(index);
      if (fill) {
        const w = fill.getBoundingClientRect().width;
        const total = fill.parentElement.getBoundingClientRect().width;
        const pct = total > 0 ? (w / total) * 100 : 0;
        fill.style.transition = 'none';
        fill.style.width = `${pct}%`;
        remaining = DURATION * (1 - pct / 100);
      }
    }

    function resume() {
      animateBar(remaining);
      timer = setTimeout(() => goTo(index + 1), remaining);
    }

    let holdTimer = null;
    slider.addEventListener('mousedown', () => {
      suppressClick = false;
      holdTimer = setTimeout(() => {
        paused = true;
        suppressClick = true;
        pause();
      }, 280);
    });

    document.addEventListener('mouseup', () => {
      if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
      if (paused) {
        paused = false;
        resume();
      }
    });

    slider.addEventListener('click', (ev) => {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      const x = ev.clientX - slider.getBoundingClientRect().left;
      goTo(x < slider.offsetWidth / 2 ? index - 1 : index + 1);
    });

    slider.addEventListener('mousemove', (ev) => {
      const x = ev.clientX - slider.getBoundingClientRect().left;
      slider.dataset.nav = x < slider.offsetWidth / 2 ? 'prev' : 'next';
    });

    let touchX = 0;
    slider.addEventListener('touchstart', (ev) => (touchX = ev.touches[0].clientX), { passive: true });
    slider.addEventListener(
      'touchend',
      (ev) => {
        const dx = ev.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) goTo(dx < 0 ? index + 1 : index - 1);
      },
      { passive: true }
    );

    document.addEventListener('visibilitychange', () => (document.hidden ? pause() : resume()));

    items[0].classList.add('is-active');
    if (captionEl && items[0].dataset.caption) captionEl.textContent = items[0].dataset.caption;
    animateBar(DURATION);
    timer = setTimeout(() => goTo(1), DURATION);
  });
}

/* ----------------------------------------------------------
   6. WAVE SCROLL (mobile) + TEXT ARROWS
---------------------------------------------------------- */
function initWaveScroll() {
  const sections = document.querySelectorAll('[data-wave]');
  if (!sections.length) return;
  const items = [];
  sections.forEach((sec) => {
    const sel = sec.dataset.wave?.trim();
    const targets = sel ? Array.from(sec.querySelectorAll(sel)) : Array.from(sec.children);
    targets.forEach((el) => {
      el.classList.add('wave-item');
      items.push(el);
    });
  });
  if (!items.length) return;

  const mqMobile = window.matchMedia('(max-width: 768px)');
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ticking = false;
  let active = false;

  function update() {
    ticking = false;
    const h = document.documentElement.clientHeight;
    const mid = h / 2;
    const span = h * 0.3;
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < mid - span || rect.top > mid + span) {
        el.style.setProperty('--wave', '0');
        return;
      }
      const dist = Math.abs(rect.top + rect.height / 2 - mid) / span;
      const val = dist >= 1 ? 0 : (Math.cos(dist * Math.PI) + 1) / 2;
      el.style.setProperty('--wave', val.toFixed(3));
    });
  }

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  function toggle() {
    const shouldRun = mqMobile.matches && !mqReduce.matches;
    if (shouldRun === active) return;
    active = shouldRun;
    if (active) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      update();
    } else {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      items.forEach((el) => el.style.removeProperty('--wave'));
    }
  }

  mqMobile.addEventListener('change', toggle);
  mqReduce.addEventListener('change', toggle);
  toggle();
}

function initTextArrows() {
  const arrowSvg =
    '<svg width="16" height="8" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.2" d="M16 4L0 8L8.07573e-07 0L16 4Z" fill="white"/></svg>';
  document.querySelectorAll('.text__body').forEach((body) => {
    if (body.querySelector(':scope > .text-arrows')) return;
    const wrap = document.createElement('div');
    wrap.className = 'text-arrows';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = `<div class="text-arrows__track"><span class="text-arrows__arrow text-arrows__arrow--left">${arrowSvg}</span><span class="text-arrows__arrow text-arrows__arrow--right">${arrowSvg}</span></div>`;
    body.prepend(wrap);
  });
}

/* ----------------------------------------------------------
   7. CATÁLOGO DE MÁRMORES (filtros + cards + clique para modal)
---------------------------------------------------------- */
function initCatalog(openStoneModal) {
  const grid = document.querySelector('[data-catalog-grid]');
  const countEl = document.querySelector('[data-catalog-count]');
  const toneBtns = document.querySelectorAll('[data-filter-tone]');
  const originBtns = document.querySelectorAll('[data-filter-origin]');
  if (!grid) return;

  let activeTone = 'todos';
  let activeOrigin = 'todas';

  function render() {
    const filtered = STONES.filter((stone) => {
      const toneOk = activeTone === 'todos' || stone.tone === activeTone;
      const originOk = activeOrigin === 'todas' || stone.origin.toLowerCase() === activeOrigin;
      return toneOk && originOk;
    });

    if (countEl) {
      const totalSlabs = filtered.reduce((acc, s) => acc + s.slabsInStock, 0);
      countEl.textContent =
        filtered.length === 1
          ? `1 variedade exibida · ${totalSlabs} chapas em pátio`
          : `${filtered.length} variedades exibidas · ${totalSlabs} chapas em pátio`;
    }

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="catalog__empty">
          <p>Nenhuma rocha encontrada para esta combinação de filtros.</p>
          <button type="button" class="btn-editorial" style="margin-top: 1rem;" data-reset-filters>Exibir todo o acervo</button>
        </div>`;
      grid.querySelector('[data-reset-filters]')?.addEventListener('click', () => {
        activeTone = 'todos';
        activeOrigin = 'todas';
        toneBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.filterTone === 'todos'));
        originBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.filterOrigin === 'todas'));
        render();
      });
      return;
    }

    grid.innerHTML = filtered
      .map(
        (stone) => `
      <button type="button" class="stone-card" data-stone-id="${stone.id}" aria-label="Ver ficha técnica de ${stone.name}">
        <div class="stone-card__media">
          <img class="stone-card__img" src="${stone.image}" alt="Chapa de ${stone.name} (${stone.origin})" loading="lazy" decoding="async">
          <div class="stone-card__overlay">
            <span class="stone-card__cta">Inspecionar chapa &amp; bookmatch</span>
            <span class="stone-card__code">${stone.lot}</span>
          </div>
        </div>
        <div class="stone-card__info">
          <div class="stone-card__top">
            <span class="stone-card__name">${stone.name}</span>
            <span class="stone-card__status">
              <span class="stone-card__dot ${stone.status === 'reserve' ? 'stone-card__dot--reserve' : ''}"></span>
              ${stone.statusLabel}
            </span>
          </div>
          <div class="stone-card__meta">
            <span>${stone.classification} · ${stone.origin}</span>
            <span>${stone.thicknesses}</span>
          </div>
        </div>
      </button>`
      )
      .join('');

    grid.querySelectorAll('[data-stone-id]').forEach((card) => {
      card.addEventListener('click', () => openStoneModal(card.dataset.stoneId));
    });
  }

  toneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      toneBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeTone = btn.dataset.filterTone ?? 'todos';
      render();
    });
  });

  originBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      originBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeOrigin = btn.dataset.filterOrigin ?? 'todas';
      render();
    });
  });

  render();
}

/* ----------------------------------------------------------
   8. SLAB STUDIO — Simulador de Acabamento, Bookmatch & m²
---------------------------------------------------------- */
function initSlabStudio(openStoneModal, openQuoteModal) {
  const root = document.querySelector('[data-module="slab-studio"]');
  if (!root) return;

  const stoneSelect = root.querySelector('[data-studio-stone]');
  const finishBtns = root.querySelectorAll('[data-studio-finish]');
  const layoutBtns = root.querySelectorAll('[data-studio-layout]');
  const thicknessBtns = root.querySelectorAll('[data-studio-thickness]');
  const areaInput = root.querySelector('[data-studio-area]');

  const viewport = root.querySelector('[data-studio-viewport]');
  const singleImg = root.querySelector('[data-studio-single]');
  const bookmatchWrap = root.querySelector('[data-studio-bookmatch]');
  const tiles = root.querySelectorAll('[data-studio-tile]');
  const badgeMain = root.querySelector('[data-studio-badge-main]');
  const badgeDim = root.querySelector('[data-studio-badge-dim]');

  const specFinish = root.querySelector('[data-spec-finish]');
  const specFinishNote = root.querySelector('[data-spec-finish-note]');
  const specDims = root.querySelector('[data-spec-dims]');
  const specDimsNote = root.querySelector('[data-spec-dims-note]');
  const specSlabs = root.querySelector('[data-spec-slabs]');
  const specSlabsNote = root.querySelector('[data-spec-slabs-note]');
  const specOrigin = root.querySelector('[data-spec-origin]');
  const specOriginNote = root.querySelector('[data-spec-origin-note]');

  const detailBtn = root.querySelector('[data-studio-open-detail]');
  const quoteBtn = root.querySelector('[data-studio-open-quote]');

  // Popular dropdown de pedras
  if (stoneSelect) {
    stoneSelect.innerHTML = STONES.map(
      (s) => `<option value="${s.id}">${s.name} (${s.origin})</option>`
    ).join('');
  }

  let currentStone = STONES[0];
  let currentFinish = 'polido';
  let currentLayout = 'single';
  let currentThickness = '20 mm';
  let currentArea = 32;

  function render() {
    const finishInfo = FINISHES[currentFinish];
    if (viewport) viewport.dataset.finish = currentFinish;

    if (singleImg) {
      singleImg.src = currentStone.image;
      singleImg.alt = `Simulação de ${currentStone.name} em acabamento ${finishInfo.label}`;
      singleImg.hidden = currentLayout !== 'single';
    }
    if (bookmatchWrap) {
      bookmatchWrap.hidden = currentLayout !== 'bookmatch';
    }
    tiles.forEach((tile) => {
      tile.src = currentStone.image;
      tile.alt = '';
    });

    if (badgeMain) {
      badgeMain.textContent = `${currentStone.name} · ${finishInfo.label}`;
    }
    if (badgeDim) {
      badgeDim.textContent =
        currentLayout === 'bookmatch'
          ? `Bookmatch 2×2 · ${currentThickness}`
          : `${currentStone.dimensions} · ${currentThickness}`;
    }

    if (specFinish) specFinish.textContent = `${finishInfo.label} (${finishInfo.gloss})`;
    if (specFinishNote) specFinishNote.textContent = finishInfo.tactile;

    if (specDims) specDims.textContent = currentStone.dimensions;
    if (specDimsNote) specDimsNote.textContent = `≈ ${currentStone.slabArea.toFixed(2).replace('.', ',')} m² por chapa · ${currentThickness}`;

    const safeArea = Math.max(1, Math.min(2000, Number(currentArea) || 1));
    const neededWithLoss = safeArea * 1.12;
    const slabsNeeded = Math.max(1, Math.ceil(neededWithLoss / currentStone.slabArea));
    const coveredArea = (slabsNeeded * currentStone.slabArea).toFixed(1).replace('.', ',');

    if (specSlabs) {
      specSlabs.textContent = slabsNeeded === 1 ? '1 chapa estimada' : `${slabsNeeded} chapas estimadas`;
    }
    if (specSlabsNote) {
      specSlabsNote.textContent = `Para ${safeArea} m² (+12% perda técnica · ${coveredArea} m² brutos)`;
    }

    if (specOrigin) specOrigin.textContent = currentStone.origin;
    if (specOriginNote) specOriginNote.textContent = `${currentStone.region} · ${currentStone.lot}`;
  }

  stoneSelect?.addEventListener('change', () => {
    currentStone = STONES.find((s) => s.id === stoneSelect.value) ?? STONES[0];
    render();
  });

  finishBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      finishBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentFinish = btn.dataset.studioFinish ?? 'polido';
      render();
    });
  });

  layoutBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      layoutBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentLayout = btn.dataset.studioLayout ?? 'single';
      render();
    });
  });

  thicknessBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      thicknessBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentThickness = btn.dataset.studioThickness ?? '20 mm';
      render();
    });
  });

  areaInput?.addEventListener('input', () => {
    const val = parseFloat(areaInput.value);
    if (!isNaN(val) && val > 0) {
      currentArea = val;
      render();
    }
  });

  detailBtn?.addEventListener('click', () => openStoneModal(currentStone.id));
  quoteBtn?.addEventListener('click', () => {
    openQuoteModal({
      stoneId: currentStone.id,
      area: currentArea,
      notes: `Acabamento ${FINISHES[currentFinish].label}, espessura ${currentThickness}, paginação ${
        currentLayout === 'bookmatch' ? 'Bookmatch' : 'Chapa Única'
      }.`
    });
  });

  render();
}

/* ----------------------------------------------------------
   9. STONE MODAL — Ficha técnica completa da chapa
---------------------------------------------------------- */
function createStoneModal(openQuoteModal) {
  const modal = document.querySelector('[data-stone-modal]');
  if (!modal) return () => {};

  const closeBtn = modal.querySelector('[data-stone-modal-close]');
  const barTitle = modal.querySelector('[data-modal-bar-title]');
  const barLot = modal.querySelector('[data-modal-bar-lot]');
  const viewport = modal.querySelector('[data-modal-viewport]');
  const singleImg = modal.querySelector('[data-modal-single]');
  const bookmatchWrap = modal.querySelector('[data-modal-bookmatch]');
  const tiles = modal.querySelectorAll('[data-modal-tile]');
  const layoutBtns = modal.querySelectorAll('[data-modal-layout]');
  const finishBtns = modal.querySelectorAll('[data-modal-finish]');

  const nameEl = modal.querySelector('[data-modal-name]');
  const descEl = modal.querySelector('[data-modal-desc]');
  const classEl = modal.querySelector('[data-modal-class]');
  const originEl = modal.querySelector('[data-modal-origin]');
  const dimsEl = modal.querySelector('[data-modal-dims]');
  const thickEl = modal.querySelector('[data-modal-thick]');
  const absEl = modal.querySelector('[data-modal-abs]');
  const mohsEl = modal.querySelector('[data-modal-mohs]');
  const stockEl = modal.querySelector('[data-modal-stock]');
  const appsEl = modal.querySelector('[data-modal-apps]');
  const quoteBtn = modal.querySelector('[data-modal-quote]');
  const prevBtn = modal.querySelector('[data-modal-prev]');
  const nextBtn = modal.querySelector('[data-modal-next]');

  let currentIndex = 0;
  let currentLayout = 'single';
  let currentFinish = 'polido';
  let returnFocus = null;

  function updateView() {
    const stone = STONES[currentIndex];
    if (!stone) return;

    if (barTitle) barTitle.textContent = stone.name;
    if (barLot) barLot.textContent = `${stone.lot} · ${stone.origin}`;
    if (viewport) viewport.dataset.finish = currentFinish;

    if (singleImg) {
      singleImg.src = stone.image;
      singleImg.alt = `Chapa de ${stone.name}`;
      singleImg.hidden = currentLayout !== 'single';
    }
    if (bookmatchWrap) {
      bookmatchWrap.hidden = currentLayout !== 'bookmatch';
    }
    tiles.forEach((tile) => {
      tile.src = stone.image;
      tile.alt = '';
    });

    if (nameEl) nameEl.textContent = stone.name;
    if (descEl) descEl.textContent = stone.description;
    if (classEl) classEl.textContent = stone.classification;
    if (originEl) originEl.textContent = `${stone.region}, ${stone.origin}`;
    if (dimsEl) dimsEl.textContent = `${stone.dimensions} (${stone.slabArea.toFixed(2).replace('.', ',')} m²)`;
    if (thickEl) thickEl.textContent = stone.thicknesses;
    if (absEl) absEl.textContent = stone.absorption;
    if (mohsEl) mohsEl.textContent = `${stone.mohs} Mohs · ${stone.density}`;
    if (stockEl) stockEl.textContent = `${stone.slabsInStock} chapas · ${stone.statusLabel}`;

    if (appsEl) {
      appsEl.innerHTML = stone.applications
        .map((app) => `<span class="stone-modal__chip">${app}</span>`)
        .join('');
    }
  }

  function open(stoneId) {
    const idx = STONES.findIndex((s) => s.id === stoneId);
    currentIndex = idx >= 0 ? idx : 0;
    currentLayout = 'single';
    currentFinish = 'polido';
    layoutBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.modalLayout === 'single'));
    finishBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.modalFinish === 'polido'));

    returnFocus = document.activeElement;
    updateView();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
    returnFocus?.focus();
  }

  layoutBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      layoutBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentLayout = btn.dataset.modalLayout ?? 'single';
      updateView();
    });
  });

  finishBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      finishBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentFinish = btn.dataset.modalFinish ?? 'polido';
      updateView();
    });
  });

  prevBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + STONES.length) % STONES.length;
    updateView();
  });

  nextBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % STONES.length;
    updateView();
  });

  quoteBtn?.addEventListener('click', () => {
    const stone = STONES[currentIndex];
    close();
    openQuoteModal({
      stoneId: stone.id,
      notes: `Interesse no ${stone.lot} (${FINISHES[currentFinish].label}, ${
        currentLayout === 'bookmatch' ? 'Bookmatch' : 'Chapa Única'
      }).`
    });
  });

  closeBtn?.addEventListener('click', close);

  document.addEventListener('keydown', (ev) => {
    if (modal.hidden) return;
    if (ev.key === 'Escape') close();
    if (ev.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % STONES.length;
      updateView();
    }
    if (ev.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + STONES.length) % STONES.length;
      updateView();
    }
  });

  return open;
}

/* ----------------------------------------------------------
   10. QUOTE MODAL — Solicitação de Orçamento / Visita / Amostras
---------------------------------------------------------- */
function createQuoteModal() {
  const modal = document.querySelector('[data-quote-modal]');
  if (!modal) return () => {};

  const closeBtn = modal.querySelector('[data-quote-close]');
  const form = modal.querySelector('[data-quote-form]');
  const successBox = modal.querySelector('[data-quote-success]');
  const summaryEl = modal.querySelector('[data-quote-summary]');
  const copyBtn = modal.querySelector('[data-quote-copy]');
  const resetBtn = modal.querySelector('[data-quote-reset]');

  const serviceField = form?.querySelector('[name="servico"]');
  const stoneField = form?.querySelector('[name="rocha"]');
  const areaField = form?.querySelector('[name="area"]');
  const notesField = form?.querySelector('[name="observacoes"]');

  if (stoneField) {
    stoneField.innerHTML =
      `<option value="A definir com consultor">A definir com consultor</option>` +
      STONES.map((s) => `<option value="${s.name} (${s.lot})">${s.name} — ${s.origin} (${s.lot})</option>`).join('');
  }

  let returnFocus = null;

  function open(prefill = {}) {
    returnFocus = document.activeElement;
    if (form) form.hidden = false;
    if (successBox) successBox.hidden = true;

    if (prefill.service && serviceField) serviceField.value = prefill.service;
    if (prefill.stoneId && stoneField) {
      const stone = STONES.find((s) => s.id === prefill.stoneId);
      if (stone) stoneField.value = `${stone.name} (${stone.lot})`;
    }
    if (prefill.area && areaField) areaField.value = String(prefill.area);
    if (prefill.notes && notesField) notesField.value = prefill.notes;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    form?.querySelector('[name="nome"]')?.focus();
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
    returnFocus?.focus();
  }

  closeBtn?.addEventListener('click', close);
  modal.addEventListener('click', (ev) => {
    if (ev.target === modal) close();
  });

  document.addEventListener('keydown', (ev) => {
    if (!modal.hidden && ev.key === 'Escape') close();
  });

  form?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const data = new FormData(form);
    const resumo = [
      `Marmoraria ST — Protocolo de Atendimento`,
      `Tipo: ${data.get('servico') || 'Cotação de Chapas'}`,
      `Perfil: ${data.get('perfil') || 'Não informado'}`,
      `Rocha: ${data.get('rocha') || 'A definir'}`,
      `Metragem estimada: ${data.get('area') ? `${data.get('area')} m²` : 'Sob consulta'}`,
      `Solicitante: ${data.get('nome')}`,
      `Contato: ${data.get('contato')}`,
      data.get('observacoes') ? `Observações: ${data.get('observacoes')}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    if (summaryEl) summaryEl.textContent = resumo;
    form.hidden = true;
    if (successBox) successBox.hidden = false;
  });

  copyBtn?.addEventListener('click', () => {
    if (!summaryEl) return;
    navigator.clipboard?.writeText(summaryEl.textContent ?? '').then(() => {
      const prev = copyBtn.textContent;
      copyBtn.textContent = 'Resumo copiado';
      setTimeout(() => (copyBtn.textContent = prev), 2000);
    });
  });

  resetBtn?.addEventListener('click', () => {
    form?.reset();
    if (form) form.hidden = false;
    if (successBox) successBox.hidden = true;
  });

  // Delegação global para qualquer botão/link [data-open-quote]
  document.addEventListener('click', (ev) => {
    const trigger = ev.target.closest('[data-open-quote]');
    if (!trigger) return;
    ev.preventDefault();
    open({
      service: trigger.dataset.quoteService,
      stoneId: trigger.dataset.quoteStone
    });
  });

  return open;
}

/* ----------------------------------------------------------
   11. ÍNDICE MINERAL (.font--overview clicável)
---------------------------------------------------------- */
function initStoneIndex(openStoneModal) {
  document.querySelectorAll('[data-index-stone]').forEach((row) => {
    row.addEventListener('click', () => openStoneModal(row.dataset.indexStone));
  });
}

/* ----------------------------------------------------------
   BOOTSTRAP
---------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHeroFit();
  initShowcase();
  initFade();
  initImgReveal();
  initFigSliders();
  initWaveScroll();
  initTextArrows();

  const openQuoteModal = createQuoteModal();
  const openStoneModal = createStoneModal(openQuoteModal);

  initCatalog(openStoneModal);
  initSlabStudio(openStoneModal, openQuoteModal);
  initStoneIndex(openStoneModal);
});
