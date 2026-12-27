// logoutUser is dynamically imported on click

export function renderNavbar(activeRoute = '') {
    const currentPath = activeRoute || (typeof window !== 'undefined' && window.location ? window.location.pathname : '/');
    const isHome = currentPath === '' || currentPath === '/';
    const isCourses = currentPath.startsWith('/courses') || currentPath.startsWith('courses');
    const isBlogs = currentPath.startsWith('/blogs') || currentPath.startsWith('blogs');
    const isAbout = currentPath.includes('about');
    const isContact = currentPath.includes('contact');

    // Before: the <nav> was not inside a <header> and there was no "Skip to content" link
    return `
        <a class="er-skip-link" href="#er-content-start" onclick="event.preventDefault(); document.getElementById('er-content-start').focus();">Skip to content</a>
        <header class="er-site-header">
        <nav class="navbar" id="main-nav">
            <div class="navbar-container">
                <div class="logo">
                    <a href="https://www.edurain.in" style="text-decoration: none; display: flex; align-items: center; gap: 4px;">
                        <!-- Before: <img src="/images/logo.webp" fetchpriority="high" ...> -->
                        <img src="/images/logo.webp?v=2" fetchpriority="high" alt="EduRain Logo" width="65" height="55" style="height: 55px; width: auto; max-width: 65px; object-fit: contain;">
                        <div style="display: flex; flex-direction: column; line-height: 1.2; align-items: center;">
                            <div>
                                <!-- Before: <span class="text-white">Edu</span><span class="text-accent">Rain</span> -->
                                <span class="text-white">EDU</span><span class="text-accent">RAIN</span>
                            </div>
                            <span style="font-size: 0.45rem; color: #a7f3d0; font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase; margin-left: -4px;">Victory Starts Here</span>
                        </div>
                    </a>
                </div>
                <div class="nav-links">
                    <a href="/" class="nav-link ${isHome ? 'active' : ''}">Home</a>
                    <a href="/courses" class="nav-link ${isCourses ? 'active' : ''}">Our Courses</a>
                    <!-- Before: <a href="/blogs" ...>Blogs</a> -->
                    <a href="/blogs" class="nav-link ${isBlogs ? 'active' : ''}">Blogs &amp; Events</a>
                    <a href="/about-us" class="nav-link ${isAbout ? 'active' : ''}">About Us</a>
                    <a href="/contact-us" class="nav-link ${isContact ? 'active' : ''}">Contact Us</a>
                </div>
                <div class="auth-btn-area">
                    <a href="https://edurain.in/webapp" class="btn btn-accent login-btn" target="_blank" rel="noopener noreferrer">Login</a>
                </div>
                <button class="hamburger" id="hamburger-btn" aria-label="Open Mobile Menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
        </header>
        <span id="er-content-start" tabindex="-1"></span>
        <div class="mobile-menu-overlay" id="mobile-menu-overlay"></div>
        <div class="mobile-menu" id="mobile-menu">
            <div class="mobile-menu-header">
                <div class="logo">
                    <a href="https://www.edurain.in" style="text-decoration: none; display: flex; align-items: center; gap: 10px;">
                        <!-- Before: <img src="/images/logo.webp" alt="EduRain Logo" ...> without loading="lazy" -->
                        <!-- Before: <img src="/images/logo.webp" loading="lazy" ...> -->
                        <img src="/images/logo.webp?v=2" loading="lazy" alt="EduRain Logo" width="50" height="40" style="height: 40px; width: auto; max-width: 50px; object-fit: contain;">
                        <div style="display: flex; flex-direction: column; line-height: 1.2;">
                            <div>
                                <!-- Before: <span class="text-white">Edu</span><span class="text-accent">Rain</span> -->
                                <span class="text-white">EDU</span><span class="text-accent">RAIN</span>
                            </div>
                        </div>
                    </a>
                </div>
                <button class="mobile-menu-close" id="mobile-menu-close" aria-label="Close Mobile Menu">&times;</button>
            </div>
            <div class="mobile-menu-body">
                <a href="/" class="nav-link ${isHome ? 'active' : ''}">Home</a>
                <a href="/courses" class="nav-link ${isCourses ? 'active' : ''}">Our Courses</a>
                <!-- Before: <a href="/blogs" ...>Blogs</a> -->
                <a href="/blogs" class="nav-link ${isBlogs ? 'active' : ''}">Blogs &amp; Events</a>
                <a href="/about-us" class="nav-link ${isAbout ? 'active' : ''}">About Us</a>
                <a href="/contact-us" class="nav-link ${isContact ? 'active' : ''}">Contact Us</a>
            </div>
            <div class="mobile-menu-footer auth-btn-area">
                <a href="https://edurain.in/webapp" class="btn btn-accent login-btn" style="width: 100%; text-align: center; display: block;" target="_blank" rel="noopener noreferrer">Login</a>
            </div>
        </div>
    `;
}

export function initNavbar() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const navLinks = document.querySelectorAll('.mobile-menu .nav-link');
    const loginBtns = document.querySelectorAll('.login-btn');
    const authBtnAreas = document.querySelectorAll('.auth-btn-area');
    const navbar = document.getElementById('main-nav');

    const toggleMenu = () => {
        hamburgerBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        if (mobileMenuOverlay) mobileMenuOverlay.classList.toggle('active');
    };

    const closeMenu = () => {
        if (hamburgerBtn) hamburgerBtn.classList.remove('active');
        if (mobileMenu) mobileMenu.classList.remove('active');
        if (mobileMenuOverlay) mobileMenuOverlay.classList.remove('active');
    };

    if (hamburgerBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', toggleMenu);
    }
    
    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', closeMenu);
    }
    
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    loginBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            closeMenu();
        });
    });
    
    authBtnAreas.forEach(area => {
        area.addEventListener('click', async (e) => {
            if(e.target.classList.contains('logout-btn')) {
                const { logoutUser } = await import('../firebase/auth.js');
                await logoutUser();
                closeMenu();
            }
        });
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}
