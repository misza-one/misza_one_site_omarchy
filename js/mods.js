// /mods: language, colours, the workspaces in the bar, the deck and the picture viewer.
(function (global) {
    'use strict';

    const { TEXT, LANGS, pick, keep } = global.ModsText;
    const $ = (id) => document.getElementById(id);

    // -------------------------------------------------------------- language

    const nodes = [...document.querySelectorAll('[data-t]')];
    const labels = [...document.querySelectorAll('[data-t-label]')];
    const english = { title: document.title };
    for (const n of nodes) english[n.dataset.t] = n.textContent;
    for (const n of labels) english[n.dataset.tLabel] = n.getAttribute('aria-label');

    let lang = 'en';

    function speak(next) {
        lang = LANGS.includes(next) ? next : 'en';
        const table = Object.assign({}, english, TEXT[lang]);
        document.documentElement.lang = lang;
        document.title = table.title;
        for (const n of nodes) n.textContent = table[n.dataset.t];
        for (const n of labels) n.setAttribute('aria-label', table[n.dataset.tLabel]);
        for (const b of document.querySelectorAll('[data-lang]')) {
            b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
        }
        nameKeys();
        if ($('viewer').open) show(at);
    }

    for (const b of document.querySelectorAll('[data-lang]')) {
        b.addEventListener('click', () => {
            speak(b.dataset.lang);
            keep(lang);
            const url = new URL(location.href);
            url.searchParams.set('lang', lang);
            history.replaceState(null, '', url);
        });
    }

    // --------------------------------------------------------------- colours

    const theme = $('theme');
    global.Themes.load();
    for (const t of global.Themes.all()) theme.add(new Option(t.label, t.id));
    theme.value = global.Themes.current();
    theme.addEventListener('change', () => global.Themes.set(theme.value));

    // ------------------------------------------------------------ workspaces

    const spaces = [...document.querySelectorAll('.space')];
    const tabs = [...document.querySelectorAll('[data-space]')];

    function here(id) {
        for (const t of tabs) {
            if (t.dataset.space === id) t.setAttribute('aria-current', 'true');
            else t.removeAttribute('aria-current');
        }
        $('here').textContent = $(id).dataset.name;
    }

    const seen = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) here(e.target.id);
    }, { rootMargin: '-45% 0px -54% 0px' });
    for (const s of spaces) seen.observe(s);
    here('top');

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || $('viewer').open || e.target.closest('select, input')) return;
        const number = /^Digit([1-9])$/.exec(e.code);
        const space = number && spaces[number[1] - 1];
        if (!space) return;
        e.preventDefault();
        space.scrollIntoView();
    });

    // ------------------------------------------------------------------ deck

    const seats = [...document.querySelectorAll('[data-seat]')];
    const keys = $('deckKeys');

    function nameKeys() {
        const now = seats.find((s) => s.getAttribute('aria-pressed') === 'true');
        keys.alt = 'Stream Deck: ' + now.textContent;
    }

    for (const seat of seats) {
        seat.addEventListener('click', () => {
            for (const s of seats) s.setAttribute('aria-pressed', String(s === seat));
            keys.src = '/img/mods/deck-' + seat.dataset.seat + '.webp';
            nameKeys();
        });
        seat.addEventListener('pointerenter', () => {
            new Image().src = '/img/mods/deck-' + seat.dataset.seat + '.webp';
        }, { once: true });
    }

    // --------------------------------------------------------------- pictures

    const shots = [...document.querySelectorAll('.shot')];
    const viewer = $('viewer');
    let at = 0;

    function show(n) {
        at = (n + shots.length) % shots.length;
        $('viewerImage').src = shots[at].querySelector('img').src;
        const title = shots[at].querySelector('.window-title').textContent;
        $('viewerImage').alt = title;
        $('viewerTitle').textContent = title;
    }

    shots.forEach((shot, n) => {
        const button = shot.querySelector('.shot-open');
        const title = shot.querySelector('.window-title');
        title.id = 'shot' + n;
        button.setAttribute('aria-labelledby', title.id);
        button.addEventListener('click', () => { show(n); viewer.showModal(); });
    });
    $('viewerPrev').addEventListener('click', () => show(at - 1));
    $('viewerNext').addEventListener('click', () => show(at + 1));
    $('viewerClose').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') show(at - 1);
        else if (e.key === 'ArrowRight') show(at + 1);
    });

    // ----------------------------------------------------------------- clips

    // One film at a time. A browser goes on fetching a film that is only paused, and all of them share one connection: after
    // three large ones the next would wait ten seconds. So the others let go of theirs, and later go on where they were.
    const films = [...document.querySelectorAll('video')];
    for (const film of films) {
        film.addEventListener('play', () => {
            for (const other of films) {
                if (other === film || !(other.readyState || other.networkState === other.NETWORK_LOADING)) continue;
                const time = other.ended ? 0 : other.currentTime;
                other.pause();
                other.load();
                if (time) other.addEventListener('loadedmetadata', () => { other.currentTime = time; }, { once: true });
            }
        });
    }

    // ---------------------------------------------------------------- footer

    for (const s of global.SITE_DATA.social) {
        const a = document.createElement('a');
        a.href = s.url;
        a.rel = 'noopener';
        a.textContent = s.platform;
        $('footLinks').append(a);
    }

    speak(pick());
})(window);
