var e=`er:mockTestLead`,t=`er:mockTestLeadClosed`,n=`er-lead-popup`,r=/^[\p{L}\p{M}][\p{L}\p{M} .']{1,59}$/u,i=e=>{let t=e.replace(/\D/g,``);return t.length>=12&&t.startsWith(`91`)?t.slice(2,12):t.length>=11&&t.startsWith(`0`)?t.slice(1,11):t.slice(0,10)};function a(e){if(!/^[6-9]\d{9}$/.test(e)||new Set(e).size<=2||/(\d)\1{6}/.test(e))return!0;for(let t=2;t<=4;t++)if(e.slice(t)===e.slice(0,10-t))return!0;let t=1,n=1;for(let r=1;r<10;r++){let i=(Number(e[r])-Number(e[r-1])+10)%10;if(t=i===1?t+1:1,n=i===9?n+1:1,t>=7||n>=7)return!0}return!1}function o(e){let t=e.replace(/\s+/g,` `).trim();return t?!r.test(t)||new Set(t.toLowerCase().replace(/[ .']/g,``)).size<2?`Please enter your real name.`:``:`Please enter your name.`}function s(e){return e?e.length===10?a(e)?`This number is not correct. Please enter your real mobile number.`:``:`Please enter a 10-digit mobile number.`:`Please enter your mobile number.`}var c=(e,t)=>{try{return e.getItem(t)===`1`}catch{return!1}},l=(e,t)=>{try{e.setItem(t,`1`)}catch{}},u=()=>c(localStorage,e)||c(sessionStorage,t)||!!document.getElementById(n),d=()=>/^\/blogs(\/|$)/.test(window.location.pathname)&&!window.location.pathname.includes(`admin`),f=0;function p(){clearTimeout(f),!u()&&(f=setTimeout(m,5e3))}function m(){if(!(u()||!d())){if(document.querySelector(`.mobile-popup-overlay`)){f=setTimeout(m,1e3);return}v()}}var h={cap:`<path d="M21.42 10.92a1 1 0 0 0-.02-1.84l-8.57-3.9a2 2 0 0 0-1.66 0l-8.57 3.9a1 1 0 0 0 0 1.84l8.57 3.9a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>`,user:`<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,phone:`<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>`,arrow:`<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>`,x:`<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`},g=(e,t)=>`<svg class="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${h[e]}</svg>`,_=`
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
`;function v(){if(!document.getElementById(`er-lead-popup-css`)){let e=document.createElement(`style`);e.id=`er-lead-popup-css`,e.textContent=_,document.head.appendChild(e)}let r=document.createElement(`div`);r.id=n,r.className=`erlp-overlay`,r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-modal`,`true`),r.setAttribute(`aria-labelledby`,`erlp-title`),r.innerHTML=`
    <div class="erlp-wrap">
      <form class="erlp-card" novalidate>
        <div class="erlp-head">
          <span class="erlp-dot1"></span><span class="erlp-dot2"></span>
          <button type="button" class="erlp-x" aria-label="Close">${g(`x`,``)}</button>
          <span class="erlp-badge">${g(`cap`,``)} JEE Main Mock Test</span>
          <h2 id="erlp-title" class="erlp-title">Enter your details to apply for the test</h2>
          <p class="erlp-sub">Add your name and mobile number.</p>
        </div>
        <div class="erlp-body">
          <div>
            <label for="erlp-name" class="erlp-label">Full name</label>
            <div class="erlp-field">
              ${g(`user`,``)}
              <input id="erlp-name" class="erlp-input" maxlength="60" autocomplete="name" autocapitalize="words" enterkeyhint="next" placeholder="Your name" aria-describedby="erlp-name-err" />
            </div>
            <p id="erlp-name-err" class="erlp-err" role="alert"></p>
          </div>
          <div>
            <label for="erlp-mobile" class="erlp-label">Mobile number</label>
            <div class="erlp-field">
              ${g(`phone`,``)}
              <span class="erlp-cc">+91</span>
              <input id="erlp-mobile" class="erlp-input erlp-mobile" type="tel" inputmode="numeric" autocomplete="tel-national" enterkeyhint="done" placeholder="10-digit mobile number" aria-describedby="erlp-mobile-err" />
            </div>
            <p id="erlp-mobile-err" class="erlp-err" role="alert"></p>
          </div>
          <button type="submit" class="erlp-btn">Apply for Test ${g(`arrow`,``)}</button>
          <p class="erlp-note">By continuing, you agree that EduRain may call or WhatsApp you about this test.</p>
        </div>
      </form>
    </div>`;let a=r.querySelector(`form`),c=r.querySelector(`#erlp-name`),u=r.querySelector(`#erlp-mobile`),d=r.querySelector(`#erlp-name-err`),f=r.querySelector(`#erlp-mobile-err`),p=document.body.style.overflow,m=!1,h=(e,t,n)=>{t.textContent=n,e.classList.toggle(`erlp-bad`,!!n),e.setAttribute(`aria-invalid`,n?`true`:`false`)},v=()=>{document.body.style.overflow=p,document.removeEventListener(`keydown`,y,!0),window.removeEventListener(`storage`,b),r.remove()},y=e=>{if(e.key===`Escape`){l(sessionStorage,t),v();return}if(e.key!==`Tab`)return;let n=a.querySelectorAll(`input, button`),r=n[0],i=n[n.length-1];e.shiftKey&&document.activeElement===r?(e.preventDefault(),i.focus()):!e.shiftKey&&document.activeElement===i&&(e.preventDefault(),r.focus())},b=t=>t.key===e&&t.newValue===`1`&&v();r.querySelector(`.erlp-x`).addEventListener(`click`,()=>{l(sessionStorage,t),v()}),c.addEventListener(`input`,()=>{c.value.length>60&&(c.value=c.value.slice(0,60)),d.textContent&&h(c,d,``)}),u.addEventListener(`input`,()=>{u.value=i(u.value),f.textContent&&h(u,f,``)}),a.addEventListener(`submit`,t=>{if(t.preventDefault(),m)return;let n=o(c.value),r=s(u.value);if(h(c,d,n),h(u,f,r),n)return c.focus();if(r)return u.focus();m=!0;let i=new URLSearchParams({name:c.value.replace(/\s+/g,` `).trim(),phone:u.value,page:window.location.href.slice(0,300)});fetch(`https://script.google.com/macros/s/AKfycbxsGelpuo_chMZEZkpfqMFSCpZtmugtlV7xvB6xwb7gXEPhjSRm05_E2RhDFnX5vkNA/exec`,{method:`POST`,mode:`no-cors`,keepalive:!0,body:i}).catch(()=>void 0),l(localStorage,e),v()}),document.body.appendChild(r),document.body.style.overflow=`hidden`,document.addEventListener(`keydown`,y,!0),window.addEventListener(`storage`,b),window.matchMedia?.(`(pointer: coarse)`).matches||c.focus()}export{p as scheduleBlogLeadPopup};