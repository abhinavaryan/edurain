export function renderImpact() {
    return `
    <!-- ═══ SECTION D: IMPACT NUMBERS ═══ -->
    <section id="er-impact" class="er-section" style="background:#ffffff; padding: 4.236rem 0;">
        <div class="er-container">
            <!-- Before: <h2 class="er-section-heading ..."> without an id -->
            <h2 id="results-heading" class="er-section-heading er-reveal visible" style="color:#0e3a24; font-weight: 800; font-size: 2.25rem;">
                Trusted by Thousands, Proven by Results
            </h2>
            <p class="er-section-sub er-reveal visible" style="color:#4a6156; margin-top: 0.75rem; font-size: 1.05rem;">
                Join thousands of students learning and growing with us every day. 
            </p>

            <div class="er-impact-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.618rem; margin-top: 2.618rem;">

                <!-- Card 1 — Students -->
                <div class="er-impact-card glass-card er-reveal visible" data-color="#166534" style="background: #f0fdf4 !important; border: 1px solid rgba(22, 101, 52, 0.25); border-radius: 1.618rem; padding: 1.618rem; box-shadow: 0 10px 25px -5px rgba(22, 101, 52, 0.1); position: relative; overflow: hidden; transition: all 0.3s ease;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
                        <span style="font-size: 2.5rem;">🎓</span>
                        <span style="background: rgba(22, 163, 74, 0.15); color: #14532d; border-radius: 50px; padding: 0.25rem 0.75rem; font-size: 0.75rem; font-weight: 700;">Community</span>
                    </div>
                    <div>
                        <p class="er-impact-number" style="color:#0e3a24; font-size: 2.5rem; font-weight: 800; margin: 0; line-height: 1.2;">
                            <span class="er-count" data-target="15" data-suffix="k+">15k+</span>
                        </p>
                        <p class="er-impact-label" style="color:#166534; font-weight: 700; font-size: 1rem; margin-top: 0.25rem;">Happy Students</p>
                        <div class="er-impact-bar-wrap" style="height: 4px; background: rgba(22, 163, 74, 0.15); border-radius: 4px; margin-top: 1rem; overflow: hidden;">
                            <div class="er-impact-bar er-bar-expanded" style="height: 100%; background: linear-gradient(90deg, #16a34a, #22c55e); width: 100%; border-radius: 4px;"></div>
                        </div>
                    </div>
                </div>

                <!-- Card 2 — Mock Tests -->
                <div class="er-impact-card glass-card er-reveal visible" data-color="#b91c1c" style="background: #fef2f2 !important; border: 1px solid rgba(185, 28, 28, 0.25); border-radius: 1.618rem; padding: 1.618rem; box-shadow: 0 10px 25px -5px rgba(185, 28, 28, 0.1); position: relative; overflow: hidden; transition: all 0.3s ease;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
                        <span style="font-size: 2.5rem;">📝</span>
                        <span style="background: rgba(239, 68, 68, 0.15); color: #b91c1c; border-radius: 50px; padding: 0.25rem 0.75rem; font-size: 0.75rem; font-weight: 700;">Test Series</span>
                    </div>
                    <div>
                        <p class="er-impact-number" style="color:#7f1d1d; font-size: 2.5rem; font-weight: 800; margin: 0; line-height: 1.2;">
                            <span class="er-count" data-target="2400" data-suffix="+">2,400+</span>
                        </p>
                        <p class="er-impact-label" style="color:#991b1b; font-weight: 700; font-size: 1rem; margin-top: 0.25rem;">Mock Tests</p>
                        <div class="er-impact-bar-wrap" style="height: 4px; background: rgba(239, 68, 68, 0.15); border-radius: 4px; margin-top: 1rem; overflow: hidden;">
                            <div class="er-impact-bar er-bar-expanded" style="height: 100%; background: linear-gradient(90deg, #ef4444, #f87171); width: 100%; border-radius: 4px;"></div>
                        </div>
                    </div>
                </div>

                <!-- Card 3 — Video Lectures -->
                <div class="er-impact-card glass-card er-reveal visible" data-color="#0369a1" style="background: #f0f9ff !important; border: 1px solid rgba(3, 105, 161, 0.25); border-radius: 1.618rem; padding: 1.618rem; box-shadow: 0 10px 25px -5px rgba(3, 105, 161, 0.1); position: relative; overflow: hidden; transition: all 0.3s ease;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
                        <span style="font-size: 2.5rem;">🎬</span>
                        <span style="background: rgba(2, 132, 199, 0.15); color: #0369a1; border-radius: 50px; padding: 0.25rem 0.75rem; font-size: 0.75rem; font-weight: 700;">Content</span>
                    </div>
                    <div>
                        <p class="er-impact-number" style="color:#0c4a6e; font-size: 2.5rem; font-weight: 800; margin: 0; line-height: 1.2;">
                            <span class="er-count" data-target="1400" data-suffix="+">1,400+</span>
                        </p>
                        <p class="er-impact-label" style="color:#075985; font-weight: 700; font-size: 1rem; margin-top: 0.25rem;">Video Lectures</p>
                        <div class="er-impact-bar-wrap" style="height: 4px; background: rgba(2, 132, 199, 0.15); border-radius: 4px; margin-top: 1rem; overflow: hidden;">
                            <div class="er-impact-bar er-bar-expanded" style="height: 100%; background: linear-gradient(90deg, #0284c7, #38bdf8); width: 100%; border-radius: 4px;"></div>
                        </div>
                    </div>
                </div>

                <!-- Card 4 — Practice Papers -->
                <div class="er-impact-card glass-card er-reveal visible" data-color="#5b21b6" style="background: #faf5ff !important; border: 1px solid rgba(91, 33, 182, 0.25); border-radius: 1.618rem; padding: 1.618rem; box-shadow: 0 10px 25px -5px rgba(91, 33, 182, 0.1); position: relative; overflow: hidden; transition: all 0.3s ease;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
                        <span style="font-size: 2.5rem;">📄</span>
                        <span style="background: rgba(124, 58, 237, 0.15); color: #6d28d9; border-radius: 50px; padding: 0.25rem 0.75rem; font-size: 0.75rem; font-weight: 700;">Practice</span>
                    </div>
                    <div>
                        <p class="er-impact-number" style="color:#4c1d95; font-size: 2.5rem; font-weight: 800; margin: 0; line-height: 1.2;">
                            <span class="er-count" data-target="3000" data-suffix="+">3,000+</span>
                        </p>
                        <p class="er-impact-label" style="color:#5b21b6; font-weight: 700; font-size: 1rem; margin-top: 0.25rem;">Practice Papers</p>
                        <div class="er-impact-bar-wrap" style="height: 4px; background: rgba(124, 58, 237, 0.15); border-radius: 4px; margin-top: 1rem; overflow: hidden;">
                            <div class="er-impact-bar er-bar-expanded" style="height: 100%; background: linear-gradient(90deg, #7c3aed, #a78bfa); width: 100%; border-radius: 4px;"></div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
    `;
}

export function initImpact() {
    const counters = document.querySelectorAll('.er-count');
    let fired = false;

    function animateCount(el) {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const steps = 80;
        const stepTime = 2000 / steps;
        let count = 0;

        function fmt(n) {
            if (target >= 1000000) return (n / 1000000).toFixed(0) + suffix;
            return n.toLocaleString('en-IN') + suffix;
        }

        el.textContent = fmt(0);
        const iv = setInterval(() => {
            count = Math.min(count + Math.ceil(target / steps), target);
            el.textContent = fmt(count);
            if (count >= target) {
                clearInterval(iv);
                el.textContent = fmt(target);
                el.style.animation = 'erCountPing 0.4s ease-out';
                setTimeout(() => { el.style.animation = ''; }, 400);
            }
        }, stepTime);
    }

    const section = document.getElementById('er-impact');
    if (!section) return;

    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !fired) {
                fired = true;
                counters.forEach(c => animateCount(c));
            }
        });
    }, { threshold: 0.25 });

    obs.observe(section);

    document.querySelectorAll('.er-impact-card').forEach(card => {
        const bar = card.querySelector('.er-impact-bar');
        card.addEventListener('mouseenter', () => {
            if (bar) bar.classList.add('er-bar-expanded');
            card.style.transform = 'translateY(-6px)';
        });
        card.addEventListener('mouseleave', () => {
            if (bar) bar.classList.remove('er-bar-expanded');
            card.style.transform = 'translateY(0)';
        });
    });
}
