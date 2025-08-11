// Create diamond grid background
function createDiamondGrid() {
    const container = document.getElementById('diamondGrid');
    if (!container) return;
    
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    const diamondSize = 10;
    const spacing = 80;
    
    for (let x = 0; x < containerWidth; x += spacing) {
        for (let y = 0; y < containerHeight; y += spacing) {
            const diamond = document.createElement('div');
            diamond.className = 'diamond';
            diamond.style.left = `${x}px`;
            diamond.style.top = `${y}px`;
            diamond.style.animationDelay = `${Math.random() * 4}s`;
            container.appendChild(diamond);
        }
    }
}

// Floating diamond particles
function createFloatingParticles() {
    setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'diamond-particle';
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${window.innerHeight}px`;
        particle.style.animationDuration = `${5 + Math.random() * 10}s`;
        document.body.appendChild(particle);
        
        // Remove particle after animation completes
        setTimeout(() => {
            particle.remove();
        }, 15000);
    }, 500);
}

// Smooth scrolling
function scrollToSection(selector) {
    const section = document.querySelector(selector);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth'
        });
    }
}

// Form submission
function handleFormSubmission() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });
    }
}

// Mobile menu toggle
function setupMobileMenu() {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createDiamondGrid();
    createFloatingParticles();
    handleFormSubmission();
    setupMobileMenu();
    
    // Add scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});