// Old blog address -> new blog address (SEO pack, 14 Dec 2026: 301 redirect).
// GitHub Pages cannot send a 301 itself, so the build writes a small page at the old address that sends visitors
// and Google to the new one at once, and leaves the old copy out of the sitemap and the blog list.
// A Cloudflare Redirect Rule for the same pair gives the true 301.
export const BLOG_REDIRECTS = {
    'jee-mains-important-chapters-topics': 'jee-mains-important-chapters-and-topics-for-2027-exam',
};
