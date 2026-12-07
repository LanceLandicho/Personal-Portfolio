// ========================================
// Mobile Sidebar Toggle
// ========================================

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const sidebar = document.getElementById('sidebar');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (sidebar.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
}

// Close sidebar when clicking on a nav link (mobile)
const sidebarLinks = document.querySelectorAll('.sidebar-link');
sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 968) {
            sidebar.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// ========================================
// Smooth Scrolling for Navigation Links
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offset = 80; // Offset from top
            const targetPosition = target.offsetTop - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Active Sidebar Link on Scroll
// ========================================

const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
    const scrollPosition = window.pageYOffset + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const sidebarLink = document.querySelector(`.sidebar-link[href="#${sectionId}"]`);
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            sidebarLinks.forEach(link => link.classList.remove('active'));
            if (sidebarLink) {
                sidebarLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);

// ========================================
// Scroll Reveal Animation
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for fade-in animation
const animateOnScroll = document.querySelectorAll('.stat-card, .skill-category, .project-card, .achievement-card');

animateOnScroll.forEach(element => {
    element.classList.add('fade-in');
    observer.observe(element);
});

// ========================================
// Skill Progress Bar Animation
// ========================================

const skillBars = document.querySelectorAll('.skill-progress');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progress = entry.target.style.getPropertyValue('--progress');
            entry.target.style.width = progress;
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    bar.style.width = '0';
    skillObserver.observe(bar);
});

// ========================================
// Keyboard Navigation
// ========================================

document.addEventListener('keydown', (e) => {
    // ESC to close mobile sidebar
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ========================================
// Parallax Effect for Hero Background
// ========================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ========================================
// Page Load Animation
// ========================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate hero content on load
    const heroText = document.querySelector('.hero-text');
    
    if (heroText) {
        heroText.style.opacity = '0';
        heroText.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            heroText.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            heroText.style.opacity = '1';
            heroText.style.transform = 'translateY(0)';
        }, 100);
    }
});

// ========================================
// Sidebar auto-hide on outside click (mobile)
// ========================================

document.addEventListener('click', (e) => {
    if (window.innerWidth <= 968) {
        const isClickInsideSidebar = sidebar.contains(e.target);
        const isClickOnToggle = mobileMenuToggle.contains(e.target);
        
        if (!isClickInsideSidebar && !isClickOnToggle && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// ========================================
// Performance Monitoring
// ========================================

// Log performance metrics in development
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page Load Time: ${pageLoadTime}ms`);
        }, 0);
    });
}

// ========================================
// Console Easter Egg
// ========================================

console.log('%c👋 Hello there!', 'font-size: 24px; font-weight: bold; color: #6366f1;');
console.log('%cInterested in how this portfolio was built?', 'font-size: 14px; color: #a1a1aa;');
console.log('%cFeel free to reach out! 🚀', 'font-size: 14px; color: #a1a1aa;');
console.log('%c💼 Portfolio by Lance Landicho', 'font-size: 12px; color: #71717a; font-style: italic;');


// ========================================
// 3D Carousel Functionality for Projects
// ========================================

const cards3d = document.querySelectorAll('.project-card-3d');

let current3dIndex = 1; // Start with middle card active
const total3dCards = cards3d.length;

function update3DCarousel() {
    cards3d.forEach((card, index) => {
        // Remove all classes
        card.classList.remove('left', 'active', 'right');
        
        // Calculate position relative to current active card
        const position = (index - current3dIndex + total3dCards) % total3dCards;
        
        if (position === 0) {
            card.classList.add('active');
        } else if (position === total3dCards - 1) {
            card.classList.add('left');
        } else if (position === 1) {
            card.classList.add('right');
        } else {
            // Hide cards that are not adjacent
            card.style.display = 'none';
            return;
        }
        card.style.display = 'block';
    });
}

// Click on cards to make them active
cards3d.forEach((card, index) => {
    card.addEventListener('click', () => {
        if (!card.classList.contains('active')) {
            current3dIndex = index;
            update3DCarousel();
        }
    });
});

// Keyboard navigation for 3D carousel
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        current3dIndex = (current3dIndex - 1 + total3dCards) % total3dCards;
        update3DCarousel();
    } else if (e.key === 'ArrowRight') {
        current3dIndex = (current3dIndex + 1) % total3dCards;
        update3DCarousel();
    }
});

// Touch/swipe support for 3D carousel
let touchStartX = 0;
let touchEndX = 0;

const projectsContainer = document.querySelector('.projects-3d');

if (projectsContainer) {
    projectsContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    projectsContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            // Swipe left - next
            current3dIndex = (current3dIndex + 1) % total3dCards;
            update3DCarousel();
        }
        if (touchEndX > touchStartX + 50) {
            // Swipe right - previous
            current3dIndex = (current3dIndex - 1 + total3dCards) % total3dCards;
            update3DCarousel();
        }
    }
}

// Initialize 3D carousel
update3DCarousel();
