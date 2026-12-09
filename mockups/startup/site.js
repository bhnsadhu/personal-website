(() => {
  const $ = (selector) => document.querySelector(selector);
  const theme = $('.theme-button');
  function syncTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const label = `Switch to ${dark ? 'light' : 'dark'} theme`;
    theme.setAttribute('aria-label', label);
    theme.title = label;
    theme.querySelector('svg').innerHTML = dark
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'
      : '<path d="M20 14.4A8.5 8.5 0 0 1 9.6 4a8.5 8.5 0 1 0 10.4 10.4Z"/>';
  }
  syncTheme();
  theme.addEventListener('click', () => {
    document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    $('meta[name="theme-color"]').content = document.documentElement.dataset.theme === 'dark' ? '#18181a' : '#f5f5f3';
    syncTheme();
    try { localStorage.setItem('bhanu-startup-theme', document.documentElement.dataset.theme); } catch {}
  });

  const menuButton = $('.menu-button');
  const menu = $('#mobile-navigation');
  function closeMenu() { menu.hidden = true; menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','Open navigation'); }
  menuButton.addEventListener('click', () => {
    const opening = menu.hidden;
    menu.hidden = !opening;
    menuButton.setAttribute('aria-expanded', String(opening));
    menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
  });
  menu.addEventListener('click', e => { if(e.target.closest('a')) closeMenu(); });
  document.addEventListener('click', e => { if(!e.target.closest('.navigation')) closeMenu(); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && !menu.hidden) { closeMenu(); menuButton.focus(); } });
  window.matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);

  function revealHash() {
    let target;
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
    if (!target) return;
    const panel = target.closest('.resume-panel, .personal-panel');
    if(panel?.hidden) document.getElementById(panel.getAttribute('aria-labelledby'))?.click();
    let ancestor = target;
    while(ancestor) { if(ancestor.tagName === 'DETAILS') ancestor.open = true; ancestor = ancestor.parentElement; }
    requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  }
  window.addEventListener('hashchange', revealHash);
  document.addEventListener('click', event => {
    if(event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if(!link) return;
    const destination = new URL(link.getAttribute('href'), location.href);
    if(destination.hash && destination.href === location.href) requestAnimationFrame(revealHash);
  });
  function connectTabs(selector) {
    const tabs = [...document.querySelectorAll(selector)];
    tabs.forEach((tab,index) => {
      tab.addEventListener('click', () => {
        tabs.forEach(other => {
          const selected = other === tab;
          other.setAttribute('aria-selected',String(selected));
          other.tabIndex = selected ? 0 : -1;
          document.getElementById(other.getAttribute('aria-controls')).hidden = !selected;
        });
      });
      tab.addEventListener('keydown', event => {
        const next = event.key === 'ArrowRight' ? (index+1)%tabs.length
          : event.key === 'ArrowLeft' ? (index+tabs.length-1)%tabs.length
          : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length-1 : null;
        if(next === null) return;
        event.preventDefault();tabs[next].focus();tabs[next].click();
      });
    });
  }
  connectTabs('.resume-tab');
  connectTabs('.personal-tab');
  if(location.hash) revealHash();

  const search = $('.search-dialog');
  const input = $('#site-search');
  const results = $('.search-results');
  const status = $('.search-status');
  let searchData;
  let request;
  async function renderSearch() {
    if (!searchData) {
      status.textContent = 'Loading the index…';
      request ??= fetch('/search.json').then(response => { if(!response.ok) throw Error(); return response.json(); });
      try { searchData = await request; } catch { request = null; status.textContent = 'Search couldn’t load. Try again, or use the navigation links.'; return; }
    }
    const query = input.value.trim().toLocaleLowerCase();
    const terms = query.split(/\s+/).filter(Boolean);
    const matches = searchData.filter(item => terms.length ? terms.every(term => `${item.name} ${item.text}`.toLocaleLowerCase().includes(term)) : item.type === 'Section').slice(0,20);
    results.replaceChildren(...matches.map(item => {
      const li = document.createElement('li');
      const link = document.createElement('a'); link.href = item.href;
      const label = document.createElement('span'); label.textContent = item.name;
      const type = document.createElement('small'); type.textContent = item.type;
      link.append(label,type); li.append(link); return li;
    }));
    status.textContent = terms.length ? matches.length ? `${matches.length} result${matches.length === 1 ? '' : 's'}` : `No results for “${input.value.trim()}”. Try a project, company, or skill.` : 'Jump to a section, or start typing.';
  }
  function openSearch() { closeMenu(); search.showModal(); input.focus(); renderSearch(); }
  $('.search-trigger').addEventListener('click', openSearch);
  input.addEventListener('input', renderSearch);
  search.addEventListener('keydown', event => {
    const items = [...results.querySelectorAll('a')];
    const current = items.indexOf(document.activeElement);
    if(event.key === 'ArrowDown' && items.length) { event.preventDefault(); items[(current+1)%items.length].focus(); }
    if(event.key === 'ArrowUp' && items.length) { event.preventDefault(); if(current <= 0) input.focus(); else items[current-1].focus(); }
  });
  results.addEventListener('click', e => { if(e.target.closest('a')) { search.close(); requestAnimationFrame(revealHash); } });
  document.addEventListener('keydown', e => {
    if((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if(search.open) search.close(); else openSearch(); }
  });
  for(const dialog of document.querySelectorAll('dialog')) {
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if(event.target !== dialog) return; const rect = dialog.getBoundingClientRect(); if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); });
  }

  const gallery = $('.gallery-dialog');
  const galleryImage = $('#gallery-image');
  let shots = [];
  let selected = 0;
  function showShot(index) {
    selected = (index + shots.length) % shots.length;
    const shot = shots[selected];
    galleryImage.src = shot.href;
    galleryImage.alt = shot.dataset.shotAlt || shot.querySelector('img')?.alt || '';
    $('#gallery-caption').textContent = shot.dataset.shotCaption || shot.querySelector('figcaption')?.textContent || 'Product screenshot';
    $('#gallery-count').textContent = `${selected+1} / ${shots.length}`;
    $('#gallery-previous').disabled = shots.length < 2;
    $('#gallery-next').disabled = shots.length < 2;
  }
  document.querySelectorAll('a[data-shot]').forEach(link => link.addEventListener('click', event => {
    if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    shots = [...document.querySelectorAll('a[data-shot]')].filter(item => item.dataset.shotGroup === link.dataset.shotGroup);
    showShot(shots.indexOf(link)); gallery.showModal();
  }));
  $('#gallery-previous').addEventListener('click', () => showShot(selected-1));
  $('#gallery-next').addEventListener('click', () => showShot(selected+1));
  gallery.addEventListener('keydown', event => { if(event.key === 'ArrowRight') {event.preventDefault();showShot(selected+1);} if(event.key === 'ArrowLeft') {event.preventDefault();showShot(selected-1);} });
  const back = $('.back-to-top');
  const observer = new IntersectionObserver(([entry]) => { back.hidden = entry.isIntersecting; }, {rootMargin:'100px 0px 0px'});
  observer.observe($('.navigation'));
})();
