export function renderFreeDemo() {
    return `
    <!-- ═══ SECTION C: BOOK FREE DEMO ═══ -->
    <section id="er-free-demo" class="er-section" style="background:linear-gradient(135deg,#f0faf4 0%,#d8f3e3 100%);">
        <div class="er-container">
            <div class="er-demo-layout">

                <!-- LEFT — Text -->
                <div class="er-demo-text er-reveal visible">
                    <!-- Before: <h2 class="er-demo-heading"> -->
                    <h2 class="er-demo-heading" id="free-demo-heading">
                        Book your
                        <span class="er-demo-highlight">
                            Free Demo
                            <svg class="er-underline-svg" viewBox="0 0 200 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2 7 Q50 3 100 7 Q150 11 198 7" stroke="#FACC15" stroke-width="4" stroke-linecap="round" fill="none"/>
                            </svg>
                        </span>
                        session
                    </h2>
                    <p class="er-demo-sub">Experience how we teach before you commit to anything. Join a free session with India's top educators, ask your doubts, and see if it's the right fit for you.</p>

                    <ul class="er-demo-checklist">
                        <li><span class="er-check">✓</span> Live class with expert faculty</li>
                        <li><span class="er-check">✓</span> Discover a study plan designed around your goals</li>
                        <li><span class="er-check">✓</span> Learn free, experience it, then decide</li>
                    </ul>

                    <a href="/contact-us" class="er-demo-cta">
                        📅 Book a Free Demo
                    </a>
                </div>

                <!-- RIGHT — Image placeholder -->
                <div class="er-demo-image-wrap er-reveal visible">
                    <div class="er-demo-glow-ring"></div>
                    <img loading="lazy"
                        src="/images/demo.webp"
                        onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
                        alt="Free Demo — Teacher with student"
                        class="er-demo-img"
                        style="width: 400px; max-width: 100%; height: auto; aspect-ratio: 1 / 1; object-fit: contain; object-position: bottom; --zoom: 1; transform: scale(var(--zoom)); transform-origin: bottom center;"
                    />
                    <!-- Fallback placeholder shown when no image exists -->
                    <div class="er-demo-placeholder" style="display:none;">
                        <span style="font-size:5rem;">👨‍🏫</span>
                        <!-- Before (developer note shown to visitors and Google when the photo does not load):
                        <p style="color:#2a9d62;font-weight:700;margin-top:1rem;">Add your teacher image here</p>
                        <p style="color:#4a6156;font-size:0.85rem;">Place file at: ./images/demo-teacher.png</p>
                        -->
                    </div>
                    <span class="er-sparkle er-sparkle-1">✨</span>
                    <span class="er-sparkle er-sparkle-2">⭐</span>
                    <span class="er-sparkle er-sparkle-3">+</span>
                </div>

            </div>
        </div>
    </section>
    `;
}
