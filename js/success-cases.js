document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('cases-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const loadMoreBtn = document.getElementById('load-more-btn');

    // Initial State
    let currentFilter = 'all';
    let displayedCount = 9; // Show 9 items initially (3x3)
    let filteredData = [];

    // Initialize
    init();

    function init() {
        filterData('all');
        setupEventListeners();
    }

    function setupEventListeners() {
        // Filter Buttons
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update Active State
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Apply Filter
                const filter = btn.getAttribute('data-filter');
                currentFilter = filter;
                filterData(filter);
            });
        });

        // Load More Button (Mock functionality)
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                // In a real app, this would load more data from server
                // For now, let's just pretend to load and then hide button if all shown
                loadMoreBtn.innerHTML = '로딩 중...';

                setTimeout(() => {
                    displayedCount += 6;
                    renderCards();
                    loadMoreBtn.innerHTML = '더보기 <i class="fa-solid fa-plus"></i>';

                    if (displayedCount >= filteredData.length) {
                        loadMoreBtn.style.display = 'none';
                    }
                }, 500);
            });
        }
    }

    function filterData(filter) {
        if (filter === 'all') {
            filteredData = SUCCESS_DATA;
        } else {
            filteredData = SUCCESS_DATA.filter(item => item.category === filter);
        }

        // Reset display count on filter change or keep it? 
        // Let's reset to show "fresh" view
        displayedCount = 9;

        renderCards();

        // Handle Load More visibility
        if (loadMoreBtn) {
            loadMoreBtn.style.display = filteredData.length > displayedCount ? 'inline-flex' : 'none';
        }
    }

    function renderCards() {
        if (!grid) return;

        grid.innerHTML = '';

        const itemsToShow = filteredData.slice(0, displayedCount);

        if (itemsToShow.length === 0) {
            grid.innerHTML = '<div class="no-result" style="grid-column: 1/-1; text-align: center; color: var(--text-gray); padding: 50px;">해당하는 사례가 없습니다.</div>';
            return;
        }

        itemsToShow.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'case-card animated fadeIn';
            card.style.animationDelay = `${index * 0.05}s`;

            card.innerHTML = `
                <span class="case-badge">${item.badge}</span>
                <h3 class="case-title">${item.title}</h3>
                <p class="case-summary">${item.summary}</p>
                <div class="case-result-box">
                    <span class="result-label">결과: <span style="color:var(--accent);">${item.result}</span></span>
                    <span class="case-date">${item.date}</span>
                </div>
            `;

            grid.appendChild(card);
        });
    }
});
