/**
 * Legal Column Page (법률 칼럼) — list, filter and article modal
 * Data comes from js/column-data.js (COLUMN_DATA)
 */
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('columns-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const loadMoreBtn = document.getElementById('load-more-btn');
    const loadsMoreContainer = loadMoreBtn ? loadMoreBtn.closest('.load-more-container') : null;

    const modal = document.getElementById('column-modal');
    const modalScroll = document.getElementById('column-modal-scroll');
    const modalCloseBtn = document.getElementById('column-modal-close');
    const modalBadge = document.getElementById('column-modal-badge');
    const modalTitle = document.getElementById('column-modal-title');
    const modalDate = document.getElementById('column-modal-date');
    const modalBody = document.getElementById('column-modal-body');

    const FIRST_COUNT = 9;
    const MORE_COUNT = 6;

    const categoryLabel = {
        all: '전체',
        divorce: '이혼 · 가사',
        criminal: '형사 · 성범죄',
        civil: '민사 · 부동산'
    };

    let currentFilter = 'all';
    let displayedCount = FIRST_COUNT;
    let filteredData = [];
    let lastFocusedCard = null;

    if (!grid || typeof COLUMN_DATA === 'undefined') return;

    init();

    function init() {
        filterData('all');
        setupFilterListeners();
        setupLoadMore();
        setupModal();
        openFromHash();
    }

    /* ---------- List ---------- */

    function setupFilterListeners() {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');

                currentFilter = btn.getAttribute('data-filter');
                filterData(currentFilter);
            });
        });
    }

    function filterData(filter) {
        filteredData = filter === 'all'
            ? COLUMN_DATA
            : COLUMN_DATA.filter(item => item.category === filter);

        displayedCount = FIRST_COUNT;
        renderCards();
        updateLoadMore();
    }

    function setupLoadMore() {
        if (!loadMoreBtn) return;
        loadMoreBtn.addEventListener('click', () => {
            loadMoreBtn.innerHTML = '로딩 중...';
            window.setTimeout(() => {
                displayedCount += MORE_COUNT;
                renderCards();
                loadMoreBtn.innerHTML = '더보기 <i class="fa-solid fa-plus"></i>';
                updateLoadMore();
            }, 250);
        });
    }

    function updateLoadMore() {
        if (!loadsMoreContainer) return;
        loadsMoreContainer.style.display = filteredData.length > displayedCount ? 'block' : 'none';
    }

    function renderCards() {
        grid.innerHTML = '';

        if (filteredData.length === 0) {
            grid.innerHTML = `
                <div class="column-empty">
                    <strong>${categoryLabel[currentFilter] || ''} 칼럼은 준비 중입니다</strong>
                    곧 새로운 글을 올리겠습니다.<br>
                    전체보기에서 다른 칼럼을 먼저 읽어 보세요.
                </div>`;
            return;
        }

        filteredData.slice(0, displayedCount).forEach((item, index) => {
            const card = document.createElement('article');
            card.className = 'column-card animated fadeIn';
            card.style.animationDelay = `${index * 0.05}s`;

            card.innerHTML = `
                <a class="column-card-link" href="column.html#${item.id}" data-column-id="${item.id}">
                    <span class="column-badge">${item.badge}</span>
                    <h3 class="column-title">${item.title}</h3>
                    <p class="column-summary">${item.summary}</p>
                    <div class="column-card-foot">
                        <span class="column-date">${item.date}</span>
                        <span class="column-read">
                            전문 읽기
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <path d="M5 12h14M12 5l7 7-7 7"></path>
                            </svg>
                        </span>
                    </div>
                </a>`;

            grid.appendChild(card);
        });
    }

    /* ---------- Modal ---------- */

    function setupModal() {
        if (!modal) return;

        grid.addEventListener('click', (event) => {
            const link = event.target.closest('.column-card-link');
            if (!link) return;
            event.preventDefault();
            lastFocusedCard = link;
            openColumn(link.getAttribute('data-column-id'), true);
        });

        modal.addEventListener('click', (event) => {
            if (event.target.closest('[data-column-close="true"]')) {
                closeColumn(true);
            }
        });

        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', () => closeColumn(true));
        }

        document.addEventListener('keydown', (event) => {
            if (!modal.classList.contains('is-open')) return;

            if (event.key === 'Escape') {
                event.preventDefault();
                closeColumn(true);
                return;
            }

            if (event.key === 'Tab') {
                trapFocus(event);
            }
        });

        window.addEventListener('popstate', openFromHash);
        window.addEventListener('hashchange', openFromHash);
    }

    function trapFocus(event) {
        const focusables = modal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    function findColumn(id) {
        if (!id) return null;
        return COLUMN_DATA.find(item => item.id === id) || null;
    }

    function openColumn(id, updateHistory) {
        const column = findColumn(id);
        if (!column || !modal) return;

        modalBadge.textContent = column.badge;
        modalTitle.textContent = column.title;
        modalDate.textContent = column.date;
        modalBody.innerHTML = column.content;

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('column-modal-open');

        if (modalScroll) modalScroll.scrollTop = 0;

        window.setTimeout(() => {
            if (modalCloseBtn) {
                modalCloseBtn.focus();
            } else if (modalTitle) {
                modalTitle.setAttribute('tabindex', '-1');
                modalTitle.focus();
            }
        }, 30);

        if (updateHistory && window.location.hash !== `#${column.id}`) {
            window.history.pushState({ column: column.id }, '', `#${column.id}`);
        }
    }

    function closeColumn(updateHistory) {
        if (!modal || !modal.classList.contains('is-open')) return;

        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('column-modal-open');

        if (updateHistory) {
            const base = window.location.pathname + window.location.search;
            window.history.replaceState(null, '', base);
        }

        if (lastFocusedCard && document.contains(lastFocusedCard)) {
            lastFocusedCard.focus();
        } else {
            lastFocusedCard = null;
        }
    }

    function openFromHash() {
        const id = decodeURIComponent(window.location.hash.replace('#', ''));
        if (id && findColumn(id)) {
            openColumn(id, false);
        } else {
            closeColumn(false);
        }
    }
});
