class StickyNavbar {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navMenu = document.getElementById('nav-menu');
        this.hamburger = document.getElementById('hamburger');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.sections = {};
        this.currentSection = null;
        this.scrollTimeout = null;
        
        this.init();
    }

    init() {
        this.setupSections();
        this.bindEvents();
        this.observeScroll();
    }

    setupSections() {
        // Map nav links to sections
        this.navLinks.forEach(link => {
            const sectionId = link.getAttribute('href');
            const section = document.querySelector(sectionId);
            if (section) {
                this.sections[link.dataset.section] = {
                    element: section,
                    link: link
                };
            }
        });
    }

    bindEvents() {
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        });

        // Smooth scrolling for nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                this.closeMobileMenu();
            });
        });

        // Mobile menu toggle
        this.hamburger.addEventListener('click', () => {
            this.navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.navbar.contains(e.target)) {
                this.closeMobileMenu();
            }
        });
    }

    closeMobileMenu() {
        this.navMenu.classList.remove('active');
    }

    observeScroll() {
        let ticking = false;

        const updateActiveLink = () => {
            const scrollPosition = window.scrollY + 100; // Offset for navbar height

            let activeSection = null;

            // Check which section is currently in view
            for (let [sectionKey, sectionData] of Object.entries(this.sections)) {
                const sectionTop = sectionData.element.offsetTop;
                const sectionHeight = sectionData.element.clientHeight;

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    activeSection = sectionData.link;
                    break;
                }
            }

            // Update active link
            if (activeSection && activeSection !== this.currentSection) {
                this.setActiveLink(activeSection);
            }

            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateActiveLink);
                ticking = true;
            }
        });
    }

    setActiveLink(activeLink) {
        // Remove active class from all links
        this.navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Add active class to current link
        activeLink.classList.add('active');
        this.currentSection = activeLink;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new StickyNavbar();
});