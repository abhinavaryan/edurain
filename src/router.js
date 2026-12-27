// Global Shell Components (Eagerly loaded)
import { renderNavbar, initNavbar } from './components/navbar.js';
import { renderFooter, initFooter } from './components/footer.js';
import { renderAuthModal, initAuthModal } from './components/authModal.js';
import { initIosAppPopup } from './components/iosAppPopup.js';

// Helper to update SEO meta tags dynamically (DO NOT CHANGE)
function setMetaTags(title, description, canonicalUrl) {
  document.title = title;
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.name = 'description';
    document.head.appendChild(metaDesc);
  }
  metaDesc.content = description;

  if (canonicalUrl) {
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.rel = 'canonical';
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.href = canonicalUrl;
  }
}

// Caching Object
const routeCache = {};

const routes = {
  '/': {
    load: async () => {
      const [
        { renderBanner, initBanner },
        { renderPopularCourses },
        { renderFreeDemo },
        { renderFaculty, initFaculty },
        { renderHomeReviews, initHomeReviews },
        { renderImpact, initImpact },
        { renderAppDownload },
        { renderFAQ, initFAQ }
      ] = await Promise.all([
        import('./components/banner.js'),
        import('./components/popularCourses.js'),
        import('./components/freeDemo.js'),
        import('./components/faculty.js'),
        import('./components/homeReviews.js'),
        import('./components/impact.js'),
        import('./components/appDownload.js'),
        import('./components/faq.js')
      ]);
      return {
        // Before: render: () => renderBanner() + renderPopularCourses() + renderFreeDemo() + renderFaculty() + renderHomeReviews() + renderImpact() + renderAppDownload(),
        render: () => renderBanner() + renderPopularCourses() + renderFreeDemo() + renderFaculty() + renderHomeReviews() + renderImpact() + renderFAQ('HOME') + renderAppDownload(),
        postRender: () => {
          // Before: initBanner(); initFaculty(); initHomeReviews(); initImpact(); initScrollReveal();
          initBanner(); initFaculty(); initHomeReviews(); initImpact(); initFAQ(); initScrollReveal();
          setMetaTags("Best Online Coaching for IIT-JEE, NEET & Class 6-12 | EduRain", "EduRain is an online education platform providing academic learning and exam preparation for Class 6–12, Foundation, NEET and IIT-JEE.", "https://www.edurain.in/");
        }
      };
    }
  },
  '/courses': {
    load: async () => {
      // Before the web app's courses: const { renderCourses, initCourses } = await import('./components/courses.js');
      const [{ renderCourses, initCourses }, { refreshCategoryTiles }] = await Promise.all([import('./components/courses.js'), import('./components/categoryCourses.js')]);
      return {
        render: () => renderCourses(),
        postRender: () => {
          initCourses();
          refreshCategoryTiles(null);
          setMetaTags("Explore Our All Courses – IIT JEE, NEET & Foundation (Class 6-12)", "Explore IIT JEE, NEET & Foundation courses for Class 6-12 with expert faculty, structured curriculum & proven results. Take the first step toward success", "https://www.edurain.in/courses");
        }
      };
    }
  },
  '/blogs': {
    load: async () => {
      const { renderBlogs, initBlogs } = await import('./components/blogs.js');
      return {
        render: () => renderBlogs(),
        postRender: () => {
          initBlogs();
          // Name + mobile form (same as the web app mock test popup, same Google Sheet) 5 s after a blog page opens
          import('./components/blogLeadPopup.js').then((m) => m.scheduleBlogLeadPopup()).catch(() => {});
          if (window.location.pathname === '/blogs' || window.location.pathname === '/blogs/') {
            setMetaTags("IIT JEE, NEET & Foundation Blogs | EduRain", "Read blogs on IIT JEE preparation, NEET exam strategy, and Foundation (6th-12th) study guides", "https://www.edurain.in/blogs");
          }
        }
      };
    }
  },

  '/about-us': {
    load: async () => {
      const { renderAbout } = await import('./components/about.js');
      return { 
        render: () => renderAbout(), 
        postRender: () => setMetaTags("About Us | EduRain's Mission to Make Learning Accessible", "At EduRain, our mission is to make quality education accessible for every student from Class 6-12 foundation to IIT-JEE & NEET success. Know our story", "https://www.edurain.in/about-us") 
      };
    }
  },

  '/contact-us': {
    load: async () => {
      const { renderContact, initContact } = await import('./components/contact.js');
      return {
        render: () => renderContact(),
        postRender: () => { 
          initContact(); 
          setMetaTags("Contact Us | Get in Touch with EduRain", "Have questions about our courses for Class 6-12, IIT-JEE or NEET? Contact EduRain's team for admissions support, course details or a free demo class", "https://www.edurain.in/contact-us"); 
        }
      };
    }
  },
  '/privacy': {
    load: async () => {
      const { renderPrivacy } = await import('./components/privacy.js');
      return { render: () => renderPrivacy(), postRender: () => setMetaTags("Privacy Policy - EduRain", "Privacy policy of EduRain", "https://www.edurain.in/privacy") };
    }
  },
  '/terms': {
    load: async () => {
      const { renderTerms } = await import('./components/terms.js');
      return { render: () => renderTerms(), postRender: () => setMetaTags("Terms and Conditions - EduRain", "Terms and conditions of use for Edurain") };
    }
  },
  '/refund-policy': {
    load: async () => {
      const { renderRefund } = await import('./components/refund.js');
      return { render: () => renderRefund(), postRender: () => setMetaTags("Refund/Cancellation Policy - EduRain", "Refund and cancellation policy for EduRain", "https://www.edurain.in/refund-policy") };
    }
  },
  '/shipping-policy': {
    load: async () => {
      const { renderShipping } = await import('./components/shipping.js');
      return { render: () => renderShipping(), postRender: () => setMetaTags("Shipping & Delivery Policy - EduRain", "How EduRain ships and delivers printed book sets across India", "https://www.edurain.in/shipping-policy") };
    }
  },
  '/sitemap': {
    load: async () => {
      const { renderSitemap } = await import('./components/sitemap.js');
      return { render: () => renderSitemap(), postRender: () => setMetaTags("Sitemap - EduRain", "Sitemap for EduRain") };
    }
  },
  '/courses/iit-jee': {
    load: async () => {
      const [{ renderJEECourses, refreshCategoryTiles }, { initFAQ }] = await Promise.all([import('./components/categoryCourses.js'), import('./components/faq.js')]);
      return {
        render: () => renderJEECourses(),
        postRender: () => { 
            initFAQ();
            refreshCategoryTiles('JEE'); 
            setMetaTags("Best JEE Main 2027 Online Coaching and Complete Preparation with EduRain", "Prepare for JEE Main 2027 and JEE Advanced 2027 with EduRain IIT JEE online coaching. Join two-way live classes, build strong concepts, practice with mock tests, and perform confidently in the exam.", "https://www.edurain.in/courses/iit-jee"); 
            if (window.anime) {
                window.anime({
                    targets: '.er-anime-reveal',
                    translateY: [40, 0],
                    opacity: [0, 1],
                    easing: 'easeOutExpo',
                    duration: 1200,
                    delay: window.anime.stagger(150, {start: 300})
                });
            }
        }
      };
    }
  },
  '/courses/neet': {
    load: async () => {
      const [{ renderNEETCourses, refreshCategoryTiles }, { initFAQ }] = await Promise.all([import('./components/categoryCourses.js'), import('./components/faq.js')]);
      return {
        render: () => renderNEETCourses(),
        postRender: () => { 
            initFAQ();
            refreshCategoryTiles('NEET'); 
            // Old: setMetaTags("Best NEET 2027 Online Coaching and Online NEET Exam Preparation", "NEET 2027 online preparation with EduRain: structured courses, live classes, PYQs, mock tests, and exam-focused support for Class 11, 12, and dropout students.", "https://www.edurain.in/courses/neet");
            setMetaTags("Best NEET 2027 Online Coaching & Online NEET Preparation | EduRain", "NEET 2027 online preparation with EduRain: live classes, PYQs, DPPs, CBT-ready mock tests and expert faculty for Class 11, 12 and dropper students.", "https://www.edurain.in/courses/neet");
            if (window.anime) {
                window.anime({
                    targets: '.er-anime-reveal',
                    translateY: [40, 0],
                    opacity: [0, 1],
                    easing: 'easeOutExpo',
                    duration: 1200,
                    delay: window.anime.stagger(150, {start: 300})
                });
            }
        }
      };
    }
  },
  '/courses/foundation': {
    load: async () => {
      const [{ renderFoundationCourses, refreshCategoryTiles }, { initFAQ }] = await Promise.all([import('./components/categoryCourses.js'), import('./components/faq.js')]);
      return {
        render: () => renderFoundationCourses(),
        postRender: () => { 
            initFAQ();
            refreshCategoryTiles('FOUNDATION'); 
            // Old: setMetaTags("Best Online Coaching for Class 6 to 12 | CBSE, ICSE, UP Board", "Best online coaching for class 6 to 12. Live classes, tests, and doubt support for CBSE, ICSE, and UP Board students. Best CBSE Class 10 online coaching 2027.", "https://www.edurain.in/courses/foundation");
            setMetaTags("Best Online Coaching for Class 6 to 12 | CBSE, ICSE, UP Board", "Online coaching for Class 6 to 12 with live classes, DPPs, weekly tests and doubt support for CBSE, ICSE and UP Board. Book a free demo class today.", "https://www.edurain.in/courses/foundation");
            if (window.anime) {
                window.anime({
                    targets: '.er-anime-reveal',
                    translateY: [40, 0],
                    opacity: [0, 1],
                    easing: 'easeOutExpo',
                    duration: 1200,
                    delay: window.anime.stagger(150, {start: 300})
                });
            }
        }
      };
    }
  },
  '/courses/class-11-12': {
    load: async () => {
      const [{ renderClass1112Courses, refreshCategoryTiles }, { initFAQ }] = await Promise.all([import('./components/categoryCourses.js'), import('./components/faq.js')]);
      return {
        render: () => renderClass1112Courses(),
        postRender: () => {
            initFAQ();
            refreshCategoryTiles('CLASS 11-12');
            setMetaTags("Online Coaching for Class 11 and 12 | PCMB Batches | EduRain", "EduRain batches for Class 11 and 12 in Physics, Chemistry, Maths and Biology with live classes, recorded lectures, tests and doubt support.", "https://www.edurain.in/courses/class-11-12");
        }
      };
    }
  },
  '/blogadmin': {
    load: async () => {
      const { renderBlogAdmin, initBlogAdmin } = await import('./components/blogAdmin.js');
      return { render: () => renderBlogAdmin(), postRender: () => initBlogAdmin() };
    }
  },
  '/blogadmin/login': {
    load: async () => {
      const { renderBlogAdminLogin, initBlogAdminLogin } = await import('./components/blogAdminLogin.js');
      return { render: () => renderBlogAdminLogin(), postRender: () => initBlogAdminLogin() };
    }
  },
  '/study': {
    load: async () => {
      window.location.href = 'https://edurain.in/webapp';
      return { render: () => '', postRender: () => {} };
    }
  },
  '/webapp': {
    load: async () => {
      window.location.href = 'https://edurain.in/webapp';
      return { render: () => '', postRender: () => {} };
    }
  }
};

// Admin Route Aliases (Supports /blogs-admin, /blog-admin, /admin, /blogsadmin, /blogs/admin)
routes['/blog-admin'] = routes['/blogadmin'];
routes['/blogs-admin'] = routes['/blogadmin'];
routes['/blogsadmin'] = routes['/blogadmin'];
routes['/admin'] = routes['/blogadmin'];
routes['/blogs/admin'] = routes['/blogadmin'];

routes['/blog-admin/login'] = routes['/blogadmin/login'];
routes['/blogs-admin/login'] = routes['/blogadmin/login'];
routes['/blogsadmin/login'] = routes['/blogadmin/login'];
routes['/admin/login'] = routes['/blogadmin/login'];
routes['/blogs/admin/login'] = routes['/blogadmin/login'];

// Removed DEV ONLY block for /study as it is now a separate React app

// ── Scroll reveal for .er-reveal elements ──
function initScrollReveal() {
  const els = document.querySelectorAll('.er-reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

// Global prefetch utility
window.prefetchRoute = (path) => {
  if (routes[path] && !routeCache[path]) {
    routes[path].load(); // Trigger the import without waiting for render
  }
};

export const navigateTo = (path) => {
  window.history.pushState({}, "", path);
  if (window.renderRoute) {
    window.renderRoute();
  }
};

export const initRouter = () => {
  const app = document.getElementById('app');
  let isInitialLoad = true;

  // Handle GitHub Pages 404 redirect hack
  const urlParams = new URLSearchParams(window.location.search);
  const redirectPath = urlParams.get('p');
  if (redirectPath) {
    window.history.replaceState(null, null, redirectPath);
  }

  // Intercept all clicks and handle intent-based prefetching
  document.body.addEventListener('mouseover', e => {
    const link = e.target.closest('a');
    if (link && link.href) {
      try {
        const url = new URL(link.href);
        if (url.origin === window.location.origin) {
          let path = url.pathname;
          if (path.endsWith('/') && path !== '/') path = path.slice(0, -1);
          window.prefetchRoute(path);
        }
      } catch (err) {}
    }
  });

  document.body.addEventListener('click', e => {
    if (e.defaultPrevented) return;
    const link = e.target.closest('a');
    if (link && link.href) {
      const hrefAttr = link.getAttribute('href');
      if (hrefAttr === '#') return; // Ignore empty hash links used for JS actions
      
      try {
        const url = new URL(link.href);
        // Ensure it's the same origin
        if (url.origin === window.location.origin) {
          // Exclude target="_blank" and standalone multi-page folders
          if (link.target === "_blank") return;
          if (url.pathname.startsWith('/jeecourse') || 
              url.pathname.startsWith('/neetcourse') || 
              url.pathname.startsWith('/foundationcourse') ||
              url.pathname.startsWith('/webapp') ||
              url.pathname.startsWith('/study')) {
             return; 
          }
          // Prevent full page reload
          e.preventDefault();
          navigateTo(url.pathname);
        }
      } catch (err) {
        // Ignore invalid URLs
      }
    }
  });

  window.renderRoute = async () => {
    let path = window.location.pathname;
    const originalPath = path;
    
    // Normalize path
    if (path === '' || path === '/') {
      path = '/';
    } else if (path.endsWith('/')) {
      path = path.slice(0, -1);
    }

    // Remove trailing slash from URL bar silently
    if (originalPath !== path && path !== '/') {
      window.history.replaceState(window.history.state, "", path + window.location.search + window.location.hash);
    }

    let routeConfig = routes[path];
    
    // Explicitly check for admin routes before generic /blogs/ prefix
    if (!routeConfig && (path === '/blogs/admin' || path === '/blogs/admin/')) {
      routeConfig = routes['/blogadmin'];
    } else if (!routeConfig && (path === '/blogs/admin/login' || path === '/blogs/admin/login/')) {
      routeConfig = routes['/blogadmin/login'];
    } else if (!routeConfig && path.startsWith('/blogs/')) {
      routeConfig = routes['/blogs'];
    }
    
    let route;
    
    if (routeConfig) {
      if (!routeCache[path]) {
        routeCache[path] = await routeConfig.load();
      }
      route = routeCache[path];
    } else {
      route = {
        render: () => `<div class="page-404"><h1>404</h1><p>Page not found</p><a href="/" class="btn btn-accent">Go Home</a></div>`,
        postRender: () => { }
      };
    }

    // Hydration check: On initial page load, if #app is already prerendered by SSG,
    // only preserve DOM nodes if the prerendered HTML actually matches the current route.
    // If arriving via GitHub Pages 404 redirect (?p=...) or visiting an admin/dynamic page,
    // we MUST execute full client render so user doesn't get stuck on the homepage.
    const isFrom404Redirect = Boolean(urlParams.get('p'));
    const isAdminRoute = path.includes('admin');
    const isPrerenderedMatch = !isFrom404Redirect && !isAdminRoute && (
      (path === '/' && app.querySelector('.banner-section')) ||
      (path.startsWith('/courses') && app.querySelector('.courses-section')) ||
      (path === '/about-us' && app.querySelector('.about-section')) ||
      (path === '/contact-us' && app.querySelector('.contact-section')) ||
      (['/privacy', '/terms', '/refund-policy', '/shipping-policy'].includes(path) && app.querySelector('.er-privacy-section')) ||
      (path === '/sitemap' && app.querySelector('.er-sitemap-section'))
    );

    if (isInitialLoad && isPrerenderedMatch) {
      isInitialLoad = false;
      initNavbar();
      initAuthModal();
      initFooter();
      initIosAppPopup();
      if (route.postRender) route.postRender();
      if (window.observeFadeElements) {
        window.observeFadeElements();
      }
      return;
    }
    isInitialLoad = false;

    const isStandalonePage = isAdminRoute;
    const navbarHTML = isStandalonePage ? '' : renderNavbar();
    const footerHTML = isStandalonePage ? '' : renderFooter();
    const authModalHTML = (!isAdminRoute && import.meta.env.DEV) ? renderAuthModal() : '';
    
    const pageHTML = route.render();

    app.innerHTML = `
      ${navbarHTML}
      <main class="main-content fade-in-section" ${isStandalonePage ? 'style="padding:0; margin:0; max-width: 100%;"' : ''}>
        ${pageHTML}
      </main>
      ${footerHTML}
      ${authModalHTML}
    `;

    requestAnimationFrame(() => {
      const main = app.querySelector('.main-content');
      if (main) main.classList.add('visible');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      try {
        const linkPath = new URL(link.href).pathname;
        const normalizedLinkPath = linkPath.endsWith('/') && linkPath !== '/' ? linkPath.slice(0, -1) : linkPath;
        link.classList.toggle('active', normalizedLinkPath === path);
      } catch (e) {}
    });

    window.scrollTo({ top: 0, behavior: 'instant' });

    initNavbar();
    initAuthModal();
    initFooter();
    initIosAppPopup();
    route.postRender();

    if (window.observeFadeElements) {
      window.observeFadeElements();
    }
  };

  window.addEventListener('popstate', window.renderRoute);
  window.renderRoute().finally(() => {
    document.documentElement.classList.remove('er-blogs-loading');
    const p = document.getElementById('blogs-page-preloader');
    if (p) p.remove();
  });
};
