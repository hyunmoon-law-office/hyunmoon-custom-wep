/**
 * Law Office Hyunmoon - Main Page Specific Scripts
 * This script handles carousel, filtering, and main-page only interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Success Stories Carousel
    const track = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.slide-btn.prev');
    const nextBtn = document.querySelector('.slide-btn.next');
    const filterBtns = document.querySelectorAll('.tab-btn');
    const cards = document.querySelectorAll('.case-card');

    if (track) {
        const CARD_GAP = 35;
        let currentIndex = 0;
        let filteredCards = Array.from(cards);

        const updateCarousel = () => {
            if (!track || filteredCards.length === 0) return;
            const cardWidth = filteredCards[0].offsetWidth;
            const offset = currentIndex * (cardWidth + CARD_GAP);
            track.style.transform = `translateX(-${offset}px)`;
        };

        const filterCards = (category) => {
            currentIndex = 0;
            cards.forEach(card => {
                card.classList.add('hiding');
                card.classList.remove('showing');
            });

            setTimeout(() => {
                cards.forEach(card => {
                    const shouldShow = category === 'all' || card.dataset.category === category;
                    card.style.display = shouldShow ? 'flex' : 'none';
                    if (shouldShow) {
                        card.classList.remove('hiding');
                        card.classList.add('showing');
                    }
                });

                filteredCards = Array.from(cards).filter(card => card.style.display !== 'none');
                updateCarousel();

                setTimeout(() => {
                    cards.forEach(card => card.classList.remove('showing'));
                }, 500);
            }, 300);
        };

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                filterCards(btn.dataset.filter);
            });
        });

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateCarousel();
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                const maxIndex = Math.max(0, filteredCards.length - 3);
                if (currentIndex < maxIndex) {
                    currentIndex++;
                    updateCarousel();
                }
            });
        }

        // Resize handling for carousel
        let resizeTimeout;
        window.addEventListener('resize', () => {
            if (resizeTimeout) return;
            resizeTimeout = setTimeout(() => {
                updateCarousel();
                resizeTimeout = null;
            }, 250);
        });
    }

    // 2. Practice Guide Tab Switching
    const practiceTabs = document.querySelectorAll('.practice-tab');
    const practicePanels = document.querySelectorAll('.practice-panel');

    if (practiceTabs.length > 0) {
        practiceTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.target;

                // Remove active class
                practiceTabs.forEach(t => t.classList.remove('active'));
                practicePanels.forEach(p => p.classList.remove('active'));

                // Add active class
                tab.classList.add('active');
                const targetPanel = document.getElementById(`panel-${target}`);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                }
            });
        });
    }

    // 3. Case Selector Category Click Handler
    const caseSelectorItems = document.querySelectorAll('.split-item');
    caseSelectorItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const category = item.dataset.category;
            const href = item.getAttribute('href');
            const targetSection = document.querySelector(href);

            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });

                // If targeting practice guide, switch tab
                if (href === '#practice-guide') {
                    setTimeout(() => {
                        const targetTab = document.querySelector(`.practice-tab[data-target="${category}"]`);
                        if (targetTab) {
                            targetTab.click();
                        }
                    }, 500);
                }
                // If targeting success stories, click filter
                else if (href === '#success-stories') {
                    setTimeout(() => {
                        const filterBtns = document.querySelectorAll('.tab-btn');
                        const targetFilterBtn = Array.from(filterBtns).find(btn => btn.dataset.filter === category);
                        if (targetFilterBtn) {
                            targetFilterBtn.click();
                        }
                    }, 500);
                }
            }
        });
    });

    // 4. Scroll to top on load for Main Page
    const heroSection = document.querySelector('#hero');
    if (heroSection) {
        window.scrollTo(0, 0);
    }
});
