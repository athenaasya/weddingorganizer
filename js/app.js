/**
 * Samaradana Main Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Scroll Reveal Animations
    initScrollReveal();

    // 2. Initialize Sticky Header Animation
    initStickyHeader();

    // 3. Initialize Portfolio Filters (if on portfolio page)
    if (document.querySelector('.filter-pill')) {
        initPortfolioFilters();
    }
});

/**
 * Scroll Reveal Animation logic
 * Adds .active / .visible classes to animated elements when they enter the viewport
 */
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before coming into view
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active', 'visible');
                // Optional: stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe both .reveal-up and .fade-in-section
    const elementsToReveal = document.querySelectorAll('.reveal-up, .fade-in-section, section');
    elementsToReveal.forEach(el => {
        // Prepare sections that don't have transition styles
        if (el.tagName.toLowerCase() === 'section' && !el.classList.contains('reveal-up') && !el.classList.contains('fade-in-section')) {
            el.classList.add('reveal-up');
        }
        revealObserver.observe(el);
    });
}

/**
 * Sticky Header transition logic
 * Minimizes navbar padding and updates shadow on scroll
 */
function initStickyHeader() {
    const header = document.querySelector('nav');
    if (!header) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('py-2', 'shadow-md');
            header.classList.remove('py-4', 'shadow-sm');
        } else {
            header.classList.add('py-4', 'shadow-sm');
            header.classList.remove('py-2', 'shadow-md');
        }
    };

    // Run once initially
    handleScroll();
    window.addEventListener('scroll', handleScroll);
}

/**
 * Portfolio Filtering logic
 * Filters gallery items by class/category and triggers fade transitions
 */
function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-pill');
    const galleryItems = document.querySelectorAll('.masonry-item');

    if (!filterButtons.length || !galleryItems.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active styling
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'text-primary');
                btn.classList.add('text-on-surface-variant');
            });
            button.classList.add('active', 'text-primary');
            button.classList.remove('text-on-surface-variant');

            const selectedCategory = button.textContent.trim().toLowerCase();

            galleryItems.forEach(item => {
                // Determine item category from it's sub-header text
                const itemCategoryEl = item.querySelector('span');
                const itemCategoryText = itemCategoryEl ? itemCategoryEl.textContent.toLowerCase() : '';

                let isMatch = false;

                if (selectedCategory === 'all works') {
                    isMatch = true;
                } else if (selectedCategory === 'adat jawa') {
                    isMatch = itemCategoryText.includes('adat jawa') || itemCategoryText.includes('jawa');
                } else if (selectedCategory === 'muslim wedding') {
                    isMatch = itemCategoryText.includes('muslim');
                } else if (selectedCategory === 'modern wedding') {
                    isMatch = itemCategoryText.includes('modern');
                } else if (selectedCategory === 'indoor') {
                    isMatch = itemCategoryText.includes('indoor');
                } else if (selectedCategory === 'outdoor') {
                    isMatch = itemCategoryText.includes('outdoor');
                }

                if (isMatch) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 400); // Wait for transition duration
                }
            });
        });
    });
}
