const fs = require('fs');
const path = require('path');
const https = require('https');

const distDir = path.join(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

const coursesData = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'src', 'data', 'courses.json'), 'utf8')
);

const faqsData = {
  ALL: [
    { question: "What courses does EduRain offer?", answer: "Covers Class 6–12 academics, Foundation courses, and NEET/IIT-JEE exam preparation." },
    { question: "Are practice tests and mock exams included in the course?", answer: "Yes, mock tests and weekly tests are available, helping NEET/IIT-JEE and board exam aspirants regularly track their preparation level and performance." },
    { question: "Are the courses live or recorded?", answer: "Yes, both are available. Students get live classes as well as recorded lectures, so they can learn in real-time or revise anytime at their own pace." },
    { question: "Can I access study material and video lectures on mobile?", answer: "Yes, both mobile apps and websites are available. Students can study from the EduRain app or directly from the website, whichever is convenient." },
    { question: "Is there a free demo class before purchasing?", answer: "Yes, EduRain offers a free demo class so students can experience the teaching style and course quality before enrolling." },
    { question: "What support is available if I have doubts during the course?", answer: "We provide dedicated doubt-clearing sessions, personal mentor support, and regular teacher interaction to ensure all your questions are answered." }
  ],
  JEE: [
    { question: "What is covered in the IIT-JEE course Mains, Advanced, or both?", answer: "We tell you exactly whether the course prepares you for JEE Mains, JEE Advanced, or both, so you know what you're signing up for." },
    { question: "Which subjects and topics are included in the IIT-JEE syllabus here?", answer: "The course covers Physics, Chemistry, and Maths as per the latest JEE syllabus, so nothing important gets missed." },
    { question: "Are live classes and recorded lectures both available for IIT-JEE prep?", answer: "Yes, you get live classes to learn in real-time, plus recorded lectures so you can revise anytime at your own pace." },
    { question: "Are mock tests and weekly tests included for JEE preparation?", answer: "Yes, regular mock tests and weekly tests are part of the course, helping you track your rank and preparation level as you go." },
    { question: "Who are the faculty teaching the IIT-JEE course?", answer: "Meet the experienced teachers behind the course because for an exam like JEE, knowing who's teaching you matters." },
    { question: "Is there a free demo class before enrolling in the IIT-JEE course?", answer: "Yes, EduRain offers a free demo class for IIT-JEE preparation so students can experience the teaching style and course quality before enrolling." }
  ],
  NEET: [
    { question: "What subjects are covered in the NEET course?", answer: "Confirms coverage of Physics, Chemistry, and Biology as per the latest NEET syllabus." },
    { question: "Are live classes and recorded lectures both available for NEET prep?", answer: "Yes, both are available. Students get live classes to learn in real-time, plus recorded lectures so they can revise anytime at their own pace." },
    { question: "Are mock tests and weekly tests included for NEET preparation?", answer: "Yes, regular mock tests and weekly tests are part of the course, helping students track their score and preparation level as they go." },
    { question: "Who are the faculty teaching the NEET course?", answer: "Addresses trust students want to know teacher experience and qualifications for a high-stakes exam such as NEET." },
    { question: "Is there a free demo class before enrolling in the NEET course?", answer: "Yes, available students can attend a free demo class first and decide if the teaching style works for them before enrolling." }
  ],
  FOUNDATION: [
    { question: "What is a Foundation course and who is it for?", answer: "The Foundation course is for students in Class 6th to 12th. It helps you understand your subjects clearly and also prepares you early for big exams such as NEET and IIT-JEE in the future." },
    { question: "Which subjects are covered in the Foundation course?", answer: "You will study Maths, Science, and English in this course. These subjects help you build a strong base for higher classes." },
    { question: "Are live classes and recorded lectures both available in the Foundation course?", answer: "Yes! You can join live classes with your teacher, and you also get recorded videos. So if you miss a class or want to revise, you can watch it again anytime." },
    { question: "Are mock tests and weekly tests included in the Foundation course?", answer: "Yes, you get weekly tests and mock tests. This helps you check how much you have learned and where you need more practice." },
    { question: "Will this course help me with my school exams too?", answer: "Yes! Along with preparing you for future big exams, this course also helps you do well in your school exams." },
    { question: "Can I try a free demo class before joining?", answer: "Yes, you can attend a free demo class first. This way, you can see how the teacher explains things before you join the full course." }
  ]
};

const routesMeta = {
  'courses': {
    title: 'Explore Our All Courses – IIT JEE, NEET & Foundation (Class 6-12)',
    ogTitle: 'All Online Coaching Courses – IIT JEE, NEET & Foundation | EduRain',
    desc: 'Explore IIT JEE, NEET & Foundation courses for Class 6-12 with expert faculty, structured curriculum & proven results. Take the first step toward success.',
    canonical: 'https://www.edurain.in/courses'
  },
  'blogs': {
    title: 'IIT JEE, NEET & Foundation Blogs | EduRain',
    ogTitle: 'IIT JEE, NEET & Class 6-12 Preparation Guides & Blogs | EduRain',
    desc: 'Read blogs on IIT JEE preparation, NEET exam strategy, and Foundation (6th-12th) study guides.',
    canonical: 'https://www.edurain.in/blogs'
  },
  'courses/iit-jee': {
    title: 'Best JEE Main 2027 Online Coaching and Complete Preparation with EduRain',
    ogTitle: 'Best JEE Main 2027 Online Coaching and Complete Preparation with EduRain',
    desc: 'Prepare for JEE Main 2027 and JEE Advanced 2027 with EduRain IIT JEE online coaching. Join two-way live classes, build strong concepts, practice with mock tests, and perform confidently in the exam.',
    canonical: 'https://www.edurain.in/courses/iit-jee'
  },
  'courses/neet': {
    // Old: title and ogTitle 'Best NEET 2027 Online Coaching and Online NEET Exam Preparation',
    // desc 'NEET 2027 online preparation with EduRain: structured courses, live classes, PYQs, mock tests, and exam-focused support for Class 11, 12, and dropout students.'
    title: 'Best NEET 2027 Online Coaching & Online NEET Preparation | EduRain',
    ogTitle: 'Best NEET 2027 Online Coaching & Online NEET Preparation | EduRain',
    desc: 'NEET 2027 online preparation with EduRain: live classes, PYQs, DPPs, CBT-ready mock tests and expert faculty for Class 11, 12 and dropper students.',
    canonical: 'https://www.edurain.in/courses/neet'
  },
  'courses/foundation': {
    title: 'Best Online Coaching for Class 6 to 12 | CBSE, ICSE, UP Board',
    ogTitle: 'Best Online Coaching for Class 6 to 12 | CBSE, ICSE, UP Board',
    // Old desc: 'Best online coaching for class 6 to 12. Live classes, tests, and doubt support for CBSE, ICSE, and UP Board students. Best CBSE Class 10 online coaching 2027.'
    desc: 'Online coaching for Class 6 to 12 with live classes, DPPs, weekly tests and doubt support for CBSE, ICSE and UP Board. Book a free demo class today.',
    canonical: 'https://www.edurain.in/courses/foundation'
  },
  'courses/class-11-12': {
    title: 'Online Coaching for Class 11 and 12 | PCMB Batches | EduRain',
    ogTitle: 'Online Coaching for Class 11 and 12 | PCMB Batches | EduRain',
    desc: 'EduRain batches for Class 11 and 12 in Physics, Chemistry, Maths and Biology with live classes, recorded lectures, tests and doubt support.',
    canonical: 'https://www.edurain.in/courses/class-11-12'
  },
  'about-us': {
    title: "About Us | EduRain's Mission to Make Learning Accessible",
    ogTitle: 'About EduRain – Democratizing Master Coaching Across India',
    desc: "At EduRain, our mission is to make quality education accessible for every student from Class 6-12 foundation to IIT-JEE & NEET success. Know our story.",
    canonical: 'https://www.edurain.in/about-us'
  },
  'contact-us': {
    title: "Contact Us | Get in Touch with EduRain",
    ogTitle: 'Contact EduRain – Admissions & Student Support',
    desc: "Have questions about our courses for Class 6-12, IIT-JEE or NEET? Contact EduRain's team for admissions support, course details or a free demo class.",
    canonical: 'https://www.edurain.in/contact-us'
  },
  'privacy': {
    title: "Privacy Policy - EduRain",
    ogTitle: "Privacy Policy - EduRain",
    desc: "Privacy policy of EduRain",
    canonical: 'https://www.edurain.in/privacy'
  },
  'terms': {
    title: "Terms and Conditions - EduRain",
    ogTitle: "Terms and Conditions - EduRain",
    desc: "Terms and conditions of use for EduRain",
    canonical: 'https://www.edurain.in/terms'
  },
  'refund-policy': {
    title: "Refund/Cancellation Policy - EduRain",
    ogTitle: "Refund & Cancellation Policy - EduRain",
    desc: "Refund and cancellation policy for EduRain",
    canonical: 'https://www.edurain.in/refund-policy'
  },
  'shipping-policy': {
    title: "Shipping & Delivery Policy - EduRain",
    ogTitle: "Shipping & Delivery Policy - EduRain",
    desc: "How EduRain ships and delivers printed book sets across India",
    canonical: 'https://www.edurain.in/shipping-policy'
  },
  'sitemap': {
    title: "Sitemap - EduRain",
    ogTitle: "Sitemap - EduRain",
    desc: "Sitemap for EduRain website and all published resources",
    canonical: 'https://www.edurain.in/sitemap'
  }
};

function fetchBlogsPage(pageToken) {
  let url = 'https://firestore.googleapis.com/v1/projects/edurain-pvt/databases/(default)/documents/blogs?pageSize=300';
  if (pageToken) url += `&pageToken=${encodeURIComponent(pageToken)}`;
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.error) return reject(new Error(json.error.message));
          resolve(json);
        } catch(e) {
          reject(e);
        }
      });
    }).on('error', err => reject(err));
  });
}

// Firestore REST returns at most one page per request (100 docs by default).
// Follow nextPageToken so blogs beyond the first page also get static pages,
// otherwise GitHub Pages serves them with a 404 status.
async function fetchBlogs() {
  const documents = [];
  let pageToken;
  do {
    const json = await fetchBlogsPage(pageToken);
    documents.push(...(json.documents || []));
    pageToken = json.nextPageToken;
  } while (pageToken);
  return documents;
}

// -------------------------------------------------------------
// Prerendering HTML Builders (SSG)
// Real components are imported dynamically inside generate()
// -------------------------------------------------------------

const blogLoadingHeadSnippet = `
<style>
  html.er-blogs-loading #app > main {
    visibility: hidden;
  }
  html.er-blogs-loading {
    background-color: #0b0f19 !important;
  }
  #blogs-page-preloader {
    display: none;
  }
  html.er-blogs-loading #blogs-page-preloader {
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: #0b0f19;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
  }
  .er-spin-loader {
    width: 44px;
    height: 44px;
    border: 3.5px solid rgba(250, 204, 21, 0.15);
    border-top-color: #facc15;
    border-radius: 50%;
    animation: er-spin 0.75s linear infinite;
  }
  @keyframes er-spin {
    to { transform: rotate(360deg); }
  }
</style>
<script>
  document.documentElement.classList.add('er-blogs-loading');
  setTimeout(function () {
    document.documentElement.classList.remove('er-blogs-loading');
    var p = document.getElementById('blogs-page-preloader');
    if (p) p.remove();
  }, 4000);
</script>
<noscript>
  <style>
    html.er-blogs-loading #app > main { visibility: visible !important; }
    #blogs-page-preloader { display: none !important; }
  </style>
</noscript>
`;

const blogPreloaderBody = `
<div id="blogs-page-preloader">
  <div class="er-spin-loader"></div>
  <div style="color: #94a3b8; font-size: 0.95rem; font-family: system-ui, -apple-system, sans-serif; font-weight: 500; letter-spacing: 0.5px;">Loading EduRain Blog...</div>
</div>
`;

// Prerendered blog pages include smooth preloader overlay for visitors while keeping full HTML for crawlers

function prerenderBlogList(blogs) {
  const cardsHtml = blogs.map(b => {
    return `
      <article class="glass-card blog-card" style="padding: 1.5rem; border-radius: 16px; display: flex; flex-direction: column;">
        ${b.image ? `<img loading="lazy" src="${b.image}" alt="${b.title}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 1.2rem;" />` : ''}
        <h2 style="font-size: 1.3rem; font-weight: 700; color: #f8fafc; line-height: 1.4; margin-bottom: 0.8rem;">
          <a href="/blogs/${b.slug}" style="color: inherit; text-decoration: none;">${b.title}</a>
        </h2>
        <p style="color: #94a3b8; font-size: 0.95rem; line-height: 1.6; margin-bottom: 1.2rem; flex: 1;">${b.desc || ''}</p>
        <a href="/blogs/${b.slug}" class="btn btn-accent btn-sm" style="align-self: flex-start; text-decoration: none;">Read Article &rarr;</a>
      </article>
    `;
  }).join('');

  return `
    <section class="blogs-section" style="max-width: 1200px; margin: 3rem auto; padding: 0 1.5rem;">
      <div class="section-header" style="text-align: center; margin-bottom: 3rem;">
        <h1 style="font-size: 2.5rem; font-weight: 800; color: #ffffff;">IIT JEE, NEET & Foundation Blogs</h1>
        <h2 style="font-size: 1.15rem; color: #cbd5e1; font-weight: 400; margin-top: 8px;">
          Expert preparation strategies, NCERT chapter solutions, and exam blueprints curated by EduRain master teachers
        </h2>
      </div>
      <div class="blogs-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem;">
        ${cardsHtml}
      </div>
    </section>
  `;
}

// SEO pack: author name, bio, photo, published and updated date on every blog (empty ones are left out)
const escBlogText = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function blogDateText(iso) {
  const d = iso ? new Date(iso) : null;
  return d && !isNaN(d) ? d.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Kolkata' }) : '';
}
function blogAuthorBox(meta) {
  const published = blogDateText(meta.datePublished);
  const updated = blogDateText(meta.dateModified);
  const parts = [`<span>By <strong>${escBlogText(meta.author)}</strong></span>`];
  if (published) parts.push(`<span>Published <time datetime="${escBlogText(meta.datePublished)}">${published}</time></span>`);
  if (updated && updated !== published) parts.push(`<span>Updated <time datetime="${escBlogText(meta.dateModified)}">${updated}</time></span>`);
  return `
        <div class="blog-author-box" style="display: flex; gap: 12px; align-items: center; margin-bottom: 1.5rem; color: #94a3b8; font-size: 0.9rem;">
          ${meta.authorImage ? `<img src="${escBlogText(meta.authorImage)}" alt="${escBlogText(meta.author)}" width="48" height="48" loading="lazy" style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover;" />` : ''}
          <div>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">${parts.join('<span>•</span>')}</div>
            ${meta.authorBio ? `<p style="margin: 0.3rem 0 0; color: #cbd5e1;">${escBlogText(meta.authorBio)}</p>` : ''}
          </div>
        </div>`;
}
// BlogPosting schema in the head of every blog page (headline, image, dates, author, publisher)
function blogPostingSchema(meta) {
  const team = /team|edurain/i.test(meta.author);
  const author = { '@type': team ? 'Organization' : 'Person', name: meta.author };
  if (meta.authorBio) author.description = meta.authorBio;
  if (meta.authorImage) author.image = meta.authorImage;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: meta.headline,
    description: meta.desc,
    mainEntityOfPage: { '@type': 'WebPage', '@id': meta.canonical },
    author,
    publisher: { '@type': 'Organization', name: 'EduRain', logo: { '@type': 'ImageObject', url: 'https://www.edurain.in/images/logo.webp' } },
  };
  if (meta.image) data.image = meta.image;
  if (meta.datePublished) data.datePublished = meta.datePublished;
  if (meta.dateModified) data.dateModified = meta.dateModified;
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

function prerenderBlogArticle(meta) {
  const safeContent = (meta.content || '').replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

  return `
    <article class="blog-post-page" style="max-width: 900px; margin: 2.5rem auto; padding: 0 1.5rem;">
      <div class="blog-meta-header" style="margin-bottom: 2rem;">
        <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 1rem; flex-wrap: wrap;">
          <span style="background: rgba(52, 211, 153, 0.15); color: #34d399; padding: 4px 12px; border-radius: 9999px; font-size: 0.85rem; font-weight: 600;">
            ${meta.category || 'Education'}
          </span>
          <!-- Before: <span style="color: #94a3b8; font-size: 0.85rem;">EduRain Master Faculty</span> -->
          <span style="color: #94a3b8; font-size: 0.85rem;">${escBlogText(meta.author)}</span>
        </div>
        <h1 style="font-size: 2.4rem; font-weight: 800; line-height: 1.3; color: #f8fafc; margin-bottom: 1.5rem;">
          ${meta.title}
        </h1>
        ${blogAuthorBox(meta)}
      </div>

      ${meta.image ? `
        <div class="blog-cover-wrapper" style="margin-bottom: 2.5rem; border-radius: 18px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
          <img src="${meta.image}" alt="${meta.title}" style="width: 100%; max-height: 480px; object-fit: cover; display: block;" />
        </div>
      ` : ''}

      <div class="blog-post-content quill-content" style="color: #cbd5e1; font-size: 1.1rem; line-height: 1.85;">
        ${safeContent}
      </div>

      <div class="blog-cta-box glass-card" style="margin-top: 3.5rem; padding: 2.2rem; border-radius: 18px; text-align: center; border: 1px solid rgba(250, 204, 21, 0.3);">
        <h2 style="font-size: 1.8rem; font-weight: 700; color: #ffffff; margin-bottom: 0.8rem;">Ready to Crack IIT-JEE & NEET?</h2>
        <p style="color: #cbd5e1; font-size: 1.05rem; margin-bottom: 1.5rem;">Join thousands of students learning live with EduRain's expert teachers. Attend a free demo class today!</p>
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <a href="/courses/iit-jee" class="btn btn-accent" style="text-decoration: none;">Explore JEE Batches</a>
          <a href="/courses/neet" class="btn btn-outline" style="text-decoration: none; color: #fff; border: 1px solid #34d399;">Explore NEET Batches</a>
        </div>
      </div>
    </article>
  `;
}

// -------------------------------------------------------------
// Main Static Site Generation (SSG) Process
// -------------------------------------------------------------

(async function generate() {
  const { renderNavbar } = await import('./src/components/navbar.js');
  const { renderFooter } = await import('./src/components/footer.js');
  const { renderCourses } = await import('./src/components/courses.js');
  // Before: const { renderJEECourses, renderNEETCourses, renderFoundationCourses } = await import('./src/components/categoryCourses.js');
  const { renderJEECourses, renderNEETCourses, renderFoundationCourses, renderClass1112Courses } = await import('./src/components/categoryCourses.js');
  const { renderAbout } = await import('./src/components/about.js');
  const { renderContact } = await import('./src/components/contact.js');
  const { renderBanner } = await import('./src/components/banner.js');
  const { renderPopularCourses } = await import('./src/components/popularCourses.js');
  const { renderFreeDemo } = await import('./src/components/freeDemo.js');
  const { renderFaculty } = await import('./src/components/faculty.js');
  const { renderHomeReviews } = await import('./src/components/homeReviews.js');
  const { renderImpact } = await import('./src/components/impact.js');
  const { renderAppDownload } = await import('./src/components/appDownload.js');
  const { renderPrivacy } = await import('./src/components/privacy.js');
  const { renderTerms } = await import('./src/components/terms.js');
  const { renderRefund } = await import('./src/components/refund.js');
  const { renderShipping } = await import('./src/components/shipping.js');
  const { renderSitemap } = await import('./src/components/sitemap.js');

  // Policy pages are prerendered from the same components the SPA uses,
  // so a direct visit and an in-app click show identical content.
  const policyRenderers = {
    privacy: renderPrivacy,
    terms: renderTerms,
    'refund-policy': renderRefund,
    'shipping-policy': renderShipping,
    sitemap: renderSitemap
  };

  const today = new Date().toISOString().split('T')[0];
  // Old blog addresses that now open a new blog (SEO pack: 301 redirect)
  const { BLOG_REDIRECTS } = await import('./src/data/blogRedirects.js');
  const blogSlugs = [];
  const publishedBlogsForList = [];

  let blogMigrationMap = {};
  const mapPath = path.join(__dirname, 'src', 'data', 'blog_s3_migration_map.json');
  if (fs.existsSync(mapPath)) {
    try {
      blogMigrationMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
    } catch (e) {}
  }

  try {
    const blogs = await fetchBlogs();
    blogs.forEach(doc => {
      const fields = doc.fields;
      if (fields && fields.status && fields.status.stringValue === 'published') {
        const id = doc.name.split('/').pop();
        const slug = (fields.slug && fields.slug.stringValue) ? fields.slug.stringValue : id;
        // Old copy of a moved blog: no page, sitemap entry or list card of its own (a redirect page is written below)
        if (BLOG_REDIRECTS[slug]) return;
        blogSlugs.push(slug);

        const title = (fields.title && fields.title.stringValue) ? fields.title.stringValue : '';
        const desc = (fields.metaDescription && fields.metaDescription.stringValue)
          ? fields.metaDescription.stringValue
          : (fields.excerpt && fields.excerpt.stringValue) ? fields.excerpt.stringValue : title;
        const content = (fields.content && fields.content.stringValue) ? fields.content.stringValue : '';
        const category = (fields.category && fields.category.stringValue) ? fields.category.stringValue : 'Education';

        let coverImage = '';
        if (blogMigrationMap[id] && blogMigrationMap[id].s3Cover) {
          coverImage = blogMigrationMap[id].s3Cover;
        } else if (fields.coverImage && fields.coverImage.stringValue) {
          coverImage = fields.coverImage.stringValue;
        }
        // phototourl links have expired; skip them like the live blog page does
        if (coverImage.includes('phototourl.com')) coverImage = '';

        publishedBlogsForList.push({ id, slug, title, desc, image: coverImage, category });

        // Author and dates for the article header and the BlogPosting schema (empty ones are left out)
        const textField = (k) => (fields[k] && fields[k].stringValue ? fields[k].stringValue.trim() : '');
        const datePublished = (fields.date && fields.date.timestampValue) || '';

        routesMeta[`blogs/${slug}`] = {
          title: `${title} | EduRain Blog`,
          ogTitle: `${title} | EduRain`,
          desc: desc.slice(0, 160),
          canonical: `https://www.edurain.in/blogs/${slug}`,
          image: coverImage,
          content: content,
          category: category,
          headline: title,
          author: textField('author') || 'EduRain Team',
          authorBio: textField('authorBio'),
          authorImage: textField('authorImage'),
          datePublished,
          dateModified: (fields.updatedAt && fields.updatedAt.timestampValue) || datePublished,
          isBlog: true
        };
      }
    });
    console.log(`Fetched ${blogSlugs.length} published blogs from Firebase for SSG generation.`);
  } catch (err) {
    console.warn('Could not fetch blogs from Firebase for SSG:', err.message);
  }

  if (!fs.existsSync(indexHtmlPath)) {
    console.error('dist/index.html not found! Run vite build first.');
    process.exit(1);
  }

  const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const indexHtmlWithoutSchema = indexHtml.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');

  const staticUrls = [
    { loc: 'https://www.edurain.in', priority: '1.0', changefreq: 'weekly' },
    { loc: 'https://www.edurain.in/courses', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://www.edurain.in/courses/iit-jee', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://www.edurain.in/courses/neet', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://www.edurain.in/courses/foundation', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://www.edurain.in/courses/class-11-12', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://www.edurain.in/blogs', priority: '0.8', changefreq: 'daily' },
    { loc: 'https://www.edurain.in/about-us', priority: '0.7', changefreq: 'monthly' },
    { loc: 'https://www.edurain.in/contact-us', priority: '0.7', changefreq: 'monthly' },
    { loc: 'https://www.edurain.in/privacy', priority: '0.5', changefreq: 'monthly' },
    { loc: 'https://www.edurain.in/terms', priority: '0.5', changefreq: 'monthly' },
    { loc: 'https://www.edurain.in/refund-policy', priority: '0.5', changefreq: 'monthly' },
    { loc: 'https://www.edurain.in/shipping-policy', priority: '0.5', changefreq: 'monthly' },
    { loc: 'https://www.edurain.in/sitemap', priority: '0.6', changefreq: 'monthly' }
  ];

  // Web app course pages (the same links as on the courses pages), so Google finds them sooner
  try {
    const webappTiles = JSON.parse(fs.readFileSync(path.join(__dirname, 'src', 'data', 'webappCourses.json'), 'utf8'));
    for (const tile of webappTiles) {
      const loc = tile && tile.link;
      if (typeof loc === 'string' && /^https:\/\/www\.edurain\.in\/webapp\/courses\/[a-z0-9-]+$/.test(loc) && !staticUrls.some(u => u.loc === loc)) {
        staticUrls.push({ loc, priority: '0.8', changefreq: 'weekly' });
      }
    }
  } catch (e) {
    console.log('webapp courses: not added to the sitemap (' + e.message + ')');
  }

  const blogUrls = blogSlugs.map(slug => ({
    loc: `https://www.edurain.in/blogs/${slug}`,
    priority: '0.8',
    changefreq: 'monthly'
  }));

  const allUrls = [...staticUrls, ...blogUrls];

  // -------------------------------------------------------------
  // Loop over every route and write fully prerendered index.html
  // -------------------------------------------------------------
  Object.keys(routesMeta).forEach(route => {
    const meta = routesMeta[route];
    let finalHtml = indexHtmlWithoutSchema;

    // 1. Meta & Header Replacements
    finalHtml = finalHtml.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${meta.canonical}" />`);
    finalHtml = finalHtml.replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`);
    finalHtml = finalHtml.replace(/<meta name="description"[\s\S]*?content="[^"]*"[\s\S]*?>/, `<meta name="description" content="${meta.desc}" />`);
    finalHtml = finalHtml.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${meta.canonical}">`);
    finalHtml = finalHtml.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${meta.ogTitle || meta.title}">`);
    finalHtml = finalHtml.replace(/<meta property="og:description"[\s\S]*?content="[^"]*">/, `<meta property="og:description" content="${meta.desc}">`);
    finalHtml = finalHtml.replace(/<meta name="twitter:url" content="[^"]*">/, `<meta name="twitter:url" content="${meta.canonical}">`);
    finalHtml = finalHtml.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${meta.ogTitle || meta.title}">`);
    finalHtml = finalHtml.replace(/<meta name="twitter:description"[\s\S]*?content="[^"]*">/, `<meta name="twitter:description" content="${meta.desc}">`);

    if (meta.image) {
      finalHtml = finalHtml.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${meta.image}">`);
      finalHtml = finalHtml.replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${meta.image}">`);
    }

    if (route === 'blogs' || meta.isBlog) {
      finalHtml = finalHtml.replace('</head>', `${blogLoadingHeadSnippet}\n</head>`);
    }
    if (meta.isBlog) {
      finalHtml = finalHtml.replace('</head>', `${blogPostingSchema(meta)}\n</head>`);
    }

    // 2. Build Route Body Content
    let routeContentHtml = '';
    if (route === 'courses/iit-jee') {
      routeContentHtml = renderJEECourses();
    } else if (route === 'courses/neet') {
      routeContentHtml = renderNEETCourses();
    } else if (route === 'courses/foundation') {
      routeContentHtml = renderFoundationCourses();
    } else if (route === 'courses/class-11-12') {
      routeContentHtml = renderClass1112Courses();
    } else if (route === 'courses') {
      routeContentHtml = renderCourses();
    } else if (route === 'about-us') {
      routeContentHtml = renderAbout();
    } else if (route === 'contact-us') {
      routeContentHtml = renderContact();
    } else if (route === 'blogs') {
      routeContentHtml = prerenderBlogList(publishedBlogsForList);
    } else if (meta.isBlog) {
      routeContentHtml = prerenderBlogArticle(meta);
    } else if (policyRenderers[route]) {
      routeContentHtml = policyRenderers[route]();
    }

    // 3. Inject full shell: Navbar + Page Body (H1/H2/Cards/FAQs) + Footer into <div id="app">
    const fullPageShellHtml = `
      ${renderNavbar(route)}
      <main class="main-content fade-in-section visible">
        ${routeContentHtml}
      </main>
      ${renderFooter()}
    `;

    const preloaderHtml = (route === 'blogs' || meta.isBlog) ? blogPreloaderBody : '';
    finalHtml = finalHtml.replace('<div id="app"></div>', `${preloaderHtml}\n<div id="app">\n${fullPageShellHtml}\n</div>`);

    // 4. Save BOTH dist/{route}/index.html AND dist/{route}.html
    // On GitHub Pages:
    // - dist/{route}.html serves clean URL https://www.edurain.in/{route} directly (200 OK, zero 301 redirects)
    // - dist/{route}/index.html serves trailing-slash URL https://www.edurain.in/{route}/ (200 OK)
    const folderPath = path.join(distDir, route);
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }
    fs.writeFileSync(path.join(folderPath, 'index.html'), finalHtml);

    const directHtmlPath = path.join(distDir, `${route}.html`);
    const directParent = path.dirname(directHtmlPath);
    if (!fs.existsSync(directParent)) {
      fs.mkdirSync(directParent, { recursive: true });
    }
    fs.writeFileSync(directHtmlPath, finalHtml);
  });

  // Old blog addresses (SEO pack: 301 redirect): a small page that sends visitors and Google to the new blog at once
  Object.entries(BLOG_REDIRECTS).forEach(([oldSlug, newSlug]) => {
    const to = `https://www.edurain.in/blogs/${newSlug}`;
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>This article has moved | EduRain Blog</title>
<link rel="canonical" href="${to}" />
<meta http-equiv="refresh" content="0; url=${to}" />
<script>location.replace(${JSON.stringify(to)});</script>
</head>
<body>
<p>This article has moved: <a href="${to}">${to}</a></p>
</body>
</html>
`;
    for (const file of [path.join(distDir, 'blogs', oldSlug, 'index.html'), path.join(distDir, 'blogs', `${oldSlug}.html`)]) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, html);
    }
  });

  // -------------------------------------------------------------
  // Generate Clean Static HTML for Admin Routes & Aliases
  // (Prevents GitHub Pages 404 & homepage redirects for admin users)
  // -------------------------------------------------------------
  const adminRoutes = [
    'blogadmin',
    'blogadmin/login',
    'blogs-admin',
    'blogs-admin/login',
    'blog-admin',
    'blog-admin/login',
    'admin',
    'admin/login',
    'blogs/admin',
    'blogs/admin/login'
  ];

  adminRoutes.forEach(r => {
    const folderPath = path.join(distDir, r);
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }
    let adminHtml = indexHtmlWithoutSchema;
    adminHtml = adminHtml.replace(/<title>[^<]*<\/title>/, '<title>EduRain Blog Admin</title>');
    adminHtml = adminHtml.replace('</head>', '<meta name="robots" content="noindex, nofollow" />\n</head>');
    fs.writeFileSync(path.join(folderPath, 'index.html'), adminHtml);

    const directAdminHtmlPath = path.join(distDir, `${r}.html`);
    const directAdminParent = path.dirname(directAdminHtmlPath);
    if (!fs.existsSync(directAdminParent)) {
      fs.mkdirSync(directAdminParent, { recursive: true });
    }
    fs.writeFileSync(directAdminHtmlPath, adminHtml);
  });
  console.log('✅ Generated clean static entrypoints for admin routes (zero 404s).');

  // -------------------------------------------------------------
  // Prerender Homepage into dist/index.html (Matches actual SPA exactly)
  // -------------------------------------------------------------
  // Before: const homepageMainContent = renderBanner() + renderPopularCourses() + renderFreeDemo() + renderFaculty() + renderHomeReviews() + renderImpact() + renderAppDownload();
  const { renderFAQ: renderHomeFAQ } = await import('./src/components/faq.js');
  const homepageMainContent = renderBanner() + renderPopularCourses() + renderFreeDemo() + renderFaculty() + renderHomeReviews() + renderImpact() + renderHomeFAQ('HOME') + renderAppDownload();

  const prerenderedHomepageApp = `
    ${renderNavbar('')}
    <main class="main-content fade-in-section visible">
      ${homepageMainContent}
    </main>
    ${renderFooter()}
  `;

  let homeHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  homeHtml = homeHtml.replace('<div id="app"></div>', `<div id="app">\n${prerenderedHomepageApp}\n</div>`);
  fs.writeFileSync(indexHtmlPath, homeHtml);
  console.log('✅ Injected full prerendered shell into dist/index.html (matching client SPA 100%).');

  // -------------------------------------------------------------
  // Dynamic Sitemaps
  // -------------------------------------------------------------
  const sitemap0Xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticUrls.map(u => `    <url>
        <loc>${u.loc}</loc>
        <lastmod>${today}</lastmod>
        <changefreq>${u.changefreq}</changefreq>
        <priority>${u.priority}</priority>
    </url>`).join('\n')}
</urlset>`;
  fs.writeFileSync(path.join(distDir, 'sitemap-0.xml'), sitemap0Xml);

  const blogsSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${blogUrls.map(u => `    <url>
        <loc>${u.loc}</loc>
        <lastmod>${today}</lastmod>
        <changefreq>${u.changefreq}</changefreq>
        <priority>${u.priority}</priority>
    </url>`).join('\n')}
</urlset>`;
  const blogsDir = path.join(distDir, 'blogs');
  if (!fs.existsSync(blogsDir)) {
    fs.mkdirSync(blogsDir, { recursive: true });
  }
  fs.writeFileSync(path.join(blogsDir, 'sitemap-index.xml'), blogsSitemapXml);
  fs.writeFileSync(path.join(distDir, 'sitemap-blogs.xml'), blogsSitemapXml);

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <sitemap>
        <loc>https://www.edurain.in/sitemap-0.xml</loc>
    </sitemap>
    <sitemap>
        <loc>https://www.edurain.in/sitemap-blogs.xml</loc>
    </sitemap>
    <sitemap>
        <loc>https://www.edurain.in/blogs/sitemap-index.xml</loc>
    </sitemap>
</sitemapindex>`;

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml);

  // Also sync to public folder for repository tracking
  const publicDir = path.join(__dirname, 'public');
  if (fs.existsSync(publicDir)) {
    fs.writeFileSync(path.join(publicDir, 'sitemap-0.xml'), sitemap0Xml);
    fs.writeFileSync(path.join(publicDir, 'sitemap-blogs.xml'), blogsSitemapXml);
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml);
    const publicBlogsDir = path.join(publicDir, 'blogs');
    if (!fs.existsSync(publicBlogsDir)) fs.mkdirSync(publicBlogsDir, { recursive: true });
    fs.writeFileSync(path.join(publicBlogsDir, 'sitemap-index.xml'), blogsSitemapXml);
  }

  console.log(`Generated sitemap.xml index and split sitemaps (${staticUrls.length} static URLs, ${blogUrls.length} blog URLs).`);
  console.log('🎉 Successfully prerendered all routes with 100% full raw HTML (H1, H2, Cards, Content, FAQs, and Schemas)!');
})();
