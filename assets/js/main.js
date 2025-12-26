/**
 * Main JavaScript for Losiak International School
 * Handles mobile menu and search overlay.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Menu Elements
    const menuBtn = document.querySelector('.menu-btn');
    const menuCloseBtn = document.querySelector('.menu-close-btn');
    const menuOverlay = document.querySelector('.menu-btn-overlay');

    // Search Elements
    const searchBtn = document.querySelector('.mobile-search-btn');
    const searchCloseBtn = document.querySelector('.search-close-btn');
    const searchOverlay = document.querySelector('.mobile-search-overlay');

    const mobileControls = document.querySelector('.mobile-controls');
    const body = document.body;

    // Helper functions
    const toggleOverlayState = (isOpen) => {
        if (isOpen) {
            body.classList.add('overlay-open');
            // body.style.overflow = 'hidden'; // Removed per user request to prevent scrollbar jump
        } else {
            // Only remove if BOTH are closed
            const menuOpen = menuOverlay.classList.contains('is-open');
            const searchOpen = searchOverlay.classList.contains('is-open');
            if (!menuOpen && !searchOpen) {
                body.classList.remove('overlay-open');
                // body.style.overflow = ''; // Removed per user request
            }
        }
    };

    const openMenu = () => {
        menuOverlay.classList.add('is-open');
        closeSearch(); // Ensure other is closed
        toggleOverlayState(true);
    };

    const closeMenu = () => {
        menuOverlay.classList.remove('is-open');
        toggleOverlayState(false);
    };

    const openSearch = () => {
        searchOverlay.classList.add('is-open');
        closeMenu(); // Ensure other is closed
        toggleOverlayState(true);
        // Focus input
        const input = searchOverlay.querySelector('input');
        if (input) setTimeout(() => input.focus(), 100);
    };

    const closeSearch = () => {
        if (searchOverlay) {
            searchOverlay.classList.remove('is-open');
            toggleOverlayState(false);
        }
    };

    // Event Listeners
    if (menuBtn) menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openMenu();
    });

    if (menuCloseBtn) menuCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent bubbling
        closeMenu();
    });

    if (searchBtn) searchBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openSearch();
    });

    if (searchCloseBtn) searchCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSearch();
    });

    // Close menu when clicking a link inside it
    if (menuOverlay) {
        const menuLinks = menuOverlay.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    // Close search when clicking outside
    document.addEventListener('click', (e) => {
        if (!searchOverlay || !searchOverlay.classList.contains('is-open')) return;

        // If click is NOT inside search container AND NOT on the search button
        // (search button checks are handled by stopPropagation, but just in case)
        const isClickInside = searchOverlay.querySelector('.mobile-search-container').contains(e.target);
        if (!isClickInside) {
            closeSearch();
        }
    });

    // Smart Scroll Header Logic (Optimized)
    let lastScrollTop = 0;
    let ticking = false;
    const header = document.querySelector('.main-header');

    if (header) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            if (!ticking) {
                window.requestAnimationFrame(() => {
                    performScrollLogic(scrollTop);
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    function performScrollLogic(scrollTop) {
        if (scrollTop < 0) scrollTop = 0; // Negative scroll safety

        // Don't hide if overlay is open
        if (document.body.classList.contains('overlay-open')) return;

        // Reset at very top
        if (scrollTop <= 50) {
            header.classList.remove('sticky');
            header.classList.remove('scroll-hide');
        }
        // Scroll Logic
        else {
            if (scrollTop > lastScrollTop) {
                // Scrolling Down -> Hide & Transparent
                header.classList.add('scroll-hide');
                header.classList.remove('sticky');
            } else {
                // Scrolling Up -> Show & Red
                header.classList.remove('scroll-hide');
                header.classList.add('sticky');
            }
        }
        lastScrollTop = scrollTop;
    }


    // Footer Accordion Logic (Mobile)
    const accordions = document.querySelectorAll('.footer-accordion');

    accordions.forEach(acc => {
        const header = acc.querySelector('.accordion-header');
        if (header) {
            header.addEventListener('click', () => {
                // Toggle current
                acc.classList.toggle('active');

                // Optional: Close others (Accordian style)
                accordions.forEach(otherAcc => {
                    if (otherAcc !== acc && otherAcc.classList.contains('active')) {
                        otherAcc.classList.remove('active');
                    }
                });
            });
        }
    });
});
