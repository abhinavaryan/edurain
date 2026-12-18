import{a as e,n as t,o as n,s as r,u as i}from"./config-DJ-3s7d_.js";import{i as a}from"./webappCourses-Diz9loEC.js";import{a as o,r as s}from"./s3Upload-CiYq31NS.js";var c={"jee-mains-important-chapters-topics":`jee-mains-important-chapters-and-topics-for-2027-exam`},l=[`All Blogs`,`Study Hacks`,`JEE Mains PYQ`,`NEET Test Series`,`CBSE Class 10 PYQ`,`CBSE Class 12 PYQ`,`Foundation 9th-10th`],u=[];function d(){return`
        <section class="blogs-section" id="blogs">
            <div class="er-pw-blog-container" id="blog-list-view">
                
                <!-- PW Style Hero Header -->
                <div class="er-pw-blog-hero">
                    <h1 class="er-pw-blog-title">EduRain Blog</h1>
                    <p class="er-pw-blog-subtitle">India's Leading Learning & Exam Preparation Platform for Students</p>
                    
                    <!-- Search Bar -->
                    <div class="er-pw-search-wrapper">
                        <span class="er-pw-search-icon">🔍</span>
                        <input type="text" id="er-blog-search-input" class="er-pw-search-input" aria-label="Search blogs" placeholder="Search articles, exam tips, PYQs, or topics..." />
                    </div>

                    <!-- Our Categories Filter -->
                    <div class="er-pw-tags-section">
                        <div class="er-pw-tags-label">#OurCategories</div>
                        <div class="er-pw-tags-list" id="er-tags-container">
                            ${l.map((e,t)=>`
        <button class="er-tag-pill ${t===0?`active`:``}" data-tag="${e}">
            ${e}
        </button>
    `).join(``)}
                        </div>
                    </div>
                </div>

                <!-- Blog Grid Section -->
                <div class="er-pw-grid-section" id="er-blogs-grid-container">
                    <div style="text-align: center; padding: 4rem; color: #94a3b8; font-size: 1.2rem;">
                        <span class="er-loader"></span> Fetching latest blogs...
                    </div>
                </div>

            </div>

            <!-- PW Style Full Article Reader View (Inline) -->
            <div id="blog-reader-view" class="blog-reader-view-container" style="display: none;">
                <style>
                    .pw-article-body img { max-width: 100%; height: auto; border-radius: 8px; margin: 1rem 0; }
                </style>
                <div class="pw-reader-container">
                    
                    <div class="pw-reader-layout">
                        <!-- Left Main Content Column (~70%) -->
                        <div class="pw-reader-main" id="pw-reader-main-content"></div>
                        
                        <!-- Right Sidebar Column (~30%) -->
                        <div class="pw-reader-sidebar">
                            <div class="pw-sidebar-widget">
                                <div class="pw-sidebar-widget-header">
                                    <h3>Recommended for you</h3>
                                    <a href="/courses" class="pw-see-all">See All &rarr;</a>
                                </div>
                                <div class="pw-sidebar-courses-list" id="pw-sidebar-courses-list">
                                    ${a().map(e=>`
        <div class="pw-sidebar-course-card">
            <img loading="lazy" src="${e.thumbnail}" alt="${e.title}" class="pw-sidebar-course-img" />
            <div class="pw-sidebar-course-info">
                <h4 class="pw-sidebar-course-title">${e.title}</h4>
                <div class="pw-sidebar-course-price">
                    <span class="price-current">${e.price}</span>
                    <span class="price-discount-badge">25% OFF</span>
                </div>
                <a href="${e.link||`#courses`}" target="_blank" rel="noopener" class="pw-sidebar-enroll-btn">
                    Enroll Now
                </a>
            </div>
        </div>
    `).join(``)}
                                </div>
                            </div>

                            <div class="pw-sidebar-widget pw-app-promo-widget">
                                <h3>EduRain Learning App</h3>
                                <p>Get live classes, DPPs, doubt solving & mock test series on your phone.</p>
                                <!-- Before: this button opened Google Play on every phone, iPhone too -->
                                <a href="https://play.google.com/store/apps/details?id=com.edurainindia.app" onclick="if (/iPad|iPhone|iPod/.test(navigator.userAgent)) { window.open('https://apps.apple.com/app/edurain/id6843361301', '_blank'); return false; }" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="width: 100%; text-align: center; margin-top: 0.5rem; background: #16a34a; border: none; border-radius: 8px;">
                                    Download App Free
                                </a>
                            </div>

                            <!-- Custom Sidebar Banner Container -->
                            <div id="pw-sidebar-banner-container" style="display: none; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);"></div>
                        </div>
                    </div>

                    <!-- Related Articles Carousel Footer -->
                    <div class="pw-reader-related-section" id="pw-reader-related-container"></div>
                </div>
            </div>
        </section>
    `}function f(e){return!e||typeof e!=`string`||e.includes(`phototourl.com`)?!1:e.includes(`cloudfront.net`)||e.includes(`edurain-notification.s3`)}function p(e){return!e||e.length===0?`
            <div class="er-no-blogs-found" style="text-align: center; padding: 3rem; color: #94a3b8;">
                <h3>No articles found</h3>
                <p>Try searching for a different keyword or selecting another tag.</p>
            </div>
        `:`
        <div class="er-pw-blogs-grid">
            ${e.map(e=>{let t=`Recently`;e.date&&(t=(e.date.toDate?e.date.toDate():new Date(e.date)).toLocaleDateString(`en-IN`,{year:`numeric`,month:`long`,day:`numeric`}));let n=f(e.coverImage)?`
                <div class="er-pw-card-cover">
                    <img loading="lazy" src="${e.coverImage}" alt="${e.title}" class="er-pw-card-img" style="width:100%; height:auto; object-fit:contain;" />
                    <span class="er-pw-card-badge">${e.category||`Exam Prep`}</span>
                </div>
            `:`
                <div class="er-pw-card-cover" style="position:relative; width:100%; height:180px; background:rgba(15,23,42,0.6); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:1.2rem; border-bottom:1px dashed rgba(255,255,255,0.15);">
                    <span class="er-pw-card-badge" style="position:absolute; top:12px; left:12px;">${e.category||`Exam Prep`}</span>
                    <div style="width:42px; height:42px; border-radius:50%; background:rgba(234,179,8,0.15); display:flex; align-items:center; justify-content:center; margin-bottom:0.5rem; border:1px solid rgba(234,179,8,0.3);">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                    </div>
                    <span style="font-size:0.85rem; font-weight:700; color:#facc15; letter-spacing:0.02em;">Banner Recreate Needed</span>
                    <span style="font-size:0.75rem; color:#94a3b8; margin-top:3px;">Original Cloudflare link expired</span>
                </div>
            `;return`
            <div class="er-pw-blog-card glass-card" data-blog-id="${e.id}" style="cursor:pointer; animation: fadeIn 0.5s ease forwards;">
                ${n}
                <div class="er-pw-card-body">
                    <h3 class="er-pw-card-title" style="font-size:1.2rem; margin-bottom:0.5rem;">${e.title}</h3>
                    <p class="er-pw-card-excerpt" style="font-size:0.95rem; color:#64748b; margin-bottom:1rem; display:-webkit-box; -webkit-line-clamp:3; line-clamp:3; -webkit-box-orient:vertical; overflow:hidden;">${e.excerpt||``}</p>
                    <div class="er-pw-card-meta" style="color: #fbbf24;">
                        <span class="er-pw-card-author">By ${e.author||`EduRain Team`}</span>
                        <span class="er-pw-card-date">${t}</span>
                    </div>
                </div>
            </div>
        `}).join(``)}
        </div>
    `}async function m(){let l=document.getElementById(`er-blog-search-input`),d=document.getElementById(`er-tags-container`),m=document.getElementById(`er-blogs-grid-container`),h=document.getElementById(`blog-list-view`),g=document.getElementById(`blog-reader-view`),_=document.getElementById(`pw-reader-main-content`),v=document.getElementById(`pw-reader-related-container`);if(!m||!g)return;let y=`All Blogs`,b=``;try{u=(await e(r(i(t,`blogs`),n(`date`,`desc`)))).docs.map(e=>{let t=e.data(),n=o[e.id],r=n&&n.s3Cover?n.s3Cover:t.coverImage;r=s(r);let i=s(t.sidebarBannerImage);return{id:e.id,...t,coverImage:r,sidebarBannerImage:i}}).filter(e=>e.status===`published`),u=u.filter(e=>!c[e.slug]);let a=[...new Set(u.map(e=>e.category).filter(e=>e))];d&&(d.innerHTML=`
                <button class="er-tag-pill active" data-tag="All Blogs">All Blogs</button>
                ${a.map(e=>`<button class="er-tag-pill" data-tag="${e}">${e}</button>`).join(``)}
            `),x();let l=window.location.pathname.split(`/`);if(l.length>2&&l[1]===`blogs`){let e=l[2];if(c[e]){window.location.replace(`/blogs/${c[e]}`);return}C(e,!1)}else{let e=window.location.hash.split(`?`)[0].split(`/`);if(e.length>1&&e[0]===`#blogs`){let t=e[1];C(t,!1)}}}catch(e){console.error(`Error fetching blogs:`,e),m.innerHTML=`<div style="text-align: center; padding: 2rem; color: #ef4444;">Failed to load blogs. Please try again later.</div>`}function x(){let e=u.filter(e=>{let t=Array.isArray(e.tags)?e.tags.map(e=>e.toLowerCase()):(e.tag||``).toLowerCase().split(`,`).map(e=>e.trim()),n=y===`All Blogs`||e.category&&e.category.toLowerCase().includes(y.toLowerCase())||t.includes(y.toLowerCase())||e.title&&e.title.toLowerCase().includes(y.toLowerCase()),r=!b||e.title&&e.title.toLowerCase().includes(b.toLowerCase())||e.excerpt&&e.excerpt.toLowerCase().includes(b.toLowerCase())||e.category&&e.category.toLowerCase().includes(b.toLowerCase());return n&&r});m.innerHTML=p(e),T()}l&&l.addEventListener(`input`,e=>{b=e.target.value.trim(),x()}),d&&d.addEventListener(`click`,e=>{let t=e.target.closest(`.er-tag-pill`);t&&(d.querySelectorAll(`.er-tag-pill`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),y=t.getAttribute(`data-tag`),x())});function S(e){let t=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),n=e=>{let t=e?e.toDate?e.toDate():new Date(e):null;return t&&!isNaN(t)?t.toLocaleDateString(`en-IN`,{year:`numeric`,month:`long`,day:`numeric`}):``},r=e.author||`EduRain Team`,i=n(e.date),a=n(e.updatedAt),o=[`<span>By <strong>${t(r)}</strong></span>`];return i&&o.push(`<span>Published ${i}</span>`),a&&a!==i&&o.push(`<span>Updated ${a}</span>`),`
                <div style="display: flex; gap: 12px; align-items: center;">
                    ${e.authorImage?`<img src="${t(e.authorImage)}" alt="${t(r)}" width="44" height="44" loading="lazy" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover;">`:``}
                    <div>
                        <div style="display: flex; gap: 10px; flex-wrap: wrap;">${o.join(`<span>•</span>`)}</div>
                        ${e.authorBio?`<p style="margin: 0.3rem 0 0; font-size: 0.9rem;">${t(e.authorBio)}</p>`:``}
                    </div>
                </div>`}function C(e,t=!0){let n=u.find(t=>t.id===e||t.slug===e);if(!n)return;if(t){let e=n.slug||n.id;window.history.pushState({},``,`/blogs/${e}`)}n.date&&(n.date.toDate?n.date.toDate():new Date(n.date)).toLocaleDateString(`en-IN`,{year:`numeric`,month:`long`,day:`numeric`});let r=``;r=Array.isArray(n.content)?n.content.map(e=>e.type===`heading`?`<h3 class="pw-article-h3">${e.text}</h3>`:`<p class="pw-article-p">${e.text}</p>`).join(``):`<div class="quill-content">${n.content||`<p class="pw-article-p">${n.excerpt}</p>`}</div>`;let i=`https://d26zb7slji2zmm.cloudfront.net`.replace(/\/+$/,``);r=r.replace(/https:\/\/edurain-notification\.s3(\.[a-z0-9-]+)?\.amazonaws\.com/gi,i);let o=document.createElement(`div`);o.innerHTML=r;let s=o.querySelectorAll(`a[href*="youtube.com"], a[href*="youtu.be"]`),c=!1;s.forEach(e=>{let t=e.querySelector(`img`);if(t&&!t.parentElement.classList.contains(`yt-play-overlay-wrapper`)){let e=document.createElement(`div`);e.className=`yt-play-overlay-wrapper`,e.style.position=`relative`,e.style.display=`inline-block`,e.style.width=`100%`,e.style.textAlign=`center`,t.parentNode.insertBefore(e,t),e.appendChild(t);let n=document.createElement(`div`);if(n.className=`yt-play-overlay`,n.style.cssText=`position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 80px; height: 80px; background: rgba(255,255,255,0.15); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 32px rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.3); transition: all 0.3s ease; pointer-events: none;`,n.innerHTML=`<svg viewBox="0 0 24 24" width="40" height="40" fill="#ef4444" style="margin-left: 4px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));"><path d="M8 5v14l11-7z"/></svg>`,e.appendChild(n),!c){let e=document.createElement(`style`);e.textContent=`.yt-play-overlay-wrapper:hover .yt-play-overlay { transform: translate(-50%, -50%) scale(1.1) !important; background: rgba(255,255,255,0.25) !important; border-color: rgba(255,255,255,0.5) !important; }`,o.prepend(e),c=!0}}}),r=o.innerHTML;let l=n.seo&&n.seo.metaTitle&&n.seo.metaTitle.trim()?n.seo.metaTitle.trim():n.title||`EduRain Blog`;document.title=l;let d=n.seo&&n.seo.metaDescription&&n.seo.metaDescription.trim()?n.seo.metaDescription.trim():n.excerpt||`Read this insightful blog on EduRain`,p=document.querySelector(`meta[name="description"]`);p&&(p.content=d);let m=window.location.origin+`/blogs/${n.slug||n.id}`,y=n.coverImage||window.location.origin+`/images/og-banner.webp`,b=document.querySelector(`meta[property="og:title"]`);b&&(b.content=l);let x=document.querySelector(`meta[property="og:description"]`);x&&(x.content=d);let T=document.querySelector(`meta[property="og:url"]`);T&&(T.content=m);let E=document.querySelector(`meta[property="og:image"]`);E&&(E.content=y);let D=document.querySelector(`meta[name="twitter:title"]`);D&&(D.content=l);let O=document.querySelector(`meta[name="twitter:description"]`);O&&(O.content=d);let k=document.getElementById(`pw-sidebar-courses-list`);if(k){let e=[],t=[];Array.isArray(n.recommendedCourses)?t=n.recommendedCourses.map(e=>String(e).trim()):typeof n.recommendedCourses==`string`&&n.recommendedCourses.trim()!==``&&(t=n.recommendedCourses.split(`,`).map(e=>e.trim())),e=a(t),k.innerHTML=e.map(e=>`
                <div class="pw-sidebar-course-card">
                    <img loading="lazy" src="${e.thumbnail}" alt="${e.title}" class="pw-sidebar-course-img" />
                    <div class="pw-sidebar-course-info">
                        <h4 class="pw-sidebar-course-title">${e.title}</h4>
                        <div class="pw-sidebar-course-price">
                            <span class="price-current">${e.price}</span>
                            <span class="price-discount-badge">25% OFF</span>
                        </div>
                        <a href="${e.link||`#courses`}" target="_blank" rel="noopener" class="pw-sidebar-enroll-btn">
                            Enroll Now
                        </a>
                    </div>
                </div>
            `).join(``)}let A=document.getElementById(`pw-sidebar-banner-container`);if(A)if(n.sidebarBannerImage){let e=n.sidebarBannerLink||`#`,t=e.includes(`youtube.com`)||e.includes(`youtu.be`)?`
                    <div class="yt-play-overlay" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 64px; height: 64px; background: rgba(255,255,255,0.15); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 32px rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.3); transition: all 0.3s ease; pointer-events: none;">
                        <svg viewBox="0 0 24 24" width="32" height="32" fill="#ef4444" style="margin-left: 4px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </div>
                `:``;A.innerHTML=`
                    <style>
                        .sidebar-banner-link-wrapper:hover .yt-play-overlay {
                            transform: translate(-50%, -50%) scale(1.1) !important;
                            background: rgba(255,255,255,0.25) !important;
                            border-color: rgba(255,255,255,0.5) !important;
                        }
                    </style>
                    <a href="${e}" target="_blank" rel="noopener noreferrer" class="sidebar-banner-link-wrapper" style="display: block; width: 100%; position: relative;">
                        <img loading="lazy" src="${n.sidebarBannerImage}" alt="Promo Banner" style="width: 100%; display: block; border-radius: 12px; object-fit: cover;" />
                        ${t}
                    </a>
                `,A.style.display=`block`}else A.style.display=`none`,A.innerHTML=``;_.innerHTML=`
            <div class="pw-article-breadcrumbs">
                <a href="/">Home</a> &rsaquo; <button id="btn-bc-blogs" style="background:none;border:none;color:#2563eb;cursor:pointer;padding:0;">Blogs</button> &rsaquo; <span style="color:#64748b;">${n.title}</span>
            </div>

            <h1 class="pw-article-h1" style="font-size:2.5rem; margin: 1rem 0; color:#1e293b; font-weight:800;">${n.title}</h1>
            
            <!-- Before: By <strong>author</strong> • 📅 date ('Recently' when there was no date) -->
            <div class="pw-article-meta-header" style="margin-bottom: 2rem; color: #64748b; font-size: 0.95rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 1rem;">
                ${S(n)}
            </div>

            ${f(n.coverImage)?`
                <div class="pw-article-cover-banner" style="margin-bottom: 2rem; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);">
                    <img loading="lazy" src="${n.coverImage}" alt="${n.title}" style="width: 100%; display: block;" />
                </div>
            `:``}

            <div class="pw-article-body" style="font-size: 1.1rem; line-height: 1.8; color: #334155;">
                ${r}
            </div>

            <div class="pw-article-footer-bar" style="margin-top: 3rem; padding-top: 2rem; border-top: 1px solid #e2e8f0;">
                <button id="btn-close-modal-bottom" class="btn btn-primary" style="background: #16a34a; border: none; padding: 0.75rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer;">
                    &larr; Back to All Blogs
                </button>
            </div>
        `;let j=u.filter(e=>e.id!==n.id).slice(0,3);v.innerHTML=`
            <h3 class="pw-related-title" style="margin-bottom: 1.5rem; color: #1e293b;">Related Articles</h3>
            <div class="pw-related-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem;">
                ${j.map(e=>{let t=f(e.coverImage)?`<img loading="lazy" src="${e.coverImage}" alt="${e.title}" style="width:100%; height:160px; object-fit:cover;" />`:`<div style="width:100%; height:120px; background:#1e293b; display:flex; flex-direction:column; align-items:center; justify-content:center; color:#facc15; font-size:0.8rem; font-weight:600; padding:1rem; text-align:center;">
                            <span>🎨 Banner Recreate Needed</span>
                            <span style="font-size:0.7rem; color:#94a3b8; font-weight:normal; margin-top:2px;">(Link expired)</span>
                           </div>`;return`
                    <div class="pw-related-card btn-open-blog" data-blog-id="${e.id}" style="cursor:pointer; background:white; border-radius:12px; overflow:hidden; box-shadow:0 4px 6px -1px rgba(0,0,0,0.1); border:1px solid #e2e8f0; transition: transform 0.2s;">
                        ${t}
                        <div class="pw-related-info" style="padding: 1rem;">
                            <h4 style="margin:0 0 0.5rem 0; font-size:1.05rem; color:#1e293b;">${e.title}</h4>
                            <span style="font-size:0.85rem; color:#64748b;">${e.date?.toDate?e.date.toDate().toLocaleDateString():`Recently`}</span>
                        </div>
                    </div>
                `}).join(``)}
            </div>
        `,h.style.display=`none`,g.style.display=`block`;let M=document.getElementById(`blogs`);M?M.scrollIntoView({behavior:`smooth`}):window.scrollTo({top:0,behavior:`smooth`}),document.getElementById(`btn-bc-blogs`)?.addEventListener(`click`,w),document.getElementById(`btn-close-modal-bottom`)?.addEventListener(`click`,w),v.querySelectorAll(`.btn-open-blog`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation();let n=e.getAttribute(`data-blog-id`);n&&C(n)})})}function w(){g.style.display=`none`,h.style.display=`block`,document.title=`IIT JEE, NEET & Foundation Blogs | EduRain`;let e=document.querySelector(`meta[name="description"]`);e&&(e.content=`Read blogs on IIT JEE preparation, NEET exam strategy, and Foundation (6th-12th) study guides`);let t=document.getElementById(`blogs`);t&&t.scrollIntoView({behavior:`smooth`})}function T(){m.querySelectorAll(`.er-pw-blog-card`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault(),t.stopPropagation();let n=e.getAttribute(`data-blog-id`);n&&C(n)})})}}export{m as initBlogs,d as renderBlogs};