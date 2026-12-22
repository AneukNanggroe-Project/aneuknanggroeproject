document.addEventListener('DOMContentLoaded', () => {
  // System-synced Theme (follows browser/OS prefers-color-scheme unless overridden)
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const mqLight = window.matchMedia('(prefers-color-scheme: light)');

  const sunIcon = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M14.13,14.13Q15,13.25 15,12T14.13,9.88T12,9T9.88,9.88T9,12t0.88,2.13T12,15t2.13-0.88ZM8.46,15.54Q7,14.08 7,12Q7,9.92 8.46,8.46T12,7t3.54,1.46T17,12t-1.46,3.54T12,17q-2.07,0-3.54-1.46ZM5,13H1V11H5v2Zm18,0H19V11h4v2ZM11,5V1h2V5H11Zm0,18V19h2v4H11ZM6.4,7.75L3.88,5.32L5.3,3.85l2.4,2.5L6.4,7.75Zm12.3,12.4l-2.42-2.52l1.32-1.38l2.52,2.43L18.7,20.15ZM16.25,6.4l2.43-2.52L20.15,5.3l-2.5,2.4l-1.4-1.3ZM3.85,18.7l2.53-2.43L7.75,17.6L5.33,20.13L3.85,18.7ZM12,12Z"/></svg>';
  const moonIcon = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M14,22q-2.05,0-3.88-0.79Q8.3,20.43 6.94,19.06Q5.58,17.7 4.79,15.88T4,11.99T4.79,8.11T6.94,4.94t3.19-2.15T14,2q1.35,0 2.63,0.35t2.38,1q-2.27,1.32-3.64,3.59T14,12t1.36,5.06T19,20.65q-1.1,0.65-2.38,1T14,22Zm0-2q0.28,0 0.53,0T15,19.95q-1.42-1.65-2.21-3.69Q12,14.23 12,12q0-2.23 0.79-4.26T15,4.05Q14.78,4 14.53,4T14,4Q10.68,4 8.34,6.34T6,12t2.34,5.66T14,20Zm-2-8Z"/></svg>';

  const applyTheme = (theme) => {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
      if (themeBtn) {
        themeBtn.innerHTML = '<span class="toggle-thumb">' + sunIcon + '</span>';
        themeBtn.setAttribute('aria-label', 'Beralih ke mode gelap');
        themeBtn.setAttribute('aria-pressed', 'false');
        themeBtn.setAttribute('title', 'Mode terang');
      }
    } else {
      root.removeAttribute('data-theme');
      if (themeBtn) {
        themeBtn.innerHTML = '<span class="toggle-thumb">' + moonIcon + '</span>';
        themeBtn.setAttribute('aria-label', 'Beralih ke mode terang');
        themeBtn.setAttribute('aria-pressed', 'true');
        themeBtn.setAttribute('title', 'Mode gelap');
      }
    }
  };

  const isFile = window.location.protocol === 'file:';

  const getSavedTheme = () => {
    if (isFile && typeof window.name === 'string' && window.name.startsWith('anp-theme:')) {
      const t = window.name.slice('anp-theme:'.length);
      if (t === 'light' || t === 'dark') return t;
    }
    try {
      const ls = localStorage.getItem('anp-v3-theme');
      if (ls === 'light' || ls === 'dark') return ls;
    } catch {}
    return null;
  };

  const saveTheme = (theme) => {
    if (isFile) window.name = 'anp-theme:' + theme;
    try { localStorage.setItem('anp-v3-theme', theme); } catch {}
  };

  const initialTheme = getSavedTheme() || (mqLight.matches ? 'light' : 'dark');
  applyTheme(initialTheme);

  mqLight.addEventListener('change', (e) => {
    if (!getSavedTheme()) {
      applyTheme(e.matches ? 'light' : 'dark');
    }
  });

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      saveTheme(next);
      applyTheme(next);
    });
  }

  // Mobile Staggered Hamburger Menu (auto-mounted on all pages)
  const topbar = document.querySelector('.topbar');
  const topbarInner = document.querySelector('.topbar-inner');
  if (topbar && topbarInner && themeBtn) {
    const burgerIcon = '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="9" height="2.6" rx="1.3"/><rect x="7.5" y="10.7" width="9" height="2.6" rx="1.3"/><rect x="12" y="16.4" width="9" height="2.6" rx="1.3"/></svg>';
    const closeIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';

    const controls = document.createElement('div');
    controls.className = 'topbar-controls';
    themeBtn.parentNode.insertBefore(controls, themeBtn);
    controls.appendChild(themeBtn);

    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'menu-toggle';
    menuBtn.setAttribute('aria-label', 'Buka menu navigasi');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.innerHTML = burgerIcon;
    controls.appendChild(menuBtn);

    const setMenuOpen = (open) => {
      topbar.classList.toggle('menu-open', open);
      document.body.classList.toggle('menu-locked', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      menuBtn.innerHTML = open ? closeIcon : burgerIcon;
    };

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(!topbar.classList.contains('menu-open'));
    });

    document.addEventListener('click', (e) => {
      if (topbar.classList.contains('menu-open') && !topbar.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && topbar.classList.contains('menu-open')) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });

    topbar.querySelectorAll('nav a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // Back-to-Top Button (appears after scrolling down)
  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', 'Kembali ke atas');
  topBtn.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>';
  document.body.appendChild(topBtn);

  const onScroll = () => {
    topBtn.classList.toggle('visible', window.scrollY > 240);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Pill Project Switcher Tabs + Synced Screenshot Sets
  const pillTabs = document.querySelectorAll('.pill-tab[data-tab]');
  const tabPanels = document.querySelectorAll('.release-tab-panel');
  const shotSets = document.querySelectorAll('.shot-dots[data-shot-set]');
  const phoneImg = document.getElementById('showcaseImg');
  const phoneFrame = document.getElementById('showcaseFrame');
  const visualLabel = document.getElementById('deviceVisualLabel');

  const setPreviewImage = (src, alt) => {
    if (!phoneImg || !phoneFrame || !src) return;
    phoneImg.style.opacity = '0.35';
    setTimeout(() => {
      phoneImg.src = src;
      if (alt) phoneImg.alt = alt;
      phoneFrame.dataset.lightbox = src;
      phoneImg.style.opacity = '1';
    }, 110);
  };

  if (pillTabs.length && tabPanels.length) {
    pillTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        pillTabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tabPanels.forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        const panel = document.getElementById(target);
        if (panel) panel.classList.add('active');

        // Switch screenshot set if present for this tab
        if (shotSets.length) {
          const targetSet = tab.dataset.shots;
          let matchedSet = null;
          shotSets.forEach((s) => {
            const match = s.dataset.shotSet === targetSet;
            s.style.display = match ? 'flex' : 'none';
            if (match) matchedSet = s;
          });
          if (matchedSet) {
            const firstChip = matchedSet.querySelector('.shot-chip');
            matchedSet.querySelectorAll('.shot-chip').forEach((c) => c.classList.remove('active'));
            if (firstChip) {
              firstChip.classList.add('active');
              setPreviewImage(firstChip.dataset.src, firstChip.dataset.alt);
            }
          }
          if (visualLabel && tab.dataset.label) {
            visualLabel.innerHTML = tab.dataset.label;
          }
        }
      });
    });
  }

  // Directional Crimson Hover Glow on Screenshots
  document.querySelectorAll('.phone-screen').forEach((screen) => {
    const updateGlow = (e) => {
      const rect = screen.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      screen.style.setProperty('--glow-x', `${x.toFixed(1)}%`);
      screen.style.setProperty('--glow-y', `${y.toFixed(1)}%`);
    };
    screen.addEventListener('pointerenter', updateGlow);
    screen.addEventListener('pointermove', updateGlow);
  });

  // Screenshot switcher chips
  document.querySelectorAll('.shot-chip[data-src]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const parent = chip.closest('.shot-dots');
      if (parent) parent.querySelectorAll('.shot-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      setPreviewImage(chip.dataset.src, chip.dataset.alt);
    });
  });

  // Copy MD5 with toast
  const toast = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
  };

  document.querySelectorAll('[data-copy-md5]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const md5 = btn.dataset.copyMd5;
      try {
        await navigator.clipboard.writeText(md5);
      } catch {
        const tmp = document.createElement('input');
        tmp.value = md5;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      showToast('MD5 disalin: ' + md5.slice(0, 10) + '...');
    });
  });

  // Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbClose = document.getElementById('lightboxClose');
  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      if (!lb || !lbImg) return;
      lbImg.src = el.dataset.lightbox;
      lb.classList.add('open');
    });
  });
  const closeLb = () => {
    if (!lb) return;
    lb.classList.remove('open');
    if (lbImg) lbImg.src = '';
  };
  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });
});
