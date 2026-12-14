/**
 * Law Office Hyunmoon - Shared UI Components
 * This script handles injection of common UI elements (Header, Footer, Floating Menu)
 */

const UIComponents = {
    // 1. Global Header Template
    header: `
    <header class="main-header">
        <div class="header-inner container">
            <h1 class="logo">
                <a href="index.html">
                    <img src="assets/images/hyunmoon_logo_w.png" alt="법률사무소 현문" class="logo-img" width="160">
                </a>
            </h1>

            <nav class="gnb">
                <ul class="gnb-list">

                    <li class="gnb-item" data-path="introduction.html"><a href="introduction.html">현문 소개</a></li>
                    <li class="gnb-item" data-path="practice-areas.html"><a href="practice-areas.html">업무 분야</a></li>
                    <li class="gnb-item" data-path="success-cases.html"><a href="success-cases.html">승소 사례</a></li>
                    <li class="gnb-item" data-path="column.html"><a href="column.html">법률 칼럼</a></li>
                    <li class="gnb-item" data-path="consultation.html"><a href="consultation.html#location">오시는 길</a></li>
                </ul>
            </nav>

            <div class="header-actions">
                <a href="consultation.html" class="btn-contact">
                    <span class="btn-text-pc">24시 상담 가능</span>
                    <span class="btn-text-mo">24시 상담 가능</span>
                    <svg class="pc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                </a>
                <button class="m-menu-trigger" aria-label="메뉴 열기">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </div>
    </header>
    `,

    // 2. Mobile Menu Template
    mobileMenu: `
    <div class="mobile-menu-drawer">
        <div class="m-menu-header">
            <h1 class="m-logo">
                <a href="index.html">
                    <img src="assets/images/hyunmoon_logo_w.png" alt="법률사무소 현문" width="120">
                </a>
            </h1>
            <button class="m-menu-close" aria-label="메뉴 닫기">
                <span></span><span></span>
            </button>
        </div>
        <nav class="m-gnb">
            <ul class="m-gnb-list">
                <li class="m-gnb-item"><a href="introduction.html">현문 소개</a></li>
                <li class="m-gnb-item"><a href="practice-areas.html">업무 분야</a></li>
                <li class="m-gnb-item"><a href="success-cases.html">승소 사례</a></li>
                <li class="m-gnb-item"><a href="column.html">법률 칼럼</a></li>
                <li class="m-gnb-item"><a href="consultation.html#location">오시는 길</a></li>
            </ul>
        </nav>
        <div class="m-menu-footer">
            <a href="consultation.html" class="btn-contact">
                <span>24시 상담 가능</span>
            </a>
        </div>
    </div>
    <div class="m-menu-overlay"></div>
    `,

    // 3. Global Footer Template
    footer: `
    <footer class="footer">
        <div class="footer-container">
            <div class="footer-top">
                <div class="footer-brand">
                    <img src="assets/images/hyunmoon_logo_w.png" alt="법률사무소 현문" class="footer-logo-img" width="200" height="80">
                </div>
                <div class="footer-grid">
                    <div class="footer-col">
                        <h4 class="col-title">CONTACT</h4>
                        <ul class="col-list">
                            <li><strong>P.</strong> 031. 492. 0518</li>
                            <li><strong>E.</strong> hyunmoonlaw@naver.com</li>
                            <li><strong>사업자등록번호</strong> 227-61-00682</li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4 class="col-title">OFFICE</h4>
                        <p class="col-text">경기도 안산시 단원구 원본로 44, 퍼스트타운 3층</p>
                        <p class="col-text sub">first town, 3F, 44 Wonbon-ro, Ansan-si</p>
                    </div>
                    <div class="footer-col">
                        <h4 class="col-title">HOURS</h4>
                        <p class="col-text">평일 09:00 - 18:00</p>
                        <p class="col-text sub">토·일요 및 공휴일 휴무</p>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <div class="footer-copyright">
                    &copy; 2026 Law Office Hyunmoon. All rights reserved.
                </div>
            </div>
        </div>
    </footer>
    `,

    // 3. Floating Menu Template
    floating: `
    <div class="floating-action-menu">
        <a href="tel:031-492-0518" class="float-item" aria-label="대표전화">
            <svg class="float-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span class="float-label">대표전화</span>
        </a>
        <a href="http://pf.kakao.com/_zxoaDxj" target="_blank" class="float-item" aria-label="카카오톡 상담">
            <svg class="float-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            <span class="float-label">카카오톡</span>
        </a>
        <a href="https://booking.naver.com/booking/6/bizes/1250736/items/6235406?area=pll&lang=ko&startDate=2026-01-30&theme=place" target="_blank" class="float-item" aria-label="예약하기">
            <svg class="float-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span class="float-label">예약하기</span>
        </a>
        <a href="#hero" class="float-item top-btn" aria-label="위로 가기">
            <svg class="float-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 15l-6-6-6 6"></path>
            </svg>
            <span class="float-label">TOP</span>
        </a>
    </div>
    `,

    // Component Injection Logic
    init() {
        const headerPlaceholder = document.getElementById('header-placeholder');
        const footerPlaceholder = document.getElementById('footer-placeholder');
        const floatingPlaceholder = document.getElementById('floating-placeholder');

        if (headerPlaceholder) {
            headerPlaceholder.innerHTML = this.header;
            this.setActiveNavLink();
            this.initHeaderInteractions();
        }
        if (footerPlaceholder) footerPlaceholder.innerHTML = this.footer;
        if (floatingPlaceholder) {
            floatingPlaceholder.innerHTML = this.floating;
            this.initFloatingInteractions();
        }

        // Inject Mobile Menu
        const mobileMenuContainer = document.createElement('div');
        mobileMenuContainer.id = 'mobile-menu-container';
        mobileMenuContainer.innerHTML = this.mobileMenu;
        document.body.appendChild(mobileMenuContainer);
        this.initMobileMenuInteractions();
    },

    // 4. Mobile Menu Interactions
    initMobileMenuInteractions() {
        const mMenuTrigger = document.querySelector('.m-menu-trigger');
        const mMenuClose = document.querySelector('.m-menu-close');
        const mOverlay = document.querySelector('.m-menu-overlay');
        const mDrawer = document.querySelector('.mobile-menu-drawer');
        const mLinks = document.querySelectorAll('.m-gnb-item a');

        if (!mMenuTrigger || !mDrawer) return;

        const openMenu = () => {
            mDrawer.classList.add('active');
            mOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        const closeMenu = () => {
            mDrawer.classList.remove('active');
            mOverlay.classList.remove('active');
            document.body.style.overflow = '';
        };

        mMenuTrigger.addEventListener('click', openMenu);
        if (mMenuClose) mMenuClose.addEventListener('click', closeMenu);
        if (mOverlay) mOverlay.addEventListener('click', closeMenu);

        mLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    },

    // 5. Header Interactions (Sticky Only)
    initHeaderInteractions() {
        const header = document.querySelector('.main-header');

        if (!header) return;

        // Sticky Header on Scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    },

    // 5. Floating Menu Interactions
    initFloatingInteractions() {
        const topBtn = document.querySelector('.top-btn');
        if (topBtn) {
            topBtn.addEventListener('click', (e) => {
                const isAnchor = topBtn.getAttribute('href').startsWith('#');
                if (isAnchor) {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        }
    },

    // Handle Active Menu State
    setActiveNavLink() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const navItems = document.querySelectorAll('.gnb-item');

        navItems.forEach(item => {
            const dataPath = item.getAttribute('data-path');
            if (dataPath === currentPath) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
};

// Start injection when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    UIComponents.init();
});
