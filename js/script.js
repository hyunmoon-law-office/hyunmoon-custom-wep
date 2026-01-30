// ====================================
// DOM Cache & Constants
// ====================================
const menuTrigger = document.querySelector('.menu-trigger');
const sidebar = document.querySelector('.sidebar-nav');
const menuLinks = document.querySelectorAll('.side-menu a');
const sections = document.querySelectorAll('section');
const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.slide-btn.prev');
const nextBtn = document.querySelector('.slide-btn.next');
const filterBtns = document.querySelectorAll('.tab-btn');
const cards = document.querySelectorAll('.case-card');

const SECTION_OFFSET = 200;
const RESIZE_THROTTLE = 250;
const CARD_GAP = 35;

// ====================================
// 1. Menu Toggle
// ====================================
if (menuTrigger && sidebar) {
    menuTrigger.addEventListener('click', () => {
        menuTrigger.classList.toggle('active');
        sidebar.classList.toggle('active');
    });
}

// ====================================
//* --- Practice Guide Tab Logic --- */
const practiceTabs = document.querySelectorAll('.practice-tab');
const practicePanels = document.querySelectorAll('.practice-panel');

if (practiceTabs.length > 0) {
    practiceTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            practiceTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            // specific target
            const target = tab.dataset.target;

            // Switch panels
            practicePanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `panel-${target}`) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

/* --- Case Selector Logic (Link to Practice Guide) --- */
const caseSelectorItems = document.querySelectorAll('.split-item');

caseSelectorItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        const category = item.dataset.category; // divorce, criminal, civil
        const targetSection = document.querySelector('#practice-guide');

        if (targetSection) {
            // Scroll to the section
            targetSection.scrollIntoView({ behavior: 'smooth' });

            // Activate the corresponding tab
            if (category) {
                // Find tab with this target
                const targetTab = document.querySelector(`.practice-tab[data-target="${category}"]`);
                if (targetTab) {
                    targetTab.click();
                }
            }
        }
    });
});
// 2. Navigation Links - Smooth Scroll to Sections
// ====================================
menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(href);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                // 메뉴 닫기
                if (menuTrigger?.classList.contains('active')) {
                    menuTrigger.classList.remove('active');
                    sidebar.classList.remove('active');
                }
            }
        }
    });
});

// ====================================
// 3. Active Section Highlighting
// ====================================
const updateActiveSection = () => {
    let currentSection = '';
    const scrollY = window.scrollY + SECTION_OFFSET;

    sections.forEach(section => {
        if (section.offsetTop <= scrollY) {
            currentSection = section.getAttribute('id');
        }
    });

    menuLinks.forEach(link => {
        const isActive = link.getAttribute('href') === `#${currentSection}`;
        link.parentElement.classList.toggle('active', isActive);
    });
};

window.addEventListener('scroll', updateActiveSection, { passive: true });
updateActiveSection();

// ====================================
// 4. Success Stories Carousel
// ====================================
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

    // 먼저 모든 카드에 hiding 클래스 추가 (페이드 아웃)
    cards.forEach(card => {
        card.classList.add('hiding');
        card.classList.remove('showing');
    });

    // 애니메이션 후 display 변경
    setTimeout(() => {
        cards.forEach(card => {
            const shouldShow = category === 'all' || card.dataset.category === category;
            card.style.display = shouldShow ? 'flex' : 'none';

            if (shouldShow) {
                // hiding 클래스 제거하고 showing 클래스 추가
                card.classList.remove('hiding');
                card.classList.add('showing');
            }
        });

        filteredCards = Array.from(cards).filter(card => card.style.display !== 'none');
        updateCarousel();

        // showing 애니메이션 완료 후 클래스 제거
        setTimeout(() => {
            cards.forEach(card => {
                card.classList.remove('showing');
            });
        }, 500);
    }, 300); // hiding 애니메이션 시간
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

// ====================================
// 5. Responsive Adjustments
// ====================================
let resizeTimeout;
window.addEventListener('resize', () => {
    if (resizeTimeout) return;
    resizeTimeout = setTimeout(() => {
        updateCarousel();
        resizeTimeout = null;
    }, RESIZE_THROTTLE);
});

// ====================================
// 6. Case Selector Category Click Handler
// ====================================
// (Removed as per request to decouple Practice Areas from Success Cases)


// ====================================
// 7. Scroll to Hero on Page Load
// ====================================
document.addEventListener('DOMContentLoaded', () => {
    const heroSection = document.querySelector('#hero');
    if (heroSection) {
        window.scrollTo(0, 0);
    }
});
