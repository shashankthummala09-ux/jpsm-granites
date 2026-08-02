/* ============================================
   JPSM EXPORTS — Main JavaScript
   ============================================ */

(function () {
    'use strict';

    // ==========================================
    // DOM Elements
    // ==========================================
    const header = document.querySelector('.site-header');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const stoneCards = document.querySelectorAll('.stone-card');
    const graniteCards = document.querySelectorAll('.granite-card');
    const statNumbers = document.querySelectorAll('.stat-number');
    const testimonialBtns = document.querySelectorAll('.testimonial-btn');
    const testimonialsTrack = document.querySelector('.testimonials-track');
    const currentYearEl = document.getElementById('current-year');
    const revealElements = document.querySelectorAll('.section-header, .about-text, .stat-card, .stone-card, .granite-card, .quality-card, .testimonial-card, .inquiry-content, .inquiry-card');

    let testimonials = [];
    let currentTestimonial = 0;
    let statsAnimated = false;

    // ==========================================
    // Initialize
    // ==========================================
    function init() {
        if (currentYearEl) {
            currentYearEl.textContent = new Date().getFullYear();
        }

        buildTestimonials();
        setupEventListeners();
        setupIntersectionObserver();
        handleResize();
    }

    // ==========================================
    // Navigation
    // ==========================================
    function setupEventListeners() {
        // Mobile nav toggle
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', toggleNav);
        }

        // Close nav on link click (for anchor links)
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('open')) {
                    closeNav();
                }
            });
        });

        // Close nav on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                closeNav();
            }
        });

        // Catalog filters
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => handleFilter(btn));
        });

        // Testimonial controls
        testimonialBtns.forEach(btn => {
            btn.addEventListener('click', () => handleTestimonialNav(btn));
        });

        // Header scroll effect
        window.addEventListener('scroll', handleScroll, { passive: true });

        // Resize handler
        window.addEventListener('resize', handleResize);
    }

    function toggleNav() {
        const isOpen = navMenu.classList.contains('open');
        if (isOpen) {
            closeNav();
        } else {
            openNav();
        }
    }

    function openNav() {
        navMenu.classList.add('open');
        navToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        createOverlay();
    }

    function closeNav() {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        removeOverlay();
    }

    function createOverlay() {
        if (document.querySelector('.nav-overlay')) return;
        const overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        overlay.addEventListener('click', closeNav);
        document.body.appendChild(overlay);
        requestAnimationFrame(() => {
            overlay.classList.add('active');
        });
    }

    function removeOverlay() {
        const overlay = document.querySelector('.nav-overlay');
        if (overlay) {
            overlay.classList.remove('active');
            setTimeout(() => overlay.remove(), 300);
        }
    }

    function handleResize() {
        if (window.innerWidth > 768 && navMenu.classList.contains('open')) {
            closeNav();
        }
    }

    function handleScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        updateActiveNav();
    }

    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id], .page-header[id]');
        const navLinksAll = document.querySelectorAll('.nav-link');
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinksAll.forEach(link => {
            link.classList.remove('nav-link--active');
            const href = link.getAttribute('href');
            if (href && href.includes('#') && currentSectionId && href.includes(currentSectionId)) {
                link.classList.add('nav-link--active');
            }
        });
    }

    // ==========================================
    // Catalog Filter
    // ==========================================
    function handleFilter(clickedBtn) {
        const filter = clickedBtn.dataset.filter;

        // Update active state
        filterBtns.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-selected', 'false');
        });
        clickedBtn.classList.add('active');
        clickedBtn.setAttribute('aria-selected', 'true');

        // Filter cards (supports both .stone-card and .granite-card)
        const allCards = [...stoneCards, ...graniteCards];
        allCards.forEach(card => {
            const category = card.dataset.category;
            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeUp 0.5s var(--ease-out) both';
            } else {
                card.classList.add('hidden');
            }
        });
    }

    // ==========================================
    // Testimonials Slider
    // ==========================================
    function buildTestimonials() {
        const cards = document.querySelectorAll('.testimonial-card');
        cards.forEach((card, index) => {
            testimonials.push(card);
        });
    }

    function handleTestimonialNav(btn) {
        if (btn.classList.contains('testimonial-btn--prev')) {
            currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        } else {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        }
        updateTestimonials();
    }

    function updateTestimonials() {
        if (!testimonialsTrack || testimonials.length === 0) return;
        const offset = -currentTestimonial * 100;
        testimonialsTrack.style.transform = `translateX(${offset}%)`;
    }

    // ==========================================
    // Stats Counter Animation
    // ==========================================
    function animateStats() {
        if (statsAnimated) return;
        statsAnimated = true;

        statNumbers.forEach(stat => {
            const target = parseInt(stat.dataset.count, 10);
            const duration = 2000;
            const startTime = performance.now();

            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * target);

                if (target >= 1000) {
                    stat.textContent = current.toLocaleString();
                } else {
                    stat.textContent = current;
                }

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    stat.textContent = target.toLocaleString();
                }
            }

            requestAnimationFrame(update);
        });
    }

    // ==========================================
    // Intersection Observer (Scroll Reveal)
    // ==========================================
    function setupIntersectionObserver() {
        // Reveal elements
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => {
            el.classList.add('reveal');
            revealObserver.observe(el);
        });

        // Stats counter
        const statsSection = document.querySelector('.stats-grid');
        if (statsSection) {
            const statsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateStats();
                        statsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });

            statsObserver.observe(statsSection);
        }
    }

    // ==========================================
    // Smooth scroll for anchor links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height'), 10) || 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // Start
    // ==========================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
