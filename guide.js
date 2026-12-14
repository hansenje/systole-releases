// User guide page behaviour (every page; search is search.js).
//  - On a narrow window the sidebar is a drawer, opened by the ☰ button.
//  - The sidebar starts scrolled so the current page is in view.
//  - In the current page's section list, the section being read is highlighted.
(function () {
    'use strict';

    const sidebar = document.getElementById('sidebar');
    const toggle = document.querySelector('.nav-toggle');
    if (!sidebar) return;

    function setOpen(open) {
        document.body.classList.toggle('nav-open', open);
        if (toggle) toggle.setAttribute('aria-expanded', String(open));
    }
    if (toggle) toggle.addEventListener('click', () => setOpen(!document.body.classList.contains('nav-open')));
    sidebar.addEventListener('click', ev => {
        if (ev.target instanceof Element && ev.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape') setOpen(false); });

    const current = sidebar.querySelector('.nav-page.current');
    if (current) {
        const top = current.offsetTop - sidebar.clientHeight / 3;
        if (top > 0) sidebar.scrollTop = top;
    }

    // Section highlight: the last section heading above the top third of the window.
    const links = [...sidebar.querySelectorAll('.nav-sections a[href^="#"]')];
    const targets = links.map(a => document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))));
    if (!links.length) return;
    let ticking = false;
    function update() {
        ticking = false;
        const line = window.innerHeight / 3;
        let at = -1;
        targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top <= line) at = i; });
        links.forEach((a, i) => a.classList.toggle('active', i === at));
    }
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
})();
