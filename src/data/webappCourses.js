// Course tiles from the web app's own course list (the CMS), each opening the web app's course page
// (/webapp/courses/<slug>-<id>, which opens without a login). A course added in the CMS shows on the next page load;
// the build also saves a copy (webappCourses.json) so the first paint and Google see the same tiles.
// Back to the old tiles (courses.json): `npm run courses:old`, then deploy. `npm run courses:webapp` switches back.
import source from './coursesSource.json' with { type: 'json' };
import saved from './webappCourses.json' with { type: 'json' };
import oldCourses from './courses.json' with { type: 'json' };

const API = (import.meta.env?.VITE_API_URL || '').replace(/\/+$/, '');
const WEBAPP_COURSES = 'https://www.edurain.in/webapp/courses';

// The web app's own slug rule (toSlug), so the link opens the right course
const slug = (text) => text.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');

// The website has JEE, NEET and FOUNDATION tabs; a course in another category shows under All only
const tab = (course) => {
    const text = `${course.categorySlug || ''} ${course.category || ''}`.toLowerCase();
    if (text.includes('neet')) return 'NEET';
    if (text.includes('jee') || text.includes('iit')) return 'JEE';
    if (/foundation|class|board/.test(text)) return 'FOUNDATION';
    return String(course.category || 'OTHER').toUpperCase();
};

// The website's own CLASS 11-12 tab: a FOUNDATION course whose title says Class 11 or Class 12 shows there instead.
// Only the website changes; the course's category in the CMS and web app stays the same.
// The class in a title ("Class 8th – Gamma Batch" is 8, "CLASS 11TH LAKSHAY PCMB" is 11); none: 99, so it goes last
export const classNo = (title) => {
    const m = String(title || '').match(/\bclass\s*(\d{1,2})(?:st|nd|rd|th)?\b/i);
    return m ? Number(m[1]) : 99;
};
export const splitTab = (category, title) => (category === 'FOUNDATION' && [11, 12].includes(classNo(title)) ? 'CLASS 11-12' : category);
/** FOUNDATION and CLASS 11-12 tiles go class by class (6, 7, 8, 9, 10 / 11, 12); other tabs keep the CMS order */
export const sortForTab = (tiles, category) =>
    (category === 'FOUNDATION' || category === 'CLASS 11-12' ? [...tiles].sort((a, b) => classNo(a.title) - classNo(b.title)) : tiles);

// The web app has no ratings: a course keeps the rating (and students) of the old tile with the same title,
// else gets a steady one from its id (4.3 to 4.9). Students: the CMS "Students enrolled" figure comes first.
const titleKey = (text) => String(text || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const oldTile = (course) => oldCourses.find((c) => titleKey(c.title) === titleKey(course.title));

/** A web app course (GET /api/courses) as a website tile */
export const toTile = (course) => ({
    id: `w${course.id}`,
    title: course.title,
    instructor: (course.mentors || []).map((m) => m && m.name).filter(Boolean).join(', ') || 'EduRain Faculty',
    // Before: students: Number(course.studentsEnrolled) || 0,
    rating: oldTile(course)?.rating ?? Number((4.3 + (course.id % 7) / 10).toFixed(1)),
    students: Number(course.studentsEnrolled) || oldTile(course)?.students || 100 + ((course.id * 37) % 900),
    price: course.price > 0 ? `₹${Math.round(course.price / 100).toLocaleString('en-IN')}` : 'Free',
    thumbnail: course.thumbnail || null,
    // Before: category: tab(course),
    category: splitTab(tab(course), course.title),
    link: `${WEBAPP_COURSES}/${slug(course.title)}-${course.id}`,
});

/** The tiles for the courses pages: the web app's (copy from the build), else the old list */
// Before: export const courseTiles = () => (source.fromWebapp && saved.length > 0 ? saved : oldCourses);
export const courseTiles = () =>
    (source.fromWebapp && saved.length > 0 ? saved : oldCourses).map((tile) => ({ ...tile, category: splitTab(tile.category, tile.title) }));

/** The web app's current courses as tiles, live from the API (Blog Admin's course list); null if they cannot be read */
export async function fetchWebappTiles() {
    if (!source.fromWebapp || !API) return null;
    try {
        const res = await fetch(`${API}/api/courses`);
        const list = res.ok ? await res.json() : null;
        return Array.isArray(list) && list.length > 0 ? list.map(toTile) : null;
    } catch {
        return null; // offline or the API is down: the list from the build stays
    }
}

/** A blog's sidebar courses: the ids ticked in Blog Admin (web app ids like "w12"; blogs saved earlier keep their old
 *  ids like "c1"), in the course list order. None found: the first 3 courses, in the CMS Course Manager order. */
export function sidebarCourses(ids = []) {
    const wanted = new Set(ids.map((id) => String(id).trim()));
    const byId = new Map();
    for (const course of [...courseTiles(), ...oldCourses]) if (!byId.has(String(course.id))) byId.set(String(course.id), course);
    const picked = [...byId.values()].filter((course) => wanted.has(String(course.id)));
    return picked.length > 0 ? picked : courseTiles().slice(0, 3);
}

/** Puts the web app's current courses on the open page; if anything fails the page keeps the tiles it has */
export async function refreshCourseTiles(category, renderCard) {
    if (!source.fromWebapp || !API) return;
    try {
        const res = await fetch(`${API}/api/courses`);
        const list = res.ok ? await res.json() : null;
        if (!Array.isArray(list) || list.length === 0) return;
        // Before: const tiles = list.map(toTile).filter((tile) => !category || tile.category === category);
        const tiles = sortForTab(list.map(toTile).filter((tile) => !category || tile.category === category), category);
        const grid = document.querySelector('.courses-grid');
        if (!grid || tiles.length === 0) return;
        grid.innerHTML = tiles.map(renderCard).join('');
        // A click anywhere on a card opens its course, as on the cards from the build
        grid.querySelectorAll('.course-card').forEach((card) => {
            card.style.cursor = 'pointer';
            card.addEventListener('click', (e) => {
                if (!e.target.closest('a')) window.open(card.dataset.link, '_blank', 'noopener,noreferrer');
            });
        });
    } catch {
        // offline or the API is down: the tiles from the build stay
    }
}
