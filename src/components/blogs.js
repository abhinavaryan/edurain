import coursesData from '../data/courses.json'; // old fixed list: still found for blogs saved with its ids (see sidebarCourses)
import { sidebarCourses } from '../data/webappCourses.js';
import blogS3MigrationMap from '../data/blog_s3_migration_map.json';
import { db } from '../firebase/config.js';
import { collection, getDocs, query, orderBy, where } from 'firebase/firestore';
import { toCdnUrl } from '../utils/s3Upload.js';
import { BLOG_REDIRECTS } from '../data/blogRedirects.js';
import { mediaTopHtml, mediaGalleryHtml, mediaSidebarHtml, initBlogMedia, stopBlogMedia } from './blogMedia.js'; // Events: photos and videos

const POPULAR_TAGS = [
    "All Blogs",
    "Study Hacks",
    "JEE Mains PYQ",
    "NEET Test Series",
    "CBSE Class 10 PYQ",
    "CBSE Class 12 PYQ",
    "Foundation 9th-10th"
];

let liveBlogsData = []; // To store fetched blogs

export function renderBlogs() {
    const tagsHtml = POPULAR_TAGS.map((tag, idx) => `
        <button class="er-tag-pill ${idx === 0 ? 'active' : ''}" data-tag="${tag}">
            ${tag}
        </button>
    `).join('');

    // Before: const recommendedCourses = coursesData.slice(0, 3);
    const recommendedCourses = sidebarCourses();
    const recommendedCoursesHtml = recommendedCourses.map(course => `
        <div class="pw-sidebar-course-card">
            <img loading="lazy" src="${course.thumbnail}" alt="${course.title}" class="pw-sidebar-course-img" />
            <div class="pw-sidebar-course-info">
                <h4 class="pw-sidebar-course-title">${course.title}</h4>
                <div class="pw-sidebar-course-price">
                    <span class="price-current">${course.price}</span>
                    <span class="price-discount-badge">25% OFF</span>
                </div>
                <a href="${course.link || '#courses'}" target="_blank" rel="noopener" class="pw-sidebar-enroll-btn">
                    Enroll Now
                </a>
            </div>
        </div>
    `).join('');

    return `
        <section class="blogs-section" id="blogs">
            <div class="er-pw-blog-container" id="blog-list-view">
                
                <!-- PW Style Hero Header -->
                <div class="er-pw-blog-hero">
                    <!-- Before: <h1 class="er-pw-blog-title">EduRain Blog</h1> -->
                    <h1 class="er-pw-blog-title">EduRain Blogs &amp; Events</h1>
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
                            ${tagsHtml}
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
                            <!-- Events: photos and videos of an event blog (wide screens, in place of the courses) -->
                            <div id="pw-sidebar-media-container"></div>
                            <div class="pw-sidebar-widget">
                                <div class="pw-sidebar-widget-header">
                                    <h3>Recommended for you</h3>
                                    <a href="/courses" class="pw-see-all">See All &rarr;</a>
                                </div>
                                <div class="pw-sidebar-courses-list" id="pw-sidebar-courses-list">
                                    ${recommendedCoursesHtml}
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
    `;
}

function hasValidCover(url) {
    if (!url || typeof url !== 'string') return false;
    if (url.includes('phototourl.com')) return false;
    return url.includes('cloudfront.net') || url.includes('edurain-notification.s3');
}

function renderBlogGridItems(blogs) {
    if (!blogs || blogs.length === 0) {
        return `
            <div class="er-no-blogs-found" style="text-align: center; padding: 3rem; color: #94a3b8;">
                <h3>No articles found</h3>
                <p>Try searching for a different keyword or selecting another tag.</p>
            </div>
        `;
    }

    const items = blogs.map(blog => {
        let dateStr = 'Recently';
        if (blog.date) {
            // Check if it's a Firestore Timestamp
            const d = blog.date.toDate ? blog.date.toDate() : new Date(blog.date);
            dateStr = d.toLocaleDateString('en-IN', {
                year: 'numeric', month: 'long', day: 'numeric'
            });
        }

        const validCover = hasValidCover(blog.coverImage);
        const coverHtml = validCover
            ? `
                <div class="er-pw-card-cover">
                    <img loading="lazy" src="${blog.coverImage}" alt="${blog.title}" class="er-pw-card-img" style="width:100%; height:auto; object-fit:contain;" />
                    <span class="er-pw-card-badge">${blog.category || 'Exam Prep'}</span>
                </div>
            `
            : `
                <div class="er-pw-card-cover" style="position:relative; width:100%; height:180px; background:rgba(15,23,42,0.6); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:1.2rem; border-bottom:1px dashed rgba(255,255,255,0.15);">
                    <span class="er-pw-card-badge" style="position:absolute; top:12px; left:12px;">${blog.category || 'Exam Prep'}</span>
                    <div style="width:42px; height:42px; border-radius:50%; background:rgba(234,179,8,0.15); display:flex; align-items:center; justify-content:center; margin-bottom:0.5rem; border:1px solid rgba(234,179,8,0.3);">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                    </div>
                    <span style="font-size:0.85rem; font-weight:700; color:#facc15; letter-spacing:0.02em;">Banner Recreate Needed</span>
                    <span style="font-size:0.75rem; color:#94a3b8; margin-top:3px;">Original Cloudflare link expired</span>
                </div>
            `;

        return `
            <div class="er-pw-blog-card glass-card" data-blog-id="${blog.id}" style="cursor:pointer; animation: fadeIn 0.5s ease forwards;">
                ${coverHtml}
                <div class="er-pw-card-body">
                    <h3 class="er-pw-card-title" style="font-size:1.2rem; margin-bottom:0.5rem;">${blog.title}</h3>
                    <p class="er-pw-card-excerpt" style="font-size:0.95rem; color:#64748b; margin-bottom:1rem; display:-webkit-box; -webkit-line-clamp:3; line-clamp:3; -webkit-box-orient:vertical; overflow:hidden;">${blog.excerpt || ''}</p>
                    <div class="er-pw-card-meta" style="color: #fbbf24;">
                        <span class="er-pw-card-author">By ${blog.author || 'EduRain Team'}</span>
                        <span class="er-pw-card-date">${dateStr}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    return `
        <div class="er-pw-blogs-grid">
            ${items}
        </div>
    `;
}

export async function initBlogs() {
    const searchInput = document.getElementById('er-blog-search-input');
    const tagsContainer = document.getElementById('er-tags-container');
    const gridContainer = document.getElementById('er-blogs-grid-container');
    const listView = document.getElementById('blog-list-view');
    const readerView = document.getElementById('blog-reader-view');
    const modalMain = document.getElementById('pw-reader-main-content');
    const modalRelated = document.getElementById('pw-reader-related-container');

    if (!gridContainer || !readerView) return;

    let activeTag = "All Blogs";
    let searchQuery = "";

    // Fetch live blogs from Firestore
    try {
        const blogsRef = collection(db, 'blogs');
        // Only order by date. Filtering by status is done client-side to avoid manual Firestore Index creation.
        const q = query(blogsRef, orderBy('date', 'desc'));
        const snapshot = await getDocs(q);

        liveBlogsData = snapshot.docs
            .map(doc => {
                const data = doc.data();
                const mapped = blogS3MigrationMap[doc.id];
                let coverImage = (mapped && mapped.s3Cover) ? mapped.s3Cover : data.coverImage;
                coverImage = toCdnUrl(coverImage);
                const sidebarBannerImage = toCdnUrl(data.sidebarBannerImage);
                return { id: doc.id, ...data, coverImage, sidebarBannerImage };
            })
            // Before: .filter(b => b.status === 'published'); // Client-side filter
            // On your computer (npm run dev) drafts are listed too, marked [Draft], to check an event before publishing it
            .filter(b => b.status === 'published' || (import.meta.env.DEV && b.status === 'draft'))
            .map(b => (import.meta.env.DEV && b.status === 'draft' ? { ...b, title: `[Draft] ${b.title}` } : b));
        // Old copy of a moved blog is not listed: its address opens the new blog (SEO pack: 301 redirect)
        liveBlogsData = liveBlogsData.filter(b => !BLOG_REDIRECTS[b.slug]);
            
        const uniqueCategories = [...new Set(liveBlogsData.map(b => b.category).filter(c => c))];
        if (tagsContainer) {
            tagsContainer.innerHTML = `
                <button class="er-tag-pill active" data-tag="All Blogs">All Blogs</button>
                ${uniqueCategories.map(cat => `<button class="er-tag-pill" data-tag="${cat}">${cat}</button>`).join('')}
            `;
        }

        filterAndRender();

        // Check if URL has a slug or ID on initial load
        const pathParts = window.location.pathname.split('/');
        if (pathParts.length > 2 && pathParts[1] === 'blogs') {
            const initialSlug = pathParts[2];
            if (BLOG_REDIRECTS[initialSlug]) {
                window.location.replace(`/blogs/${BLOG_REDIRECTS[initialSlug]}`);
                return;
            }
            openBlog(initialSlug, false);
        } else {
            // Fallback for old hash URLs
            const hashParts = window.location.hash.split('?')[0].split('/');
            if (hashParts.length > 1 && hashParts[0] === '#blogs') {
                const initialBlogId = hashParts[1];
                openBlog(initialBlogId, false);
            }
        }

    } catch (error) {
        console.error("Error fetching blogs:", error);
        gridContainer.innerHTML = `<div style="text-align: center; padding: 2rem; color: #ef4444;">Failed to load blogs. Please try again later.</div>`;
    }

    function filterAndRender() {
        let filtered = liveBlogsData.filter(b => {
            // In Firestore schema, tags is an array. Handling both array and string (for old data)
            const tags = Array.isArray(b.tags) ? b.tags.map(t => t.toLowerCase()) : ((b.tag || '').toLowerCase().split(',').map(t => t.trim()));

            const matchesTag = (activeTag === "All Blogs") ||
                (b.category && b.category.toLowerCase().includes(activeTag.toLowerCase())) ||
                (tags.includes(activeTag.toLowerCase())) ||
                (b.title && b.title.toLowerCase().includes(activeTag.toLowerCase()));

            const matchesQuery = !searchQuery ||
                (b.title && b.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (b.excerpt && b.excerpt.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (b.category && b.category.toLowerCase().includes(searchQuery.toLowerCase()));

            return matchesTag && matchesQuery;
        });

        gridContainer.innerHTML = renderBlogGridItems(filtered);
        attachCardClickListeners();
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.trim();
            filterAndRender();
        });
    }

    if (tagsContainer) {
        tagsContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.er-tag-pill');
            if (!btn) return;

            tagsContainer.querySelectorAll('.er-tag-pill').forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            activeTag = btn.getAttribute('data-tag');
            filterAndRender();
        });
    }

    // SEO pack: author name, photo, bio, published and updated date (each one only when it is filled)
    function authorHeaderHtml(blog) {
        const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        const day = (v) => {
            const d = v ? (v.toDate ? v.toDate() : new Date(v)) : null;
            return d && !isNaN(d) ? d.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : '';
        };
        const author = blog.author || 'EduRain Team';
        const published = day(blog.date);
        const updated = day(blog.updatedAt);
        const parts = [`<span>By <strong>${esc(author)}</strong></span>`];
        if (published) parts.push(`<span>Published ${published}</span>`);
        if (updated && updated !== published) parts.push(`<span>Updated ${updated}</span>`);
        return `
                <div style="display: flex; gap: 12px; align-items: center;">
                    ${blog.authorImage ? `<img src="${esc(blog.authorImage)}" alt="${esc(author)}" width="44" height="44" loading="lazy" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover;">` : ''}
                    <div>
                        <div style="display: flex; gap: 10px; flex-wrap: wrap;">${parts.join('<span>•</span>')}</div>
                        ${blog.authorBio ? `<p style="margin: 0.3rem 0 0; font-size: 0.9rem;">${esc(blog.authorBio)}</p>` : ''}
                    </div>
                </div>`;
    }

    function openBlog(blogId, updateUrl = true) {
        const blog = liveBlogsData.find(b => b.id === blogId || b.slug === blogId);
        if (!blog) return;

        if (updateUrl) {
            const identifier = blog.slug || blog.id;
            window.history.pushState({}, "", `/blogs/${identifier}`);
        }

        let dateStr = 'Recently';
        if (blog.date) {
            const d = blog.date.toDate ? blog.date.toDate() : new Date(blog.date);
            dateStr = d.toLocaleDateString('en-IN', {
                year: 'numeric', month: 'long', day: 'numeric'
            });
        }

        // Support both old JSON format and new Quill HTML format
        let contentHtml = '';
        if (Array.isArray(blog.content)) {
            // Old JSON array of objects format
            contentHtml = blog.content.map(block => {
                if (block.type === 'heading') return `<h3 class="pw-article-h3">${block.text}</h3>`;
                return `<p class="pw-article-p">${block.text}</p>`;
            }).join('');
        } else {
            // New Quill HTML format
            contentHtml = `<div class="quill-content">${blog.content || `<p class="pw-article-p">${blog.excerpt}</p>`}</div>`;
        }

        // Convert any raw S3 URLs in content body to CloudFront CDN
        const cdnBase = (import.meta.env.VITE_CDN_URL || 'https://d26zb7slji2zmm.cloudfront.net').replace(/\/+$/, '');
        contentHtml = contentHtml.replace(/https:\/\/edurain-notification\.s3(\.[a-z0-9-]+)?\.amazonaws\.com/gi, cdnBase);

        // Inject YouTube play overlay for hyperlinked images inside blog content using robust DOM parsing
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = contentHtml;
        const ytLinks = tempDiv.querySelectorAll('a[href*="youtube.com"], a[href*="youtu.be"]');
        let styleAdded = false;
        
        ytLinks.forEach(a => {
            const img = a.querySelector('img');
            if (img && !img.parentElement.classList.contains('yt-play-overlay-wrapper')) {
                // Wrap ONLY the image in a relative container so the play button centers exactly on the image,
                // even if the <a> tag also contains paragraphs of text.
                const wrapper = document.createElement('div');
                wrapper.className = 'yt-play-overlay-wrapper';
                wrapper.style.position = 'relative';
                wrapper.style.display = 'inline-block';
                wrapper.style.width = '100%';
                wrapper.style.textAlign = 'center';
                
                // Move img inside wrapper
                img.parentNode.insertBefore(wrapper, img);
                wrapper.appendChild(img);
                
                // Create and append overlay
                const overlay = document.createElement('div');
                overlay.className = 'yt-play-overlay';
                overlay.style.cssText = 'position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 80px; height: 80px; background: rgba(255,255,255,0.15); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 32px rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.3); transition: all 0.3s ease; pointer-events: none;';
                overlay.innerHTML = '<svg viewBox="0 0 24 24" width="40" height="40" fill="#ef4444" style="margin-left: 4px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));"><path d="M8 5v14l11-7z"/></svg>';
                wrapper.appendChild(overlay);
                
                if (!styleAdded) {
                    const style = document.createElement('style');
                    style.textContent = '.yt-play-overlay-wrapper:hover .yt-play-overlay { transform: translate(-50%, -50%) scale(1.1) !important; background: rgba(255,255,255,0.25) !important; border-color: rgba(255,255,255,0.5) !important; }';
                    tempDiv.prepend(style);
                    styleAdded = true;
                }
            }
        });
        contentHtml = tempDiv.innerHTML;

        // Apply SEO Meta Tags dynamically
        const seoTitle = (blog.seo && blog.seo.metaTitle && blog.seo.metaTitle.trim()) ? blog.seo.metaTitle.trim() : (blog.title || "EduRain Blog");
        document.title = seoTitle;
        const seoDesc = (blog.seo && blog.seo.metaDescription && blog.seo.metaDescription.trim()) ? blog.seo.metaDescription.trim() : (blog.excerpt || "Read this insightful blog on EduRain");

        let metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.content = seoDesc;

        // Apply Open Graph & Twitter Tags dynamically for client-side routing
        const ogUrl = window.location.origin + `/blogs/${blog.slug || blog.id}`;
        const ogImage = blog.coverImage || window.location.origin + "/images/og-banner.webp";

        let mOgTitle = document.querySelector('meta[property="og:title"]');
        if (mOgTitle) mOgTitle.content = seoTitle;
        let mOgDesc = document.querySelector('meta[property="og:description"]');
        if (mOgDesc) mOgDesc.content = seoDesc;
        let mOgUrl = document.querySelector('meta[property="og:url"]');
        if (mOgUrl) mOgUrl.content = ogUrl;
        let mOgImage = document.querySelector('meta[property="og:image"]');
        if (mOgImage) mOgImage.content = ogImage;

        let mTwTitle = document.querySelector('meta[name="twitter:title"]');
        if (mTwTitle) mTwTitle.content = seoTitle;
        let mTwDesc = document.querySelector('meta[name="twitter:description"]');
        if (mTwDesc) mTwDesc.content = seoDesc;

        // Populate recommended courses dynamically
        const coursesListEl = document.getElementById('pw-sidebar-courses-list');
        if (coursesListEl) {
            let activeCourses = [];
            let recCoursesArray = [];
            
            if (Array.isArray(blog.recommendedCourses)) {
                recCoursesArray = blog.recommendedCourses.map(id => String(id).trim());
            } else if (typeof blog.recommendedCourses === 'string' && blog.recommendedCourses.trim() !== '') {
                recCoursesArray = blog.recommendedCourses.split(',').map(s => s.trim());
            }

            /* Before (old fixed list only):
            if (recCoursesArray.length > 0) {
                activeCourses = coursesData.filter(c => recCoursesArray.includes(String(c.id)));
            }
            if (activeCourses.length === 0) {
                activeCourses = coursesData.slice(0, 3);
            }
            */
            // The ticked web app courses (old ids still found); none: the first 3 in the CMS order
            activeCourses = sidebarCourses(recCoursesArray);

            coursesListEl.innerHTML = activeCourses.map(course => `
                <div class="pw-sidebar-course-card">
                    <img loading="lazy" src="${course.thumbnail}" alt="${course.title}" class="pw-sidebar-course-img" />
                    <div class="pw-sidebar-course-info">
                        <h4 class="pw-sidebar-course-title">${course.title}</h4>
                        <div class="pw-sidebar-course-price">
                            <span class="price-current">${course.price}</span>
                            <span class="price-discount-badge">25% OFF</span>
                        </div>
                        <a href="${course.link || '#courses'}" target="_blank" rel="noopener" class="pw-sidebar-enroll-btn">
                            Enroll Now
                        </a>
                    </div>
                </div>
            `).join('');
        }

        // Events: the blog's photos and videos in the sidebar, and the courses box hidden on wide screens (phones still see it under the blog)
        const sideMediaEl = document.getElementById('pw-sidebar-media-container');
        if (sideMediaEl) {
            sideMediaEl.innerHTML = mediaSidebarHtml(blog);
            coursesListEl?.closest('.pw-sidebar-widget')?.classList.toggle('erm-hide-wide', sideMediaEl.innerHTML.trim() !== '');
        }

        // Populate custom banner dynamically
        const bannerContainerEl = document.getElementById('pw-sidebar-banner-container');
        if (bannerContainerEl) {
            if (blog.sidebarBannerImage) {
                const targetLink = blog.sidebarBannerLink || '#';
                const isYoutube = targetLink.includes('youtube.com') || targetLink.includes('youtu.be');
                const overlayHtml = isYoutube ? `
                    <div class="yt-play-overlay" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 64px; height: 64px; background: rgba(255,255,255,0.15); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 32px rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.3); transition: all 0.3s ease; pointer-events: none;">
                        <svg viewBox="0 0 24 24" width="32" height="32" fill="#ef4444" style="margin-left: 4px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </div>
                ` : '';

                bannerContainerEl.innerHTML = `
                    <style>
                        .sidebar-banner-link-wrapper:hover .yt-play-overlay {
                            transform: translate(-50%, -50%) scale(1.1) !important;
                            background: rgba(255,255,255,0.25) !important;
                            border-color: rgba(255,255,255,0.5) !important;
                        }
                    </style>
                    <a href="${targetLink}" target="_blank" rel="noopener noreferrer" class="sidebar-banner-link-wrapper" style="display: block; width: 100%; position: relative;">
                        <img loading="lazy" src="${blog.sidebarBannerImage}" alt="Promo Banner" style="width: 100%; display: block; border-radius: 12px; object-fit: cover;" />
                        ${overlayHtml}
                    </a>
                `;
                bannerContainerEl.style.display = 'block';
            } else {
                bannerContainerEl.style.display = 'none';
                bannerContainerEl.innerHTML = '';
            }
        }

        modalMain.innerHTML = `
            <div class="pw-article-breadcrumbs">
                <a href="/">Home</a> &rsaquo; <button id="btn-bc-blogs" style="background:none;border:none;color:#2563eb;cursor:pointer;padding:0;">Blogs</button> &rsaquo; <span style="color:#64748b;">${blog.title}</span>
            </div>

            <h1 class="pw-article-h1" style="font-size:2.5rem; margin: 1rem 0; color:#1e293b; font-weight:800;">${blog.title}</h1>
            
            <!-- Before: By <strong>author</strong> • 📅 date ('Recently' when there was no date) -->
            <div class="pw-article-meta-header" style="margin-bottom: 2rem; color: #64748b; font-size: 0.95rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 1rem;">
                ${authorHeaderHtml(blog)}
            </div>

            ${hasValidCover(blog.coverImage) ? `
                <div class="pw-article-cover-banner" style="margin-bottom: 2rem; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);">
                    <img loading="lazy" src="${blog.coverImage}" alt="${blog.title}" style="width: 100%; display: block;" />
                </div>
            ` : ''}

            ${mediaTopHtml(blog) /* Events: slider of the photos and videos marked Top slider */}

            <div class="pw-article-body" style="font-size: 1.1rem; line-height: 1.8; color: #334155;">
                ${contentHtml}
            </div>

            ${mediaGalleryHtml(blog) /* Events: all photos and videos */}

            <div class="pw-article-footer-bar" style="margin-top: 3rem; padding-top: 2rem; border-top: 1px solid #e2e8f0;">
                <button id="btn-close-modal-bottom" class="btn btn-primary" style="background: #16a34a; border: none; padding: 0.75rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer;">
                    &larr; Back to All Blogs
                </button>
            </div>
        `;

        const related = liveBlogsData.filter(b => b.id !== blog.id).slice(0, 3);
        modalRelated.innerHTML = `
            <h3 class="pw-related-title" style="margin-bottom: 1.5rem; color: #1e293b;">Related Articles</h3>
            <div class="pw-related-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem;">
                ${related.map(r => {
                    const rValid = hasValidCover(r.coverImage);
                    const rImgHtml = rValid
                        ? `<img loading="lazy" src="${r.coverImage}" alt="${r.title}" style="width:100%; height:160px; object-fit:cover;" />`
                        : `<div style="width:100%; height:120px; background:#1e293b; display:flex; flex-direction:column; align-items:center; justify-content:center; color:#facc15; font-size:0.8rem; font-weight:600; padding:1rem; text-align:center;">
                            <span>🎨 Banner Recreate Needed</span>
                            <span style="font-size:0.7rem; color:#94a3b8; font-weight:normal; margin-top:2px;">(Link expired)</span>
                           </div>`;
                    return `
                    <div class="pw-related-card btn-open-blog" data-blog-id="${r.id}" style="cursor:pointer; background:white; border-radius:12px; overflow:hidden; box-shadow:0 4px 6px -1px rgba(0,0,0,0.1); border:1px solid #e2e8f0; transition: transform 0.2s;">
                        ${rImgHtml}
                        <div class="pw-related-info" style="padding: 1rem;">
                            <h4 style="margin:0 0 0.5rem 0; font-size:1.05rem; color:#1e293b;">${r.title}</h4>
                            <span style="font-size:0.85rem; color:#64748b;">${r.date?.toDate ? r.date.toDate().toLocaleDateString() : 'Recently'}</span>
                        </div>
                    </div>
                `;}).join('')}
            </div>
        `;

        initBlogMedia(blog, [modalMain, sideMediaEl]); // Events: photo viewer and videos that play in place

        listView.style.display = 'none';
        readerView.style.display = 'block';

        const blogsSection = document.getElementById('blogs');
        if (blogsSection) blogsSection.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });

        document.getElementById('btn-bc-blogs')?.addEventListener('click', closeBlog);
        document.getElementById('btn-close-modal-bottom')?.addEventListener('click', closeBlog);

        modalRelated.querySelectorAll('.btn-open-blog').forEach(c => {
            c.addEventListener('click', (e) => {
                e.stopPropagation();
                const bId = c.getAttribute('data-blog-id');
                if (bId) openBlog(bId);
            });
        });

        // URL is kept as /blogs/ per user request
    }

    function closeBlog() {
        stopBlogMedia(); // Events: no video keeps playing behind the list
        readerView.style.display = 'none';
        listView.style.display = 'block';
        // No history push needed as URL stays /blogs/

        // Reset SEO Tags to default blogs page
        document.title = "IIT JEE, NEET & Foundation Blogs | EduRain";
        let metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.content = "Read blogs on IIT JEE preparation, NEET exam strategy, and Foundation (6th-12th) study guides";

        const blogsSection = document.getElementById('blogs');
        if (blogsSection) blogsSection.scrollIntoView({ behavior: 'smooth' });
    }

    function attachCardClickListeners() {
        gridContainer.querySelectorAll('.er-pw-blog-card').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const blogId = el.getAttribute('data-blog-id');
                if (blogId) openBlog(blogId);
            });
        });
    }
}
