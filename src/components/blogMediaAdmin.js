// Blog Admin: "Event Photos & Videos" box. Photos go to S3 (auto WebP, like the cover); a video can be an .mp4 file
// (uploaded to S3) or a Bunny link / video ID. For each item: caption, size, whether it is in the top slider, order.
// Saved on the blog as media and mediaSidebar; a blog that never had media is saved exactly as before.
import { uploadToS3 } from '../utils/s3Upload.js';
import { parseBunny, bunnyEmbedUrl } from './blogMedia.js';

const TOP_DEFAULT = 5; // the first few items start in the top slider; untick to keep one only in the gallery
const BIG_VIDEO_MB = 300;

let items = [];
let sidebar = true;
let had = false;
let session = 0; // a new blog or another blog opened: uploads still running for the old one are dropped
let busy = () => {};

const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const box = 'width: 100%; padding: 0.6rem 0.7rem; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.2); color: white; border-radius: 8px; outline: none; font-size: 0.85rem;';
const btn = 'padding: 0.65rem 0.9rem; background: linear-gradient(135deg, #16a34a, #15803d); color: white; border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; font-weight: 600; cursor: pointer;';
const small = 'padding: 0.3rem 0.6rem; background: rgba(255,255,255,0.08); color: #e2e8f0; border: 1px solid rgba(255,255,255,0.2); border-radius: 6px; cursor: pointer; font-size: 0.8rem;';

export function mediaAdminHtml() {
    return `
        <div id="erm-admin" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 12px; margin-bottom: 1.5rem;">
            <h3 style="margin-top: 0; color: #4ade80;">Event Photos &amp; Videos</h3>
            <span style="display: block; font-size: 0.8rem; color: #94a3b8; margin-bottom: 0.75rem;">For Events (or any blog). Shown under the cover (items ticked <b>Top slider</b>), as a gallery under the text, and on computers in the sidebar in place of the courses. Leave empty for a normal blog.</span>

            <input type="file" id="erm-admin-photo-file" accept="image/*" multiple style="display: none;">
            <button type="button" id="erm-admin-photo-btn" style="${btn} width: 100%; margin-bottom: 0.5rem;">📷 Add Photos (Auto-WebP)</button>

            <input type="file" id="erm-admin-video-file" accept="video/mp4,video/webm,video/quicktime" style="display: none;">
            <button type="button" id="erm-admin-video-btn" style="${btn} width: 100%; margin-bottom: 0.75rem;">🎬 Upload Video File (.mp4, to S3)</button>

            <label for="erm-admin-bunny" style="display: block; margin-bottom: 0.25rem; color: #cbd5e1; font-size: 0.85rem;">Or a Bunny video link / video ID</label>
            <div style="display: flex; gap: 0.5rem; margin-bottom: 0.5rem;">
                <input type="text" id="erm-admin-bunny" placeholder="https://iframe.mediadelivery.net/embed/775402/…" style="${box}">
                <button type="button" id="erm-admin-bunny-add" style="${btn} white-space: nowrap;">Add</button>
            </div>
            <div id="erm-admin-status" role="status" style="font-size: 0.8rem; color: #94a3b8; min-height: 1.1em; margin-bottom: 0.5rem;"></div>

            <label style="display: flex; gap: 0.5rem; align-items: center; color: #cbd5e1; font-size: 0.85rem; margin-bottom: 0.75rem; cursor: pointer;">
                <input type="checkbox" id="erm-admin-sidebar" checked> Show these in the sidebar instead of the courses (computers and TVs)
            </label>

            <div id="erm-admin-list" style="display: flex; flex-direction: column; gap: 0.6rem;"></div>
        </div>`;
}

/** Wire the box once. onBusy(+1 / -1) keeps "Save" waiting while files upload. */
export function initMediaAdmin({ onBusy } = {}) {
    const root = document.getElementById('erm-admin');
    if (!root || root.dataset.wired) return;
    root.dataset.wired = '1';
    busy = onBusy || busy;

    const photoFile = document.getElementById('erm-admin-photo-file');
    const videoFile = document.getElementById('erm-admin-video-file');
    document.getElementById('erm-admin-photo-btn').addEventListener('click', () => photoFile.click());
    document.getElementById('erm-admin-video-btn').addEventListener('click', () => videoFile.click());
    photoFile.addEventListener('change', async () => {
        const files = [...photoFile.files];
        photoFile.value = '';
        for (const f of files) await upload(f, 'photo');
    });
    videoFile.addEventListener('change', async () => {
        const f = videoFile.files[0];
        videoFile.value = '';
        if (!f) return;
        if (f.size > BIG_VIDEO_MB * 1024 * 1024 && !confirm(`This video is ${(f.size / 1048576).toFixed(0)} MB. Big videos are better on Bunny (upload there and paste the link here). Upload to S3 anyway?`)) return;
        await upload(f, 'video');
    });
    document.getElementById('erm-admin-bunny-add').addEventListener('click', addBunny);
    document.getElementById('erm-admin-bunny').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addBunny(); } });
    document.getElementById('erm-admin-sidebar').addEventListener('change', (e) => { sidebar = e.target.checked; });

    const list = document.getElementById('erm-admin-list');
    list.addEventListener('input', onEdit);
    list.addEventListener('change', onEdit);
    list.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-act]');
        if (!b) return;
        const i = Number(b.dataset.i);
        if (b.dataset.act === 'up' && i > 0) [items[i - 1], items[i]] = [items[i], items[i - 1]];
        if (b.dataset.act === 'down' && i < items.length - 1) [items[i + 1], items[i]] = [items[i], items[i + 1]];
        if (b.dataset.act === 'remove' && confirm('Remove this item from the blog? (The file stays in S3 / Bunny.)')) items.splice(i, 1);
        render();
    });
    render();
}

/** New blog: setMediaItems([], true). Editing: the blog's saved media and mediaSidebar. */
export function setMediaItems(media, sidebarOn = true) {
    session++;
    items = Array.isArray(media) ? media.filter((m) => m && m.url).map((m) => ({
        type: m.type === 'video' ? 'video' : 'photo',
        url: String(m.url),
        caption: String(m.caption || ''),
        size: ['full', 'half', 'third', 'tall'].includes(m.size) ? m.size : 'half',
        top: !!m.top,
    })) : [];
    had = items.length > 0;
    sidebar = sidebarOn !== false;
    const cb = document.getElementById('erm-admin-sidebar');
    if (cb) cb.checked = sidebar;
    status('');
    render();
}

/** What to save. changed is false for a blog that has no media and never had any (its save stays as before). */
export function mediaForSave() {
    const changed = items.length > 0 || had;
    if (items.length) had = true; // after this save the blog has media, so removing them all later saves an empty list
    return { media: items.map((m) => ({ ...m, caption: m.caption.trim() })), mediaSidebar: sidebar, changed };
}

function add(item) {
    items.push({ caption: '', top: items.length < TOP_DEFAULT, ...item });
    render();
}

function addBunny() {
    const input = document.getElementById('erm-admin-bunny');
    const v = parseBunny(input.value);
    if (!v) { status('❌ Not a Bunny link or video ID. Paste the embed link (iframe.mediadelivery.net/embed/…) or the video ID.', '#f87171'); return; }
    add({ type: 'video', url: bunnyEmbedUrl(v), size: 'full' });
    input.value = '';
    status('✅ Bunny video added. Save the blog to keep it.', '#4ade80');
}

// Phone photos and reels (taller than wide) start as Tall; the size can still be changed in the list
function isTall(file, type) {
    // Photos: read the size straight from the file (the site's security policy blocks blob: images)
    if (type === 'photo') {
        if (typeof createImageBitmap !== 'function') return Promise.resolve(false);
        return createImageBitmap(file).then((bmp) => { const tall = bmp.height > bmp.width * 1.1; bmp.close?.(); return tall; }).catch(() => false);
    }
    return new Promise((resolve) => {
        const src = URL.createObjectURL(file);
        let settled = false;
        const done = (w, h) => { if (settled) return; settled = true; URL.revokeObjectURL(src); resolve(h > w * 1.1); };
        const el = document.createElement('video'); // videos: read the size from the file's first bytes
        el.preload = 'metadata';
        el.muted = true;
        el.onloadedmetadata = () => done(el.videoWidth, el.videoHeight);
        el.onerror = () => done(1, 0);
        setTimeout(() => done(1, 0), 4000);
        el.src = src;
    });
}

async function upload(file, type) {
    const mine = session;
    busy(+1);
    status(`⏳ Uploading ${file.name}…`, '#38bdf8');
    try {
        const tall = await isTall(file, type);
        const url = await uploadToS3(file, type === 'photo' ? 'website blogs/events' : 'website blogs/event videos', '', (t) => { if (mine === session) status(t, '#38bdf8'); });
        if (mine !== session) return; // another blog was opened meanwhile
        add({ type, url, size: tall ? 'tall' : (type === 'video' ? 'full' : 'half') });
        status(`✅ ${file.name} uploaded. Save the blog to keep it.`, '#4ade80');
    } catch (err) {
        if (mine === session) status(`❌ ${file.name}: ${err.message || 'upload failed'}`, '#f87171');
    } finally {
        busy(-1);
    }
}

function onEdit(e) {
    const el = e.target;
    const i = Number(el.dataset.i);
    if (!items[i]) return;
    if (el.dataset.field === 'caption') items[i].caption = el.value;
    if (el.dataset.field === 'size') items[i].size = el.value;
    if (el.dataset.field === 'top') items[i].top = el.checked;
}

function status(text, color = '#94a3b8') {
    const el = document.getElementById('erm-admin-status');
    if (!el) return;
    el.textContent = text;
    el.style.color = color;
}

function preview(m) {
    const frame = 'width: 96px; height: 64px; border-radius: 6px; flex-shrink: 0; background: #0f172a; overflow: hidden; display: flex; align-items: center; justify-content: center; color: #e2e8f0; font-size: 0.7rem; text-align: center;';
    if (m.type === 'photo') return `<img src="${esc(m.url)}" alt="" style="${frame} object-fit: cover;">`;
    const bunny = parseBunny(m.url);
    if (bunny) return `<div style="${frame}">▶ Bunny<br>${esc(bunny.id.slice(0, 8))}…</div>`;
    return `<video src="${esc(m.url)}#t=0.1" muted playsinline preload="metadata" style="${frame} object-fit: cover;"></video>`;
}

function render() {
    const list = document.getElementById('erm-admin-list');
    if (!list) return;
    if (!items.length) {
        list.innerHTML = '<div style="font-size: 0.8rem; color: #64748b; font-style: italic;">No photos or videos yet.</div>';
        return;
    }
    const sizes = [['full', 'Big (full width)'], ['half', 'Medium (half)'], ['third', 'Small (one third)'], ['tall', 'Tall (phone photo / reel video)']];
    list.innerHTML = items.map((m, i) => `
        <div style="display: flex; gap: 0.6rem; padding: 0.6rem; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.12); border-radius: 8px;">
            ${preview(m)}
            <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.35rem;">
                <div style="font-size: 0.75rem; color: #94a3b8;">#${i + 1} · ${m.type === 'photo' ? 'Photo' : (parseBunny(m.url) ? 'Video (Bunny)' : 'Video (file)')}</div>
                <input type="text" data-i="${i}" data-field="caption" value="${esc(m.caption)}" placeholder="Caption (optional)" aria-label="Caption for item ${i + 1}" style="${box} padding: 0.4rem 0.5rem;">
                <div style="display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;">
                    <select data-i="${i}" data-field="size" aria-label="Size of item ${i + 1}" style="${box} width: auto; padding: 0.35rem 0.4rem;">
                        ${sizes.map(([v, t]) => `<option value="${v}" style="color: black;" ${m.size === v ? 'selected' : ''}>${t}</option>`).join('')}
                    </select>
                    <label style="display: flex; gap: 0.3rem; align-items: center; font-size: 0.8rem; color: #cbd5e1; cursor: pointer;">
                        <input type="checkbox" data-i="${i}" data-field="top" ${m.top ? 'checked' : ''}> Top slider
                    </label>
                </div>
                <div style="display: flex; gap: 0.35rem;">
                    <button type="button" data-act="up" data-i="${i}" aria-label="Move item ${i + 1} up" style="${small}" ${i === 0 ? 'disabled' : ''}>↑</button>
                    <button type="button" data-act="down" data-i="${i}" aria-label="Move item ${i + 1} down" style="${small}" ${i === items.length - 1 ? 'disabled' : ''}>↓</button>
                    <button type="button" data-act="remove" data-i="${i}" style="${small} color: #fca5a5; margin-left: auto;">Remove</button>
                </div>
            </div>
        </div>`).join('');
}
