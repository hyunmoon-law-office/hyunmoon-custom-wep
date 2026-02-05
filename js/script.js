/**
 * Law Office Hyunmoon - Common Scripts
 * This script handles basic interactions for all pages.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll for local anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#' || href === '#hero' || href === '#location') {
                const target = document.querySelector(href === '#hero' ? '.section-hero' : href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
                return;
            }

            const targetSection = document.querySelector(href);
            if (targetSection) {
                e.preventDefault();
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
