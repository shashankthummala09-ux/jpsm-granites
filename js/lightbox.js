/* ============================================
   JPSM EXPORTS — Lightbox
   ============================================ */

(function () {
    'use strict';

    const lightbox = document.getElementById('lightbox');
    const lightboxImage = lightbox ? lightbox.querySelector('.lightbox-image') : null;
    const lightboxTitle = lightbox ? lightbox.querySelector('.lightbox-title') : null;
    const lightboxOrigin = lightbox ? lightbox.querySelector('.lightbox-origin') : null;
    const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;
    const lightboxPrev = lightbox ? lightbox.querySelector('.lightbox-prev') : null;
    const lightboxNext = lightbox ? lightbox.querySelector('.lightbox-next') : null;

    let currentImages = [];
    let currentIndex = 0;

    function init() {
        const cards = document.querySelectorAll('.granite-card');
        cards.forEach((card, index) => {
            card.addEventListener('click', () => openLightbox(index));
        });

        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        if (lightboxPrev) lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
        if (lightboxNext) lightboxNext.addEventListener('click', () => navigateLightbox(1));

        document.addEventListener('keydown', handleKeydown);

        if (lightbox) {
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) closeLightbox();
            });
        }
    }

    function openLightbox(index) {
        currentImages = Array.from(document.querySelectorAll('.granite-card')).map(card => ({
            src: card.querySelector('img').src,
            alt: card.querySelector('img').alt,
            name: card.dataset.name,
            origin: card.querySelector('.granite-origin').textContent
        }));
        currentIndex = index;
        updateLightbox();
        if (lightbox) lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (lightbox) lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function navigateLightbox(direction) {
        currentIndex = (currentIndex + direction + currentImages.length) % currentImages.length;
        updateLightbox();
    }

    function updateLightbox() {
        if (!lightboxImage || !lightboxTitle || !lightboxOrigin || currentImages.length === 0) return;
        const item = currentImages[currentIndex];
        lightboxImage.src = item.src;
        lightboxImage.alt = item.alt;
        lightboxTitle.textContent = item.name;
        lightboxOrigin.textContent = item.origin;
    }

    function handleKeydown(e) {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
