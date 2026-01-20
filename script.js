/**
 * Vansh Reddy Cheguri - Wedding Profile
 * Interactive JavaScript Functions
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initSmoothScrolling();
    initNavigationHighlight();
    initFormHandling();
    initScrollAnimations();
    initParallaxEffect();
});

/**
 * Smooth Scrolling for Navigation Links
 */
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.profile-nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navHeight = document.querySelector('.profile-nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Highlight Active Navigation Section
 */
function initNavigationHighlight() {
    const sections = document.querySelectorAll('.profile-section');
    const navLinks = document.querySelectorAll('.profile-nav a');

    function highlightNav() {
        const navHeight = document.querySelector('.profile-nav').offsetHeight;
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Add active class styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .profile-nav a.active {
            background: linear-gradient(135deg, #d4af37 0%, #f0e68c 50%, #d4af37 100%);
            color: #8b0000;
        }
    `;
    document.head.appendChild(style);

    window.addEventListener('scroll', highlightNav);
    highlightNav(); // Initial call
}

/**
 * Form Handling and Validation
 */
function initFormHandling() {
    const form = document.getElementById('interestForm');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const formData = {
                brideFamily: document.getElementById('brideFamily').value.trim(),
                brideName: document.getElementById('brideName').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                email: document.getElementById('email').value.trim(),
                message: document.getElementById('message').value.trim()
            };

            // Basic validation
            if (!validateForm(formData)) {
                return;
            }

            // Show success message
            showSuccessMessage();

            // Reset form
            form.reset();
        });
    }
}

/**
 * Form Validation
 */
function validateForm(data) {
    // Check required fields
    if (!data.brideFamily || !data.brideName || !data.phone || !data.email) {
        showAlert('Please fill in all required fields.', 'error');
        return false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showAlert('Please enter a valid email address.', 'error');
        return false;
    }

    // Validate phone (basic check for Indian numbers)
    const phoneRegex = /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,7}$/;
    if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
        showAlert('Please enter a valid phone number.', 'error');
        return false;
    }

    return true;
}

/**
 * Show Alert Message
 */
function showAlert(message, type) {
    // Remove existing alerts
    const existingAlert = document.querySelector('.form-alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    // Create alert element
    const alert = document.createElement('div');
    alert.className = `form-alert ${type}`;
    alert.innerHTML = `
        <span class="alert-icon">${type === 'error' ? '⚠️' : '✅'}</span>
        <span class="alert-message">${message}</span>
    `;

    // Add styles
    alert.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        padding: 15px 30px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 9999;
        animation: slideDown 0.3s ease;
        background: ${type === 'error' ? '#ffebee' : '#e8f5e9'};
        border: 2px solid ${type === 'error' ? '#ef5350' : '#66bb6a'};
        color: ${type === 'error' ? '#c62828' : '#2e7d32'};
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    `;

    document.body.appendChild(alert);

    // Remove alert after 4 seconds
    setTimeout(() => {
        alert.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    }, 4000);
}

/**
 * Show Success Message Modal
 */
function showSuccessMessage() {
    // Create modal overlay
    const overlay = document.createElement('div');
    overlay.className = 'success-modal-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    // Create modal content
    const modal = document.createElement('div');
    modal.className = 'success-modal';
    modal.innerHTML = `
        <div class="modal-icon">🎊</div>
        <h3>Thank You!</h3>
        <p>Your interest has been recorded successfully.</p>
        <p>The Cheguri family will review your profile and get back to you soon.</p>
        <p class="blessing-text">शुभकामनाएं 🙏</p>
        <button class="close-modal-btn">Close</button>
    `;

    modal.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 20px;
        text-align: center;
        max-width: 400px;
        margin: 20px;
        animation: scaleIn 0.3s ease;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    `;

    // Style modal elements
    const styleContent = `
        .success-modal .modal-icon {
            font-size: 4rem;
            margin-bottom: 15px;
        }
        .success-modal h3 {
            color: #228b22;
            font-family: 'Playfair Display', serif;
            font-size: 1.8rem;
            margin-bottom: 15px;
        }
        .success-modal p {
            color: #5c4033;
            margin-bottom: 10px;
        }
        .success-modal .blessing-text {
            color: #c41e3a;
            font-size: 1.2rem;
            font-weight: 600;
            margin-top: 20px;
        }
        .success-modal .close-modal-btn {
            background: linear-gradient(135deg, #228b22 0%, #1a5c1a 100%);
            color: white;
            border: none;
            padding: 12px 35px;
            border-radius: 25px;
            font-size: 1rem;
            cursor: pointer;
            margin-top: 20px;
            transition: all 0.3s ease;
        }
        .success-modal .close-modal-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 5px 20px rgba(34, 139, 34, 0.3);
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes scaleIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        @keyframes slideDown {
            from { transform: translate(-50%, -100%); opacity: 0; }
            to { transform: translate(-50%, 0); opacity: 1; }
        }
        @keyframes slideUp {
            from { transform: translate(-50%, 0); opacity: 1; }
            to { transform: translate(-50%, -100%); opacity: 0; }
        }
    `;

    const style = document.createElement('style');
    style.textContent = styleContent;
    document.head.appendChild(style);

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal-btn');
    closeBtn.addEventListener('click', () => {
        overlay.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => overlay.remove(), 300);
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.style.animation = 'fadeIn 0.3s ease reverse';
            setTimeout(() => overlay.remove(), 300);
        }
    });
}

/**
 * Scroll Animations for Sections
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        .profile-section {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        .profile-section.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        .detail-card, .family-member, .timeline-item, .preference-category, .contact-card {
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.4s ease;
        }
        .animate-in .detail-card,
        .animate-in .family-member,
        .animate-in .timeline-item,
        .animate-in .preference-category,
        .animate-in .contact-card {
            opacity: 1;
            transform: translateY(0);
        }
        .animate-in .detail-card:nth-child(1) { transition-delay: 0.1s; }
        .animate-in .detail-card:nth-child(2) { transition-delay: 0.15s; }
        .animate-in .detail-card:nth-child(3) { transition-delay: 0.2s; }
        .animate-in .detail-card:nth-child(4) { transition-delay: 0.25s; }
        .animate-in .detail-card:nth-child(5) { transition-delay: 0.3s; }
        .animate-in .detail-card:nth-child(6) { transition-delay: 0.35s; }
        .animate-in .detail-card:nth-child(7) { transition-delay: 0.4s; }
        .animate-in .detail-card:nth-child(8) { transition-delay: 0.45s; }

        .animate-in .family-member:nth-child(1) { transition-delay: 0.1s; }
        .animate-in .family-member:nth-child(2) { transition-delay: 0.2s; }
        .animate-in .family-member:nth-child(3) { transition-delay: 0.3s; }

        .animate-in .timeline-item:nth-child(1) { transition-delay: 0.1s; }
        .animate-in .timeline-item:nth-child(2) { transition-delay: 0.2s; }
        .animate-in .timeline-item:nth-child(3) { transition-delay: 0.3s; }

        .animate-in .preference-category:nth-child(1) { transition-delay: 0.1s; }
        .animate-in .preference-category:nth-child(2) { transition-delay: 0.2s; }
        .animate-in .preference-category:nth-child(3) { transition-delay: 0.3s; }
        .animate-in .preference-category:nth-child(4) { transition-delay: 0.4s; }

        .animate-in .contact-card:nth-child(1) { transition-delay: 0.1s; }
        .animate-in .contact-card:nth-child(2) { transition-delay: 0.2s; }
        .animate-in .contact-card:nth-child(3) { transition-delay: 0.3s; }
    `;
    document.head.appendChild(style);

    // Observe all sections
    document.querySelectorAll('.profile-section').forEach(section => {
        observer.observe(section);
    });
}

/**
 * Parallax Effect for Hero Section
 */
function initParallaxEffect() {
    const hero = document.querySelector('.hero-section');
    const heroContent = document.querySelector('.hero-content');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroHeight = hero.offsetHeight;

        if (scrolled <= heroHeight) {
            const parallaxValue = scrolled * 0.4;
            heroContent.style.transform = `translateY(${parallaxValue}px)`;
            heroContent.style.opacity = 1 - (scrolled / heroHeight) * 0.5;
        }
    });
}

/**
 * Add Floating Decoration Elements
 */
function addFloatingDecorations() {
    const decorations = ['🪷', '🌸', '✨', '🌺'];
    const container = document.createElement('div');
    container.className = 'floating-decorations';
    container.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;

    for (let i = 0; i < 8; i++) {
        const decoration = document.createElement('span');
        decoration.textContent = decorations[Math.floor(Math.random() * decorations.length)];
        decoration.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 20 + 15}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: 0.1;
            animation: floatAround ${Math.random() * 10 + 15}s linear infinite;
        `;
        container.appendChild(decoration);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatAround {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            25% { transform: translate(20px, -30px) rotate(90deg); }
            50% { transform: translate(-10px, -60px) rotate(180deg); }
            75% { transform: translate(-30px, -30px) rotate(270deg); }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(container);
}

// Initialize floating decorations
addFloatingDecorations();

/**
 * Navigation Bar Scroll Effect
 */
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.profile-nav');
    if (window.scrollY > 100) {
        nav.style.boxShadow = '0 4px 30px rgba(139, 0, 0, 0.3)';
    } else {
        nav.style.boxShadow = '0 4px 20px rgba(139, 0, 0, 0.2)';
    }
});

/**
 * Console Welcome Message
 */
console.log('%c🪷 Vansh Reddy Cheguri - Wedding Profile 🪷',
    'color: #c41e3a; font-size: 20px; font-weight: bold; font-family: Georgia, serif;');
console.log('%cLooking for a beautiful Reddy bride from a respectable family.',
    'color: #d4af37; font-size: 14px;');
console.log('%c✨ शुभ मंगल सावधान ✨',
    'color: #228b22; font-size: 16px; font-style: italic;');
