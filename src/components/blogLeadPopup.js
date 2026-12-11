// Blog pages (/blogs and every /blogs/...): the same name + mobile form as the web app's JEE Main Mock Test page,
// to the same Google Sheet (Apps Script web app), 5 seconds after the page opens. Page behind is not blurred and
// the form can be closed (X / Esc). VITE_LEAD_SHEET_URL not set = no popup at all.
const SHEET_URL = (import.meta.env.VITE_LEAD_SHEET_URL || '').trim();
const DONE_KEY = 'er:mockTestLead'; // filled once = never asked again in this browser
// Before (closed = not asked again in this tab, even after a refresh): const CLOSED_KEY = 'er:mockTestLeadClosed';
const CLOSED_KEY = 'er:mockTestLeadClosed'; // no longer read or written: kept for the line above
let closedNow = false; // closed with X / Esc: not asked again on this page load; a refresh or a new visit asks again after 5 s
const ID = 'er-lead-popup';
const DELAY = 5000;

const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} .']{1,59}$/u;

// Same checks as the web app popup (MockTestLeadPopup.tsx) and the Apps Script
const toMobile = (v) => {
  const d = v.replace(/\D/g, '');
  if (d.length >= 12 && d.startsWith('91')) return d.slice(2, 12);
  if (d.length >= 11 && d.startsWith('0')) return d.slice(1, 11);
  return d.slice(0, 10);
};

function isFakeMobile(d) {
  if (!/^[6-9]\d{9}$/.test(d)) return true;
  if (new Set(d).size <= 2) return true;
  if (/(\d)\1{6}/.test(d)) return true;
  for (let p = 2; p <= 4; p++) if (d.slice(p) === d.slice(0, 10 - p)) return true;
  let up = 1, down = 1;
  for (let i = 1; i < 10; i++) {
    const step = (Number(d[i]) - Number(d[i - 1]) + 10) % 10;
    up = step === 1 ? up + 1 : 1;
    down = step === 9 ? down + 1 : 1;
    if (up >= 7 || down >= 7) return true;
  }
  return false;
}

function nameError(raw) {
  const n = raw.replace(/\s+/g, ' ').trim();
  if (!n) return 'Please enter your name.';
  if (!NAME_RE.test(n) || new Set(n.toLowerCase().replace(/[ .']/g, '')).size < 2) return 'Please enter your real name.';
  return '';
}

function mobileError(d) {
  if (!d) return 'Please enter your mobile number.';
  if (d.length !== 10) return 'Please enter a 10-digit mobile number.';
  if (isFakeMobile(d)) return 'This number is not correct. Please enter your real mobile number.';
  return '';
}

const read = (store, key) => {
  try {
    return store.getItem(key) === '1';
  } catch {
    return false;
  }
};
const write = (store, key) => {
  try {
    store.setItem(key, '1');
  } catch {
    /* private mode: asked again on the next page */
  }
};
// Before: const skip = () => !SHEET_URL || read(localStorage, DONE_KEY) || read(sessionStorage, CLOSED_KEY) || !!document.getElementById(ID);
const skip = () => !SHEET_URL || read(localStorage, DONE_KEY) || closedNow || !!document.getElementById(ID);
const onBlogPage = () => /^\/blogs(\/|$)/.test(window.location.pathname) && !window.location.pathname.includes('admin');

let timer = 0;

/** Called each time a blog page opens: the form comes 5 seconds later if the visitor is still on a blog page. */
export function scheduleBlogLeadPopup() {
  clearTimeout(timer);
  if (skip()) return;
  timer = setTimeout(tryShow, DELAY);
}

function tryShow() {
  if (skip() || !onBlogPage()) return;
  // "Get EduRain App" popup (phones, 3 s) still open: wait for it to close, never two popups at once
  if (document.querySelector('.mobile-popup-overlay')) {
    timer = setTimeout(tryShow, 1000);
    return;
  }
  show();
}

const ICON = {
  cap: '<path d="M21.42 10.92a1 1 0 0 0-.02-1.84l-8.57-3.9a2 2 0 0 0-1.66 0l-8.57 3.9a1 1 0 0 0 0 1.84l8.57 3.9a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
};
const svg = (name, cls) =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

const CSS = `
.erlp-overlay{position:fixed;inset:0;z-index:100000;overflow-y:auto;overscroll-behavior:contain;background:rgba(11,28,32,.35);font-family:inherit}
.erlp-wrap{min-height:100%;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}
.erlp-card{position:relative;width:100%;max-width:28rem;overflow:hidden;background:#fff;border-radius:24px;box-shadow:0 25px 50px -12px rgba(0,0,0,.35);animation:erlp-in .25s ease-out}
@keyframes erlp-in{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}
.erlp-head{position:relative;overflow:hidden;background:linear-gradient(135deg,#175A67,#145160 50%,#0F3B42);padding:28px 24px 24px;color:#fff}
.erlp-dot1{position:absolute;top:-40px;right:-32px;width:144px;height:144px;border-radius:50%;background:rgba(255,255,255,.07)}
.erlp-dot2{position:absolute;bottom:-48px;left:33%;width:112px;height:112px;border-radius:50%;background:rgba(255,255,255,.05)}
.erlp-x{position:absolute;top:14px;right:14px;z-index:1;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
.erlp-x:hover{background:rgba(255,255,255,.25)}
.erlp-x:focus-visible{outline:3px solid rgba(255,255,255,.6);outline-offset:2px}
.erlp-x svg{width:18px;height:18px}
.erlp-badge{position:relative;display:inline-flex;align-items:center;gap:6px;border-radius:999px;background:rgba(255,255,255,.15);font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:4px 12px}
.erlp-badge svg{width:14px;height:14px}
.erlp-title{position:relative;margin:12px 40px 0 0;font-size:22px;font-weight:700;line-height:1.3;color:#fff}
.erlp-sub{position:relative;margin:6px 0 0;font-size:14px;color:rgba(255,255,255,.8)}
.erlp-body{padding:24px;display:flex;flex-direction:column;gap:16px}
.erlp-label{display:block;font-size:14px;font-weight:600;color:#0F3B42;margin-bottom:6px}
.erlp-field{position:relative}
.erlp-field svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);width:16px;height:16px;color:#94a3b8;pointer-events:none}
.erlp-cc{position:absolute;left:40px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:600;color:#0F3B42;pointer-events:none}
.erlp-input{display:block;width:100%;box-sizing:border-box;margin:0;border-radius:16px;border:1px solid #e2e8f0;background:#fff;font:inherit;font-size:16px;color:#0F3B42;padding:12px 16px 12px 40px;outline:none;transition:border-color .15s,box-shadow .15s}
.erlp-input::placeholder{color:#94a3b8}
.erlp-input:focus{border-color:#175A67;box-shadow:0 0 0 4px rgba(23,90,103,.15)}
.erlp-input.erlp-mobile{padding-left:76px;letter-spacing:.025em}
.erlp-input.erlp-bad{border-color:#f87171}
.erlp-input.erlp-bad:focus{border-color:#ef4444;box-shadow:0 0 0 4px rgba(239,68,68,.15)}
.erlp-err{margin:6px 0 0;font-size:12px;font-weight:500;color:#dc2626}
.erlp-err:empty{display:none}
.erlp-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:0;border-radius:16px;background:linear-gradient(90deg,#175A67,#0F3B42);color:#fff;font:inherit;font-size:14px;font-weight:700;padding:14px;cursor:pointer;box-shadow:0 10px 15px -3px rgba(23,90,103,.25)}
.erlp-btn:hover{filter:brightness(1.1)}
.erlp-btn:focus-visible{outline:none;box-shadow:0 0 0 4px rgba(23,90,103,.3)}
.erlp-btn svg{width:16px;height:16px}
.erlp-note{margin:0;font-size:11px;text-align:center;color:#94a3b8;line-height:1.6}
.erlp-card>.erlp-x{background:#f1f5f9;color:#475569}
.erlp-card>.erlp-x:hover{background:#e2e8f0}
.erlp-card>.erlp-x:focus-visible{outline:3px solid rgba(23,90,103,.35)}
.erlp-h{margin:4px 48px 0 0;font-size:20px;font-weight:700;line-height:1.3;color:#0F3B42}
`;

function show() {
  if (!document.getElementById('er-lead-popup-css')) {
    const style = document.createElement('style');
    style.id = 'er-lead-popup-css';
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  const overlay = document.createElement('div');
  overlay.id = ID;
  overlay.className = 'erlp-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'erlp-title');
  // Before (test heading on top, consent line under the button), now only "Enter your details", name, mobile and Submit:
  //   <div class="erlp-head">
  //     <span class="erlp-dot1"></span><span class="erlp-dot2"></span>
  //     <button type="button" class="erlp-x" aria-label="Close">${svg('x', '')}</button>
  //     <span class="erlp-badge">${svg('cap', '')} JEE Main Mock Test</span>
  //     <h2 id="erlp-title" class="erlp-title">Enter your details to apply for the test</h2>
  //     <p class="erlp-sub">Add your name and mobile number.</p>
  //   </div>
  //   <button type="submit" class="erlp-btn">Apply for Test ${svg('arrow', '')}</button>
  //   <p class="erlp-note">By continuing, you agree that EduRain may call or WhatsApp you about this test.</p>
  overlay.innerHTML = `
    <div class="erlp-wrap">
      <form class="erlp-card" novalidate>
        <button type="button" class="erlp-x" aria-label="Close">${svg('x', '')}</button>
        <div class="erlp-body">
          <h2 id="erlp-title" class="erlp-h">Enter your details</h2>
          <div>
            <label for="erlp-name" class="erlp-label">Full name</label>
            <div class="erlp-field">
              ${svg('user', '')}
              <input id="erlp-name" class="erlp-input" maxlength="60" autocomplete="name" autocapitalize="words" enterkeyhint="next" placeholder="Your name" aria-describedby="erlp-name-err" />
            </div>
            <p id="erlp-name-err" class="erlp-err" role="alert"></p>
          </div>
          <div>
            <label for="erlp-mobile" class="erlp-label">Mobile number</label>
            <div class="erlp-field">
              ${svg('phone', '')}
              <span class="erlp-cc">+91</span>
              <input id="erlp-mobile" class="erlp-input erlp-mobile" type="tel" inputmode="numeric" autocomplete="tel-national" enterkeyhint="done" placeholder="10-digit mobile number" aria-describedby="erlp-mobile-err" />
            </div>
            <p id="erlp-mobile-err" class="erlp-err" role="alert"></p>
          </div>
          <button type="submit" class="erlp-btn">Submit ${svg('arrow', '')}</button>
        </div>
      </form>
    </div>`;

  const form = overlay.querySelector('form');
  const nameIn = overlay.querySelector('#erlp-name');
  const mobileIn = overlay.querySelector('#erlp-mobile');
  const nameErr = overlay.querySelector('#erlp-name-err');
  const mobileErr = overlay.querySelector('#erlp-mobile-err');
  const before = document.body.style.overflow;
  let sent = false;

  const setError = (input, box, msg) => {
    box.textContent = msg;
    input.classList.toggle('erlp-bad', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };

  const close = () => {
    document.body.style.overflow = before;
    document.removeEventListener('keydown', onKey, true);
    window.removeEventListener('storage', onStorage);
    overlay.remove();
  };

  // Esc closes; Tab stays inside the form
  const onKey = (e) => {
    if (e.key === 'Escape') {
      // Before: write(sessionStorage, CLOSED_KEY);
      closedNow = true;
      close();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = form.querySelectorAll('input, button');
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  // Filled in another tab = closes here too
  const onStorage = (e) => e.key === DONE_KEY && e.newValue === '1' && close();

  overlay.querySelector('.erlp-x').addEventListener('click', () => {
    // Before: write(sessionStorage, CLOSED_KEY);
    closedNow = true;
    close();
  });
  nameIn.addEventListener('input', () => {
    if (nameIn.value.length > 60) nameIn.value = nameIn.value.slice(0, 60);
    if (nameErr.textContent) setError(nameIn, nameErr, '');
  });
  mobileIn.addEventListener('input', () => {
    mobileIn.value = toMobile(mobileIn.value);
    if (mobileErr.textContent) setError(mobileIn, mobileErr, '');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sent) return; // double tap
    const nErr = nameError(nameIn.value);
    const mErr = mobileError(mobileIn.value);
    setError(nameIn, nameErr, nErr);
    setError(mobileIn, mobileErr, mErr);
    if (nErr) return nameIn.focus();
    if (mErr) return mobileIn.focus();
    sent = true;
    const body = new URLSearchParams({ name: nameIn.value.replace(/\s+/g, ' ').trim(), phone: mobileIn.value, page: window.location.href.slice(0, 300) });
    // Apps Script answers without CORS headers: the row is written, the answer is not readable (no-cors)
    fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body }).catch(() => undefined);
    write(localStorage, DONE_KEY);
    close();
  });

  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
  document.addEventListener('keydown', onKey, true);
  window.addEventListener('storage', onStorage);
  if (!window.matchMedia?.('(pointer: coarse)').matches) nameIn.focus();
}
