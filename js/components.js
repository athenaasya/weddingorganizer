/**
 * Component Loader Script
 * Dynamically loads shared HTML components (Navbar, Footer) using Fetch API
 */

document.addEventListener('DOMContentLoaded', () => {
    // Determine the current page identifier from the filename
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';
    const pageName = filename.replace('.html', '');

    // 1. Load Navbar
    const navContainer = document.getElementById('navbar-container');
    if (navContainer) {
        fetch('components/navbar.html')
            .then(response => {
                if (!response.ok) throw new Error('Failed to load navbar component');
                return response.text();
            })
            .then(html => {
                navContainer.innerHTML = html;
                highlightActiveLinks(pageName);
                initializeMobileMenu();
            })
            .catch(error => console.error('Error loading navbar:', error));
    }

    // 2. Load Footer
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        fetch('components/footer.html')
            .then(response => {
                if (!response.ok) throw new Error('Failed to load footer component');
                return response.text();
            })
            .then(html => {
                footerContainer.innerHTML = html;
            })
            .catch(error => console.error('Error loading footer:', error));
    }
});

/**
 * Highlighting the current page in navigation links
 */
function highlightActiveLinks(pageName) {
    // Normalise default index page
    const activeKey = (pageName === 'index' || pageName === '') ? 'index' : pageName;
    
    document.querySelectorAll(`.nav-link[data-page="${activeKey}"]`).forEach(link => {
        // Remove inactive styles
        link.classList.remove('text-on-surface-variant');
        
        // Add active styles
        link.classList.add('text-primary', 'border-b', 'border-primary/50', 'pb-1');
    });
}

/**
 * Binding events for mobile menu drawer
 */
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileCloseBtn = document.getElementById('mobile-close-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');

    if (!mobileMenuBtn || !mobileDrawer) return;

    const drawerPanel = mobileDrawer.querySelector('div');

    const openMenu = () => {
        mobileDrawer.classList.remove('pointer-events-none', 'opacity-0');
        mobileDrawer.classList.add('opacity-100');
        if (drawerPanel) {
            drawerPanel.classList.remove('translate-x-full');
            drawerPanel.classList.add('translate-x-0');
        }
    };

    const closeMenu = () => {
        mobileDrawer.classList.remove('opacity-100');
        mobileDrawer.classList.add('opacity-0', 'pointer-events-none');
        if (drawerPanel) {
            drawerPanel.classList.remove('translate-x-0');
            drawerPanel.classList.add('translate-x-full');
        }
    };

    mobileMenuBtn.addEventListener('click', openMenu);
    if (mobileCloseBtn) {
        mobileCloseBtn.addEventListener('click', closeMenu);
    }

    // Close when overlay is clicked
    mobileDrawer.addEventListener('click', (e) => {
        if (e.target === mobileDrawer) {
            closeMenu();
        }
    });
}
