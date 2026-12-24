// Event photos and videos on a blog page (Blogs & Events).
// A blog can carry media: [{ type: 'photo' | 'video', url, caption, size: 'full' | 'half' | 'third' | 'tall', top }]
// and mediaSidebar (false = keep the courses in the sidebar). Blogs without media look exactly as before.
// - Slider under the cover: the items marked top. Swipe on phones, arrow buttons on computers and TVs.
// - Gallery under the text: every item, in the size chosen in Blog Admin.
// - Sidebar box on wide screens, in place of the courses (phones keep the courses under the blog).
// - Photos open full screen (swipe, arrow keys and TV remote arrows move between them).
// - Videos play where they are: a Bunny link or ID plays in Bunny's player, an .mp4 link in the browser's player.

const BUNNY_LIBRARY = '775402';
const BUNNY_CDN = 'vz-0167fe79-908.b-cdn.net'; // thumbnails of the library above
const GUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A Bunny video from a link (embed, play or CDN link) or a bare video ID. Null when it is not one. */
export function parseBunny(text) {
    const s = String(text || '').trim();
    if (GUID.test(s)) return { lib: BUNNY_LIBRARY, id: s.toLowerCase() };
    let u;
    try { u = new URL(s); } catch { return null; }
    if (u.protocol !== 'https:') return null;
    const parts = u.pathname.split('/').filter(Boolean);
    if (['iframe.mediadelivery.net', 'player.mediadelivery.net', 'video.bunnycdn.com'].includes(u.hostname)) {
        const at = parts.findIndex((p) => p === 'embed' || p === 'play');
        const lib = parts[at + 1], id = parts[at + 2];
        if (at >= 0 && /^\d+$/.test(lib || '') && GUID.test(id || '')) return { lib, id: id.toLowerCase() };
        return null;
    }
    if (u.hostname === BUNNY_CDN && GUID.test(parts[0] || '')) return { lib: BUNNY_LIBRARY, id: parts[0].toLowerCase() };
    return null;
}

export const bunnyEmbedUrl = ({ lib, id }) => `https://iframe.mediadelivery.net/embed/${lib}/${id}`;

// Only https links (or the site's own /images/...) reach the page
const safeUrl = (u) => {
    const s = String(u || '').trim();
    if (/^\/[^/\\]/.test(s)) return s;
    try { return new URL(s).protocol === 'https:' ? s : ''; } catch { return ''; }
};

/** The blog's media that can be shown, each with its place in the list. */
export function mediaItems(blog) {
    if (!blog || !Array.isArray(blog.media)) return [];
    return blog.media.map((m, i) => {
        if (!m || typeof m !== 'object') return null;
        const size = ['full', 'half', 'third', 'tall'].includes(m.size) ? m.size : 'half';
        const base = { i, caption: String(m.caption || '').slice(0, 300), size, top: !!m.top };
        if (m.type === 'video') {
            const bunny = parseBunny(m.url);
            if (bunny) return { ...base, type: 'video', bunny };
            const url = safeUrl(m.url);
            return url ? { ...base, type: 'video', url } : null;
        }
        const url = safeUrl(m.url);
        return url ? { ...base, type: 'photo', url } : null;
    }).filter(Boolean);
}

const playIcon = '<span class="erm-play-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>';

function photoHtml(m, title) {
    const alt = m.caption || title || 'Event photo';
    return `<button type="button" class="erm-photo" data-erm-open="${m.i}" aria-label="Open photo: ${esc(alt)}">
                <img src="${esc(m.url)}" alt="${esc(alt)}" loading="lazy" decoding="async">
            </button>`;
}

function videoHtml(m, title) {
    const label = m.caption || title || 'Event video';
    if (m.bunny) {
        const thumb = m.bunny.lib === BUNNY_LIBRARY ? `<img class="erm-thumb" src="https://${BUNNY_CDN}/${m.bunny.id}/thumbnail.jpg" alt="" loading="lazy" decoding="async">` : '';
        return `<div class="erm-video" data-erm-video="${m.i}">
                    <button type="button" class="erm-play" data-erm-play="${m.i}" aria-label="Play video: ${esc(label)}">${thumb}${playIcon}</button>
                </div>`;
    }
    // #t=0.1 shows the first frame on iPhones before play
    return `<div class="erm-video" data-erm-video="${m.i}">
                <video src="${esc(m.url)}#t=0.1" controls playsinline preload="metadata" aria-label="${esc(label)}"></video>
            </div>`;
}

const itemHtml = (m, title) => (m.type === 'video' ? videoHtml(m, title) : photoHtml(m, title));
const captionHtml = (m) => (m.caption ? `<figcaption class="erm-caption">${esc(m.caption)}</figcaption>` : '');

/** Slider under the cover: the items marked "top". Empty when there are none. */
export function mediaTopHtml(blog) {
    ensureStyle();
    const items = mediaItems(blog).filter((m) => m.top);
    if (!items.length) return '';
    return `
        <section class="erm-root erm-top" aria-label="Event highlights">
            <div class="erm-track" tabindex="0" aria-label="Event highlights, scroll sideways">
                ${items.map((m) => `<figure class="erm-slide${m.size === 'tall' ? ' erm-slide-tall' : ''}">${itemHtml(m, blog.title)}${captionHtml(m)}</figure>`).join('')}
            </div>
            ${items.length > 1 ? `
            <button type="button" class="erm-nav erm-prev" data-erm-scroll="-1" aria-label="Previous" hidden>&#8249;</button>
            <button type="button" class="erm-nav erm-next" data-erm-scroll="1" aria-label="Next">&#8250;</button>` : ''}
        </section>`;
}

/** Gallery under the text: every item in its chosen size. Empty when the blog has no media. */
export function mediaGalleryHtml(blog) {
    ensureStyle();
    const items = mediaItems(blog);
    if (!items.length) return '';
    return `
        <section class="erm-root erm-gallery" id="erm-gallery" aria-labelledby="erm-gallery-title">
            <h2 class="erm-heading" id="erm-gallery-title">Photos &amp; Videos</h2>
            <div class="erm-grid">
                ${items.map((m) => `<figure class="erm-cell erm-is-${m.type} erm-size-${m.size}">${itemHtml(m, blog.title)}${captionHtml(m)}</figure>`).join('')}
            </div>
        </section>`;
}

/** Sidebar box (wide screens) in place of the courses. Empty when there is no media or Blog Admin keeps the courses. */
export function mediaSidebarHtml(blog) {
    ensureStyle();
    const items = mediaItems(blog);
    if (!items.length || blog.mediaSidebar === false) return '';
    const shown = items.slice(0, 6);
    const more = items.length - shown.length;
    return `
        <div class="pw-sidebar-widget erm-root erm-side">
            <div class="pw-sidebar-widget-header">
                <h3>Photos &amp; Videos</h3>
                <button type="button" class="pw-see-all erm-see-all" data-erm-gallery="1">See all &rarr;</button>
            </div>
            <div class="erm-side-grid">
                ${shown.map((m) => m.type === 'photo'
                    ? photoHtml(m, blog.title)
                    : `<button type="button" class="erm-side-video" data-erm-goto="${m.i}" aria-label="Play video: ${esc(m.caption || blog.title || 'Event video')}">
                           ${m.bunny && m.bunny.lib === BUNNY_LIBRARY ? `<img class="erm-thumb" src="https://${BUNNY_CDN}/${m.bunny.id}/thumbnail.jpg" alt="" loading="lazy" decoding="async">` : ''}${playIcon}
                       </button>`).join('')}
            </div>
            ${more > 0 ? `<button type="button" class="erm-more" data-erm-gallery="1">+${more} more in the gallery</button>` : ''}
        </div>`;
}

// ---- Behaviour: one listener per box, for whichever blog is open now ----
let current = { blog: null, photos: [] };
const wired = new WeakSet();
const playing = new Map(); // Bunny box → its play button, to put back when another video starts
// The slider arrows follow the slider's width: right when the blog becomes visible and when the screen turns or resizes
const sizes = typeof ResizeObserver !== 'undefined' ? new ResizeObserver((list) => list.forEach((e) => updateNav(e.target))) : null;

/** Call after the blog's HTML is on the page. roots: the elements holding the slider, gallery and sidebar box. */
export function initBlogMedia(blog, roots) {
    stopBlogMedia();
    current = { blog, photos: mediaItems(blog).filter((m) => m.type === 'photo') };
    for (const root of roots) {
        if (!root) continue;
        root.querySelectorAll('img.erm-thumb').forEach((img) => img.addEventListener('error', () => img.remove(), { once: true }));
        root.querySelectorAll('.erm-track').forEach((t) => { updateNav(t); sizes?.observe(t); });
        if (wired.has(root)) continue;
        wired.add(root);
        root.addEventListener('click', onClick);
        root.addEventListener('play', onVideoPlay, true); // a browser video started: pause the rest
        root.addEventListener('scroll', (e) => { if (e.target.classList?.contains('erm-track')) updateNav(e.target); }, true);
    }
}

/** Stops every video and closes the photo viewer (blog closed or another blog opened). */
export function stopBlogMedia() {
    document.querySelectorAll('.erm-root video').forEach((v) => { try { v.pause(); } catch { /* ignore */ } });
    for (const [box, html] of playing) box.innerHTML = html;
    playing.clear();
    sizes?.disconnect();
    closeViewer();
}

function onClick(e) {
    const t = e.target.closest('[data-erm-open],[data-erm-play],[data-erm-goto],[data-erm-gallery],[data-erm-scroll]');
    if (!t) return;
    e.preventDefault();
    e.stopPropagation();
    if (t.dataset.ermOpen !== undefined) return openViewer(Number(t.dataset.ermOpen), t);
    if (t.dataset.ermPlay !== undefined) return playBunny(t.closest('.erm-video'), Number(t.dataset.ermPlay));
    if (t.dataset.ermScroll) {
        const track = t.parentElement.querySelector('.erm-track');
        track.scrollBy({ left: Number(t.dataset.ermScroll) * track.clientWidth * 0.9, behavior: smooth() });
        return;
    }
    const gallery = document.getElementById('erm-gallery');
    if (t.dataset.ermGallery) return gallery?.scrollIntoView({ behavior: smooth(), block: 'start' });
    // Sidebar video: start it in the gallery
    const box = gallery?.querySelector(`[data-erm-video="${t.dataset.ermGoto}"]`);
    if (!box) return;
    box.scrollIntoView({ behavior: smooth(), block: 'center' });
    const btn = box.querySelector('[data-erm-play]');
    if (btn) btn.click();
    else box.querySelector('video')?.play().catch(() => {});
}

function playBunny(box, index) {
    const m = mediaItems(current.blog).find((x) => x.i === index);
    if (!box || !m || !m.bunny) return;
    pauseOthers(box);
    playing.set(box, box.innerHTML);
    box.innerHTML = `<iframe src="${bunnyEmbedUrl(m.bunny)}?autoplay=true&preload=true&responsive=true" title="${esc(m.caption || current.blog?.title || 'Event video')}" allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
}

function onVideoPlay(e) {
    if (e.target.tagName === 'VIDEO') pauseOthers(e.target.closest('.erm-video'));
}

function pauseOthers(keep) {
    document.querySelectorAll('.erm-root .erm-video').forEach((box) => {
        if (box === keep) return;
        box.querySelector('video')?.pause();
        if (playing.has(box)) { box.innerHTML = playing.get(box); playing.delete(box); }
    });
}

function updateNav(track) {
    const root = track.parentElement;
    const prev = root.querySelector('.erm-prev'), next = root.querySelector('.erm-next');
    if (!prev || !next || !track.clientWidth) return; // not on screen yet: leave the arrows as they are
    prev.hidden = track.scrollLeft <= 4;
    next.hidden = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
}

const smooth = () => (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

// ---- Full-screen photo viewer ----
let viewer = null, at = 0, opener = null, touchX = null;

function openViewer(index, from) {
    const pos = current.photos.findIndex((p) => p.i === index);
    if (pos < 0) return;
    if (!viewer) viewer = buildViewer();
    opener = from;
    at = pos;
    showPhoto();
    viewer.hidden = false;
    document.documentElement.classList.add('erm-lock');
    viewer.querySelector('.erm-lb-close').focus();
}

function closeViewer() {
    if (!viewer || viewer.hidden) return;
    viewer.hidden = true;
    document.documentElement.classList.remove('erm-lock');
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
}

function step(d) {
    const n = current.photos.length;
    if (n < 2) return;
    at = (at + d + n) % n;
    showPhoto();
}

function showPhoto() {
    const p = current.photos[at];
    const img = viewer.querySelector('img');
    img.src = p.url;
    img.alt = p.caption || current.blog?.title || 'Event photo';
    const cap = viewer.querySelector('figcaption');
    cap.textContent = p.caption || '';
    cap.hidden = !p.caption;
    const many = current.photos.length > 1;
    viewer.querySelector('.erm-lb-count').textContent = many ? `${at + 1} / ${current.photos.length}` : '';
    viewer.querySelector('.erm-lb-prev').hidden = !many;
    viewer.querySelector('.erm-lb-next').hidden = !many;
}

function buildViewer() {
    const el = document.createElement('div');
    el.className = 'erm-lb';
    el.hidden = true;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Photo viewer');
    el.innerHTML = `
        <figure class="erm-lb-fig"><img alt=""><figcaption></figcaption></figure>
        <button type="button" class="erm-lb-btn erm-lb-prev" aria-label="Previous photo">&#8249;</button>
        <button type="button" class="erm-lb-btn erm-lb-next" aria-label="Next photo">&#8250;</button>
        <button type="button" class="erm-lb-btn erm-lb-close" aria-label="Close">&times;</button>
        <div class="erm-lb-count" aria-live="polite"></div>`;
    el.querySelector('.erm-lb-close').addEventListener('click', closeViewer);
    el.querySelector('.erm-lb-prev').addEventListener('click', () => step(-1));
    el.querySelector('.erm-lb-next').addEventListener('click', () => step(1));
    el.addEventListener('click', (e) => { if (e.target === el || e.target.classList.contains('erm-lb-fig')) closeViewer(); });
    el.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Backspace' || e.key === 'GoBack') { e.preventDefault(); closeViewer(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
        else if (e.key === 'Tab') { // keep the keys inside the viewer
            const btns = [...el.querySelectorAll('button:not([hidden])')];
            const i = btns.indexOf(document.activeElement);
            e.preventDefault();
            btns[(i + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
        }
    });
    el.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', (e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        touchX = null;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    });
    document.body.appendChild(el);
    return el;
}

// ---- Styles (added once) ----
function ensureStyle() {
    if (typeof document === 'undefined' || document.getElementById('erm-style')) return;
    const s = document.createElement('style');
    s.id = 'erm-style';
    s.textContent = `
.erm-root { --erm-ink: #1e293b; --erm-muted: #64748b; --erm-line: #e2e8f0; --erm-accent: #16a34a; --erm-dark: #0f172a; }
.erm-root figure { margin: 0; }
.erm-root :focus-visible, .erm-lb :focus-visible { outline: 3px solid #f59e0b; outline-offset: 3px; }
.erm-photo, .erm-play, .erm-side-video { display: block; width: 100%; height: 100%; padding: 0; border: 0; background: var(--erm-dark); cursor: pointer; position: relative; overflow: hidden; border-radius: 12px; }
.erm-photo img, .erm-play img, .erm-side-video img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .3s ease; }
.erm-photo:hover img, .erm-play:hover img { transform: scale(1.03); }
.erm-play-icon { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 64px; height: 64px; border-radius: 50%; background: rgba(15,23,42,.72); color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 24px rgba(0,0,0,.35); border: 2px solid rgba(255,255,255,.85); }
.erm-play-icon svg { margin-left: 4px; }
.erm-video { position: relative; width: 100%; aspect-ratio: 16 / 9; background: var(--erm-dark); border-radius: 12px; overflow: hidden; }
.erm-video video, .erm-video iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: #000; }
.erm-caption { font-size: .9rem; color: var(--erm-muted); line-height: 1.45; padding: .45rem .15rem 0; }

.erm-top { position: relative; margin: 0 0 2rem; }
.erm-track { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: thin; padding-bottom: 6px; -webkit-overflow-scrolling: touch; }
.erm-slide { flex: 0 0 86%; scroll-snap-align: start; }
.erm-slide .erm-photo, .erm-slide .erm-video { aspect-ratio: 16 / 10; height: auto; }
.erm-nav { position: absolute; top: calc(50% - 26px); transform: translateY(-50%); width: 48px; height: 48px; border-radius: 50%; border: 1px solid var(--erm-line); background: rgba(255,255,255,.95); color: var(--erm-ink); font-size: 30px; line-height: 1; cursor: pointer; box-shadow: 0 4px 14px rgba(0,0,0,.18); display: flex; align-items: center; justify-content: center; padding: 0 0 4px; }
.erm-nav[hidden] { display: none; }
.erm-prev { left: 8px; } .erm-next { right: 8px; }

.erm-gallery { margin: 2.5rem 0 0; padding-top: 2rem; border-top: 1px solid var(--erm-line); }
.erm-heading { font-size: 1.5rem; font-weight: 800; color: var(--erm-ink); margin: 0 0 1rem; }
.erm-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; }
.erm-cell { grid-column: span 3; }
.erm-size-full { grid-column: span 6; } .erm-size-third { grid-column: span 2; }
.erm-is-photo .erm-photo { aspect-ratio: 4 / 3; height: auto; }
.erm-is-photo.erm-size-full .erm-photo { aspect-ratio: auto; background: #f1f5f9; }
.erm-is-photo.erm-size-full .erm-photo img { height: auto; max-height: 80vh; object-fit: contain; }
.erm-is-photo.erm-size-third .erm-photo { aspect-ratio: 1; }
/* Tall: phone photos and reel videos (9:16) are shown whole, three in a row, instead of cut to a wide box */
.erm-photo img { object-position: center 20%; }
.erm-size-tall { grid-column: span 2; }
.erm-size-tall .erm-photo, .erm-size-tall .erm-video { aspect-ratio: 9 / 16; height: auto; }
.erm-slide.erm-slide-tall { flex-basis: 62%; }
.erm-slide-tall .erm-photo, .erm-slide-tall .erm-video { aspect-ratio: 9 / 16; }

.erm-side .pw-see-all.erm-see-all { background: none; border: 0; cursor: pointer; padding: 4px 0; font: inherit; white-space: nowrap; }
.erm-side-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.erm-side-grid .erm-photo, .erm-side-video { aspect-ratio: 1; height: auto; border-radius: 10px; }
.erm-side-video .erm-play-icon { width: 44px; height: 44px; }
.erm-side-video .erm-play-icon svg { width: 22px; height: 22px; }
.erm-more { margin-top: 10px; width: 100%; padding: .6rem; border-radius: 8px; border: 1px dashed #cbd5e1; background: #f8fafc; color: var(--erm-ink); font-weight: 600; cursor: pointer; }

.erm-lb { position: fixed; inset: 0; z-index: 100000; background: rgba(2,6,23,.97); display: flex; align-items: center; justify-content: center; padding: 56px 64px; }
.erm-lb[hidden] { display: none; }
.erm-lb-fig { margin: 0; max-width: 100%; max-height: 100%; display: flex; flex-direction: column; align-items: center; gap: 10px; }
.erm-lb-fig img { max-width: 100%; max-height: calc(100vh - 150px); max-height: calc(100dvh - 150px); object-fit: contain; border-radius: 8px; }
.erm-lb-fig figcaption { color: #e2e8f0; font-size: 1rem; text-align: center; max-width: 70ch; }
.erm-lb-btn { position: absolute; width: 52px; height: 52px; border-radius: 50%; border: 1px solid rgba(255,255,255,.35); background: rgba(255,255,255,.12); color: #fff; font-size: 32px; line-height: 1; cursor: pointer; display: flex; align-items: center; justify-content: center; padding: 0 0 4px; }
.erm-lb-btn[hidden] { display: none; }
.erm-lb-prev { left: 12px; top: 50%; transform: translateY(-50%); }
.erm-lb-next { right: 12px; top: 50%; transform: translateY(-50%); }
.erm-lb-close { top: 12px; right: 12px; top: max(12px, env(safe-area-inset-top)); }
.erm-lb-count { position: absolute; top: 24px; left: 20px; top: max(24px, env(safe-area-inset-top)); color: #cbd5e1; font-size: .95rem; }
html.erm-lock, html.erm-lock body { overflow: hidden; }

@media (min-width: 640px) { .erm-slide { flex-basis: 48%; } .erm-slide.erm-slide-tall { flex-basis: calc((100% - 24px) / 3); } }
@media (max-width: 840px) { .erm-side { display: none; } }
@media (min-width: 841px) { .erm-hide-wide { display: none !important; } }
@media (max-width: 560px) {
  .erm-is-video { grid-column: span 6; }
  .erm-cell.erm-size-third { grid-column: span 3; }
  .erm-cell.erm-size-tall { grid-column: span 6; }
  .erm-nav { width: 40px; height: 40px; font-size: 26px; }
  .erm-lb { padding: 56px 8px 64px; }
  .erm-lb-prev, .erm-lb-next { top: auto; bottom: 10px; bottom: max(10px, env(safe-area-inset-bottom)); transform: none; }
  .erm-lb-prev { left: calc(50% - 64px); } .erm-lb-next { right: calc(50% - 64px); }
}
@media (min-width: 1800px) {
  .erm-caption { font-size: 1.05rem; }
  .erm-heading { font-size: 1.9rem; }
  .erm-nav { width: 60px; height: 60px; font-size: 38px; }
  .erm-play-icon { width: 84px; height: 84px; }
  .erm-lb-btn { width: 64px; height: 64px; font-size: 40px; }
  .erm-lb-fig figcaption { font-size: 1.25rem; }
}
@media (prefers-reduced-motion: reduce) { .erm-photo img { transition: none; } }
`;
    document.head.appendChild(s);
}
