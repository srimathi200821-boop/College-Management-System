/* ==========================================================================
   SRM OMNI-INTERACTIVE ENGINE WITH BACKGROUND DYNAMIC PARTICLES
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {

    // 1. DYNAMIC BACKGROUND BUBBLE INJECTION DESK
    const createParticleLayer = () => {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'bg-particles';
        document.body.appendChild(particleContainer);

        // Generate 15 asynchronous drifting luxury orbs
        for (let i = 0; i < 15; i++) {
            const bubble = document.createElement('div');
            bubble.className = 'bubble';
            
            // Randomize width, spacing, and speeds
            const radiusSize = Math.random() * 70 + 20;
            bubble.style.width = `${radiusSize}px`;
            bubble.style.height = `${radiusSize}px`;
            bubble.style.left = `${Math.random() * 100}%`;
            bubble.style.animationDelay = `${Math.random() * 6}s`;
            bubble.style.animationDuration = `${Math.random() * 10 + 8}s`;
            
            particleContainer.appendChild(bubble);
        }
    };
    createParticleLayer();

    // 2. STAGGERED INTRO INTERSECTION OVERLOAD (SCROLL ANIMATION)
    const targets = document.querySelectorAll(
        '.custom-card, .gallery-box, .stat-card, .fee-table, .grid-3 > div, .section-header, .faq-item, .hero-content'
    );
    targets.forEach(el => el.classList.add('creative-reveal'));

    const observeGrid = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, index * 80); // Staggered gap
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    targets.forEach(el => observeGrid.observe(el));

    // 3. RESPONSIVE FAQ ACCORDION CONTROLLERS
    const triggers = document.querySelectorAll('.faq-trigger');
    triggers.forEach(btn => {
        btn.addEventListener('click', () => {
            const block = btn.parentElement;
            block.classList.toggle('active');
            triggers.forEach(other => {
                if(other !== btn) other.parentElement.classList.remove('active');
            });
        });
    });
});