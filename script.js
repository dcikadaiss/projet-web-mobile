// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeNavigation();
    initializeCounters();
    initializeScrollEffects();
    initializeInteractions();
    initializeBackToTop();
});

// Initialize Animations
function initializeAnimations() {
    // Animate elements on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-card, .step, .benefit-item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Set initial states
    document.querySelectorAll('.feature-card, .step, .benefit-item').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Initial check
}

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Navbar scroll effect
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }

        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Smooth scrolling for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Counter animations
function initializeCounters() {
    const counters = document.querySelectorAll('[data-count]');
    let countersAnimated = false;

    const animateCounters = () => {
        if (countersAnimated) return;

        const heroStats = document.querySelector('.hero-stats');
        const heroStatsTop = heroStats.getBoundingClientRect().top;

        if (heroStatsTop < window.innerHeight * 0.8) {
            countersAnimated = true;
            
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;

                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        if (current > target) current = target;
                        
                        // Format number with spaces for FCFA or commas for others
                        const displayValue = Math.floor(current).toLocaleString('fr-FR');
                        counter.textContent = displayValue;
                        
                        requestAnimationFrame(updateCounter);
                    }
                };

                updateCounter();
            });
        }
    };

    window.addEventListener('scroll', animateCounters);
    animateCounters(); // Initial check
}

// Scroll effects
function initializeScrollEffects() {
    // Removed parallax effect to prevent z-index issues

    // Reveal animations
    const revealElements = document.querySelectorAll('.section-header, .comparison-item, .savings-card');
    
    const reveal = () => {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('revealed');
            }
        });
    };

    // Add CSS for reveal animation
    const style = document.createElement('style');
    style.textContent = `
        .section-header, .comparison-item, .savings-card {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }
        .section-header.revealed, .comparison-item.revealed, .savings-card.revealed {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    window.addEventListener('scroll', reveal);
    reveal(); // Initial check
}

// Interactive elements
function initializeInteractions() {
    const downloadBtn = document.getElementById('downloadBtn');
    const learnMoreBtn = document.getElementById('learnMoreBtn');

    // Download button interaction
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Add loading state
            const originalText = downloadBtn.innerHTML;
            downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirection...';
            downloadBtn.style.pointerEvents = 'none';
            
            // Simulate download process
            setTimeout(() => {
                // Show modal or redirect to app stores
                showDownloadModal();
                
                // Reset button
                downloadBtn.innerHTML = originalText;
                downloadBtn.style.pointerEvents = 'auto';
            }, 1500);
        });
    }

    // Learn more button - smooth scroll to features
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const featuresSection = document.getElementById('features');
            if (featuresSection) {
                const offsetTop = featuresSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Feature cards hover effect
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Phone mockup interaction
    const phoneMockup = document.querySelector('.phone-mockup');
    if (phoneMockup) {
        phoneMockup.addEventListener('mouseenter', () => {
            phoneMockup.style.transform = 'scale(1.05) rotateY(5deg)';
        });
        
        phoneMockup.addEventListener('mouseleave', () => {
            phoneMockup.style.transform = 'scale(1) rotateY(0deg)';
        });
    }

    // Add floating animation to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        const delay = index * 0.2;
        card.style.animationDelay = `${delay}s`;
        
        setInterval(() => {
            card.style.transform = `translateY(${Math.sin(Date.now() * 0.001 + index) * 3}px)`;
        }, 16);
    });
}

// Download modal
function showDownloadModal() {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'download-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Télécharger PriceShare</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p>Choisissez votre plateforme :</p>
                    <div class="download-options">
                        <a href="#" class="download-option">
                            <i class="fab fa-apple"></i>
                            <div>
                                <span>iOS</span>
                                <small>iPhone & iPad</small>
                            </div>
                        </a>
                        <a href="#" class="download-option">
                            <i class="fab fa-google-play"></i>
                            <div>
                                <span>Android</span>
                                <small>Google Play</small>
                            </div>
                        </a>
                    </div>
                    <div class="qr-section">
                        <p>Ou scannez ce QR code :</p>
                        <div class="qr-placeholder">
                            <i class="fas fa-qrcode"></i>
                            <span>QR Code</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Add modal styles
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        .download-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: modalFadeIn 0.3s ease;
        }
        
        .modal-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(5px);
        }
        
        .modal-content {
            background: white;
            border-radius: 20px;
            padding: 0;
            max-width: 400px;
            width: 90%;
            position: relative;
            animation: modalSlideIn 0.3s ease;
        }
        
        .modal-header {
            padding: 1.5rem;
            border-bottom: 1px solid var(--border-color);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .modal-header h3 {
            margin: 0;
            font-size: 1.25rem;
            font-weight: 700;
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--text-secondary);
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        
        .modal-close:hover {
            background: var(--bg-secondary);
            color: var(--text-primary);
        }
        
        .modal-body {
            padding: 1.5rem;
        }
        
        .download-options {
            display: flex;
            gap: 1rem;
            margin: 1.5rem 0;
        }
        
        .download-option {
            flex: 1;
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 1rem;
            background: var(--bg-secondary);
            border-radius: 12px;
            text-decoration: none;
            color: var(--text-primary);
            transition: all 0.3s ease;
        }
        
        .download-option:hover {
            background: var(--primary-color);
            color: white;
            transform: translateY(-2px);
        }
        
        .download-option i {
            font-size: 2rem;
        }
        
        .download-option span {
            font-weight: 600;
            display: block;
        }
        
        .download-option small {
            color: inherit;
            opacity: 0.7;
        }
        
        .qr-section {
            text-align: center;
            margin-top: 2rem;
            padding-top: 1.5rem;
            border-top: 1px solid var(--border-color);
        }
        
        .qr-placeholder {
            width: 120px;
            height: 120px;
            border: 2px dashed var(--border-color);
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            margin: 1rem auto 0;
            color: var(--text-light);
        }
        
        .qr-placeholder i {
            font-size: 2rem;
            margin-bottom: 0.5rem;
        }
        
        @keyframes modalFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes modalSlideIn {
            from { 
                opacity: 0;
                transform: translateY(-50px) scale(0.9);
            }
            to { 
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
    `;
    
    document.head.appendChild(modalStyles);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Close modal functionality
    const closeModal = () => {
        modal.style.animation = 'modalFadeIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(modal);
            document.head.removeChild(modalStyles);
            document.body.style.overflow = 'auto';
        }, 300);
    };

    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    
    // Close on escape
    document.addEventListener('keydown', function escapeClose(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escapeClose);
        }
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Enhanced mobile navigation for responsive design
function setupMobileNavigation() {
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .nav-menu {
                position: fixed;
                top: 100%;
                left: 0;
                right: 0;
                background: white;
                flex-direction: column;
                padding: 2rem;
                box-shadow: var(--shadow-lg);
                transform: translateY(-100%);
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            
            .nav-menu.active {
                transform: translateY(0);
                opacity: 1;
                visibility: visible;
            }
            
            .hamburger.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .hamburger.active span:nth-child(2) {
                opacity: 0;
            }
            
            .hamburger.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize mobile navigation
setupMobileNavigation();

// Performance optimization
const debouncedScroll = debounce(() => {
    // Scroll-based animations and effects are already handled
}, 16);

window.addEventListener('scroll', debouncedScroll);

// Lazy loading for images (if any are added later)
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if needed
setupLazyLoading();

// Back to Top functionality
function initializeBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    const progressRing = document.querySelector('.progress-ring-progress');
    const circumference = 2 * Math.PI * 26; // rayon de 26px
    
    if (!backToTopBtn || !progressRing) return;
    
    // Configuration initiale du cercle de progression
    progressRing.style.strokeDasharray = `0 ${circumference}`;
    
    // Fonction pour calculer et mettre à jour la progression du scroll
    const updateScrollProgress = () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        const progressOffset = circumference - (scrollPercent / 100) * circumference;
        
        // Mettre à jour le cercle de progression
        progressRing.style.strokeDasharray = `${circumference - progressOffset} ${circumference}`;
        
        // Afficher/masquer le bouton
        if (scrollTop > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    };
    
    // Animation de retour vers le haut
    const scrollToTop = () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 0) {
            // Animation personnalisée pour un mouvement fluide
            const scrollStep = Math.PI / (500 / 15); // 500ms duration, 15ms interval
            const cosParameter = scrollTop / 2;
            let scrollCount = 0;
            let scrollMargin = 0;
            
            const scrollAnimation = () => {
                if (window.pageYOffset !== 0) {
                    scrollMargin = cosParameter - cosParameter * Math.cos(scrollCount);
                    window.scrollTo(0, (scrollTop - scrollMargin));
                    scrollCount += scrollStep;
                    requestAnimationFrame(scrollAnimation);
                } else {
                    // Animation de "rebond" au retour en haut
                    backToTopBtn.style.transform = 'translateY(-5px) scale(1.1)';
                    setTimeout(() => {
                        backToTopBtn.style.transform = 'translateY(0) scale(1)';
                    }, 200);
                }
            };
            
            requestAnimationFrame(scrollAnimation);
        }
    };
    
    // Event listeners
    window.addEventListener('scroll', updateScrollProgress);
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        scrollToTop();
        
        // Animation du bouton au clic
        backToTopBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            backToTopBtn.style.transform = 'scale(1)';
        }, 150);
    });
    
    // Animation d'entrée du bouton
    backToTopBtn.addEventListener('mouseenter', () => {
        progressRing.style.filter = 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.5))';
    });
    
    backToTopBtn.addEventListener('mouseleave', () => {
        progressRing.style.filter = 'drop-shadow(0 0 3px rgba(255, 255, 255, 0.3))';
    });
    
    // Initialisation
    updateScrollProgress();
}