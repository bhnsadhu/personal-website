(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const themeButton = document.querySelector('.theme-button');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  themeButton.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const label = `Switch to ${dark ? 'light' : 'dark'} theme`;
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
    themeMeta.content = dark ? '#141218' : '#f6f5f8';
    themeButton.querySelector('svg').innerHTML = dark
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'
      : '<path d="M20 14.4A8.5 8.5 0 0 1 9.6 4a8.5 8.5 0 1 0 10.4 10.4Z"/>';
  });

  const previews = [
    ['Cambio', 'Multiplayer card game'],
    ['Accord', 'Fragrance discovery'],
    ['ScentLens', 'Fragrance recognition'],
  ];
  const windows = [...document.querySelectorAll('[data-stage]')];
  const previewButtons = [...document.querySelectorAll('[data-preview]')];
  previewButtons.forEach((button) => button.addEventListener('click', (event) => {
    const current = Number(button.dataset.preview);
    previewButtons.forEach((control, i) => control.setAttribute('aria-pressed', String(i === current)));
    windows.forEach((screen, i) => {
      const position = (i - current + windows.length) % windows.length;
      if (event.detail === 0) screen.style.transition = 'none';
      screen.className = `product-window ${['is-front', 'is-behind-top', 'is-behind-bottom'][position]}`;
    });
    if (event.detail === 0) requestAnimationFrame(() => requestAnimationFrame(() => windows.forEach((screen) => screen.style.removeProperty('transition'))));
    document.querySelector('#showcase-name').textContent = previews[current][0];
    document.querySelector('#showcase-description').textContent = previews[current][1];
  }));

  const projects = {
    cambio: {
      title: 'Cambio',
      summary: 'A multiplayer memory card game with private rooms and live play.',
      proof: '140+ rounds played to the finish.',
      image: '../../public/cambio/home.jpg',
      alt: 'Cambio home page with options to create or join a room.',
      demo: 'https://cambio.bhanusadhu.com',
      repo: 'https://github.com/bhnsadhu/cambio',
    },
    accord: {
      title: 'Accord',
      summary: 'Identify fragrance bottles, explore notes, and get recommendations.',
      proof: 'Bottle recognition powered by ScentLens.',
      image: '../../public/accord/fragrance.jpg',
      alt: 'An Accord fragrance profile with notes, bottle details, and discovery tools.',
      demo: 'https://accord.bhanusadhu.com',
      repo: 'https://github.com/bhnsadhu/accord',
    },
    scentlens: {
      title: 'ScentLens',
      summary: 'Recognizes fragrances from bottle photos. Powers Accord’s scanner.',
      proof: 'Searches across 24,642 fragrances.',
      image: '../../public/scentlens/result.jpg',
      alt: 'ScentLens recognition result with a bottle photograph and matching fragrance.',
      demo: 'https://scentlens.bhanusadhu.com',
      repo: 'https://github.com/bhnsadhu/scent-lens',
    },
    dishwise: {
      title: 'Dishwise',
      summary: 'Scans restaurant menus and ranks dishes for your taste, with reasons for each score.',
      proof: 'Menu photos are read on your device.',
      image: '../../public/dishwise/menu.jpg',
      alt: 'A Dishwise menu ranked for a taste profile, with explanations for each recommendation.',
      demo: 'https://dishwise.bhanusadhu.com',
      repo: 'https://github.com/bhnsadhu/dishwise',
    },
    replay: {
      title: 'Replay',
      summary: 'A multiplayer music quiz. One screen plays the song; each phone is a buzzer.',
      proof: 'Party rooms, remote play, and solo rounds.',
      image: '../../public/replay/round.jpg',
      alt: 'Replay in a round, showing a waveform, four answers, and a timer.',
      demo: 'https://replay.bhanusadhu.com',
      repo: 'https://github.com/bhnsadhu/replay',
    },
  };
  const projectButtons = [...document.querySelectorAll('[data-project]')];
  const projectImage = document.querySelector('#project-image');
  const projectFeature = document.querySelector('#project-feature');
  projectButtons.forEach((button) => button.addEventListener('click', (event) => {
    const key = button.dataset.project;
    const project = projects[key];
    projectButtons.forEach((control) => control.setAttribute('aria-pressed', String(control === button)));
    document.querySelector('#project-heading').replaceChildren(...project.title.split('\n').flatMap((line, i) => i ? [document.createElement('br'), document.createTextNode(line)] : [document.createTextNode(line)]));
    document.querySelector('#project-summary').textContent = project.summary;
    document.querySelector('#project-proof').textContent = project.proof;
    document.querySelector('#project-demo').href = project.demo;
    document.querySelector('#project-repo').href = project.repo;
    document.querySelector('#project-case').href = `https://bhanusadhu.com/projects/${key}`;
    projectImage.src = project.image;
    projectImage.alt = project.alt;
    projectFeature.dataset.projectTheme = key;
    projectImage.getAnimations().forEach((animation) => animation.cancel());
    if (!reducedMotion.matches && event.detail !== 0) {
      projectImage.animate([{opacity: .35}, {opacity: 1}], {duration: 250, easing: 'cubic-bezier(.23,1,.32,1)'});
    }
  }));

  // Every control remains in normal Tab order; arrows also move within each group.
  for (const buttons of [previewButtons, projectButtons]) {
    buttons.forEach((button, i) => button.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (i + 1) % buttons.length;
      else if (event.key === 'ArrowLeft') next = (i + buttons.length - 1) % buttons.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = buttons.length - 1;
      else return;
      event.preventDefault();
      buttons[next].focus();
      buttons[next].click();
    }));
  }

  const resumeTabs = [...document.querySelectorAll('.resume-tab')];
  resumeTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      resumeTabs.forEach((other) => {
        const selected = other === tab;
        other.setAttribute('aria-selected', String(selected));
        other.tabIndex = selected ? 0 : -1;
        document.getElementById(other.getAttribute('aria-controls')).hidden = !selected;
      });
    });
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % resumeTabs.length;
      else if (event.key === 'ArrowLeft') next = (index + resumeTabs.length - 1) % resumeTabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = resumeTabs.length - 1;
      else return;
      event.preventDefault();
      resumeTabs[next].focus();
      resumeTabs[next].click();
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({isIntersecting, target}) => {
        if (!isIntersecting) return;
        if (!reducedMotion.matches) target.classList.add('is-revealing');
        observer.unobserve(target);
      });
    }, {threshold: .1});
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  }
})();
