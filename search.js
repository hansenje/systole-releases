// User guide search. Puts a search box in the sidebar of every page (#guide-search-mount), searching the section index
// built by build-search-index.mjs (window.GUIDE_SEARCH_INDEX, loaded just before this file).
//
// Every word typed must appear in a section for it to match; headings outrank body text.
// Choosing a result opens that section with ?q= so the page highlights the words on arrival.
// Results are built with DOM nodes and textContent only — no index text reaches innerHTML.
// Press "/" anywhere to jump to the box.
(function () {
    'use strict';
    const INDEX = window.GUIDE_SEARCH_INDEX || [];
    const MAX_RESULTS = 12;

    // Case- and accent-insensitive, length-preserving where it matters (ASCII + Latin accents).
    const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const terms = q => fold(q).split(/\s+/).filter(Boolean);

    const prepared = INDEX.map(e => ({
        e,
        heading: fold(e.heading),
        pageTitle: fold(e.pageTitle),
        text: fold(e.text),
    }));

    function count(hay, t) {
        let n = 0, i = hay.indexOf(t);
        while (i !== -1 && n < 20) { n++; i = hay.indexOf(t, i + t.length); }
        return n;
    }

    function search(q) {
        const ts = terms(q);
        if (!ts.length) return [];
        const hits = [];
        for (const p of prepared) {
            let score = 0;
            let all = true;
            for (const t of ts) {
                const h = count(p.heading, t), b = count(p.text, t), pt = count(p.pageTitle, t);
                if (!h && !b) { all = false; break; }
                score += h * 12 + pt * 2 + Math.min(b, 8);
            }
            if (!all) continue;
            if (p.heading.includes(fold(q.trim()))) score += 20;   // whole phrase in heading
            hits.push({ e: p.e, score, text: p.text });
        }
        hits.sort((a, b) => b.score - a.score);
        return hits.slice(0, MAX_RESULTS);
    }

    /** Append `str` to `parent`, wrapping occurrences of any term in <mark>. */
    function appendHighlighted(parent, str, ts) {
        const f = fold(str);
        let i = 0;
        while (i < str.length) {
            let best = -1, len = 0;
            for (const t of ts) {
                const j = f.indexOf(t, i);
                if (j !== -1 && (best === -1 || j < best)) { best = j; len = t.length; }
            }
            if (best === -1) { parent.append(str.slice(i)); break; }
            if (best > i) parent.append(str.slice(i, best));
            const m = document.createElement('mark');
            m.textContent = str.slice(best, best + len);
            parent.append(m);
            i = best + len;
        }
    }

    function snippet(text, folded, ts) {
        let at = -1;
        for (const t of ts) { const j = folded.indexOf(t); if (j !== -1 && (at === -1 || j < at)) at = j; }
        if (at === -1) return text.slice(0, 140) + (text.length > 140 ? '…' : '');
        const start = Math.max(0, at - 50);
        const end = Math.min(text.length, at + 110);
        return (start ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '');
    }

    function hrefFor(e, q) {
        return e.page + '?q=' + encodeURIComponent(q.trim()) + (e.anchor ? '#' + e.anchor : '');
    }

    // ── UI ──────────────────────────────────────────────────────────────
    const box = document.createElement('div');
    box.className = 'guide-search';
    box.setAttribute('role', 'search');

    const input = document.createElement('input');
    input.type = 'search';
    input.placeholder = 'Search the guide';
    input.setAttribute('aria-label', 'Search the user guide');
    input.setAttribute('aria-controls', 'guide-search-results');
    input.setAttribute('aria-expanded', 'false');
    input.autocomplete = 'off';
    input.spellcheck = false;

    const list = document.createElement('ul');
    list.id = 'guide-search-results';
    list.className = 'guide-search-results';
    list.setAttribute('role', 'listbox');
    list.hidden = true;

    box.append(input, list);
    const mount = document.getElementById('guide-search-mount');
    if (mount) mount.append(box); else document.body.prepend(box);

    let results = [];
    let active = -1;

    function setActive(i) {
        const items = list.children;
        if (active >= 0 && items[active]) items[active].classList.remove('active');
        active = i;
        if (active >= 0 && items[active]) {
            items[active].classList.add('active');
            items[active].scrollIntoView({ block: 'nearest' });
        }
    }

    function render() {
        const q = input.value;
        results = search(q);
        list.replaceChildren();
        active = -1;
        if (!q.trim()) { list.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
        const ts = terms(q);
        if (!results.length) {
            const li = document.createElement('li');
            li.className = 'empty';
            li.textContent = 'No matches.';
            list.append(li);
        }
        results.forEach((r, i) => {
            const li = document.createElement('li');
            li.setAttribute('role', 'option');
            const a = document.createElement('a');
            a.href = hrefFor(r.e, q);
            const where = document.createElement('span');
            where.className = 'where';
            where.textContent = r.e.level === 1 ? r.e.pageTitle : r.e.pageTitle + ' › ';
            if (r.e.level !== 1) {
                const h = document.createElement('strong');
                appendHighlighted(h, r.e.heading, ts);
                where.append(h);
            }
            const snip = document.createElement('span');
            snip.className = 'snippet';
            appendHighlighted(snip, snippet(r.e.text, r.text, ts), ts);
            a.append(where, snip);
            a.addEventListener('mouseenter', () => setActive(i));
            li.append(a);
            list.append(li);
        });
        list.hidden = false;
        input.setAttribute('aria-expanded', 'true');
    }

    input.addEventListener('input', render);
    input.addEventListener('focus', () => { if (input.value.trim()) render(); });
    input.addEventListener('keydown', ev => {
        if (ev.key === 'ArrowDown' && results.length) { ev.preventDefault(); setActive((active + 1) % results.length); }
        else if (ev.key === 'ArrowUp' && results.length) { ev.preventDefault(); setActive((active - 1 + results.length) % results.length); }
        else if (ev.key === 'Enter' && results.length) { ev.preventDefault(); window.location.href = hrefFor(results[Math.max(active, 0)].e, input.value); }
        else if (ev.key === 'Escape') { input.value = ''; render(); input.blur(); }
    });
    document.addEventListener('click', ev => {
        if (!box.contains(ev.target)) { list.hidden = true; input.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', ev => {
        const t = ev.target;
        const typing = t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
        if (ev.key === '/' && !typing && !ev.metaKey && !ev.ctrlKey && !ev.altKey) { ev.preventDefault(); input.focus(); input.select(); }
    });

    // ── Arrived from a result: highlight the words on the page ─────────────
    let q = '';
    try { q = new URLSearchParams(window.location.search).get('q') || ''; } catch { /* no query */ }
    const ts = terms(q);
    if (ts.length) {
        input.value = q;
        const walker = document.createTreeWalker(document.getElementById('content') || document.body, NodeFilter.SHOW_TEXT, {
            acceptNode: n => (box.contains(n) || n.parentElement.closest('script, style, header, mark'))
                ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
        });
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        let first = null;
        for (const n of nodes) {
            const f = fold(n.nodeValue);
            if (!ts.some(t => f.includes(t)) || fold(n.nodeValue).length !== n.nodeValue.length) continue;
            const frag = document.createDocumentFragment();
            appendHighlighted(frag, n.nodeValue, ts);
            frag.querySelectorAll('mark').forEach(m => m.classList.add('guide-hit'));
            first = first || frag.querySelector('mark');
            n.replaceWith(frag);
        }
        // With no anchor, bring the first hit into view.
        if (!window.location.hash && first) first.scrollIntoView({ block: 'center' });
    }
})();
