/**
 * HTML Starter Pack - Main JavaScript
 * 
 * Features:
 * - Theme switching system
 * - GSAP scroll animations
 * - Swiper.js carousel
 * - Smooth scrolling navigation
 * - Responsive navbar
 * - Form handling
 */

$(document).ready(function() {
    
    // =============================================================================
    // Theme System
    // =============================================================================
    
    class ThemeManager {
        constructor() {
            this.currentTheme = localStorage.getItem('theme') || 'default';
            this.init();
        }
        
        init() {
            this.setTheme(this.currentTheme);
            this.bindEvents();
        }
        
        bindEvents() {
            // Theme option clicks
            $('.theme-option').on('click', (e) => {
                const theme = $(e.currentTarget).data('theme');
                this.setTheme(theme);
            });
            
            // Keyboard navigation for theme switcher
            $('.theme-option').on('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const theme = $(e.currentTarget).data('theme');
                    this.setTheme(theme);
                }
            });
        }
        
        setTheme(themeName) {
            // Add transition class to prevent flickering
            $('body').addClass('theme-transitioning');
            
            // Update data attribute
            $('body').attr('data-theme', themeName);
            
            // Store in localStorage
            localStorage.setItem('theme', themeName);
            this.currentTheme = themeName;
            
            // Update active state
            $('.theme-option').removeClass('active');
            $(`.theme-option[data-theme="${themeName}"]`).addClass('active');
            
            // Remove transition class after a brief delay
            setTimeout(() => {
                $('body').removeClass('theme-transitioning');
            }, 100);
            
            console.log(`Theme changed to: ${themeName}`);
        }
        
        getTheme() {
            return this.currentTheme;
        }
    }
    
    // Initialize theme manager
    const themeManager = new ThemeManager();
    
    // =============================================================================
    // Navigation & Scrolling
    // =============================================================================
    
    class NavigationManager {
        constructor() {
            this.navbar = $('.custom-navbar');
            this.navLinks = $('.nav-link');
            this.init();
        }
        
        init() {
            this.bindEvents();
            this.updateActiveNav();
            this.handleScroll();
        }
        
        bindEvents() {
            // Smooth scroll for navigation links
            this.navLinks.on('click', (e) => {
                e.preventDefault();
                const target = $(e.currentTarget).attr('href');
                
                if (target.startsWith('#')) {
                    this.scrollToSection(target);
                }
            });
            
            // Update active nav on scroll
            $(window).on('scroll', () => {
                this.updateActiveNav();
                this.handleScroll();
            });
            
            // Mobile menu close on link click
            this.navLinks.on('click', () => {
                $('.navbar-collapse').collapse('hide');
            });
        }
        
        scrollToSection(target) {
            const $target = $(target);
            if ($target.length) {
                const offsetTop = $target.offset().top - this.navbar.outerHeight() - 20;
                
                $('html, body').animate({
                    scrollTop: offsetTop
                }, 800, 'easeInOutQuart');
            }
        }
        
        updateActiveNav() {
            const scrollPos = $(window).scrollTop() + this.navbar.outerHeight() + 50;
            
            this.navLinks.each((index, link) => {
                const $link = $(link);
                const target = $link.attr('href');
                
                if (target.startsWith('#')) {
                    const $section = $(target);
                    if ($section.length) {
                        const sectionTop = $section.offset().top;
                        const sectionBottom = sectionTop + $section.outerHeight();
                        
                        if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                            this.navLinks.removeClass('active');
                            $link.addClass('active');
                        }
                    }
                }
            });
        }
        
        handleScroll() {
            const scrollTop = $(window).scrollTop();
            
            // Navbar background opacity based on scroll
            if (scrollTop > 50) {
                this.navbar.addClass('scrolled');
            } else {
                this.navbar.removeClass('scrolled');
            }
        }
    }
    
    // Initialize navigation
    const navigationManager = new NavigationManager();
    
    // =============================================================================
    // GSAP Animations
    // =============================================================================
    
    class AnimationManager {
        constructor() {
            this.init();
        }
        
        init() {
            // Register GSAP plugins
            gsap.registerPlugin(ScrollTrigger);
            
            this.setupScrollAnimations();
            this.setupHeroAnimations();
            this.setupStaggerAnimations();
        }
        
        setupHeroAnimations() {
            // Hero section animations
            const heroTimeline = gsap.timeline();
            
            heroTimeline
                .from('.hero-title', {
                    duration: 1,
                    y: 50,
                    opacity: 0,
                    ease: 'power3.out'
                })
                .from('.hero-description', {
                    duration: 0.8,
                    y: 30,
                    opacity: 0,
                    ease: 'power3.out'
                }, '-=0.5')
                .from('.hero-buttons .btn', {
                    duration: 0.6,
                    y: 20,
                    opacity: 0,
                    stagger: 0.2,
                    ease: 'power3.out'
                }, '-=0.3')
                .from('.hero-image', {
                    duration: 1,
                    scale: 0.8,
                    opacity: 0,
                    ease: 'power3.out'
                }, '-=0.8');
        }
        
        setupScrollAnimations() {
            // Fade in animations
            gsap.utils.toArray('.fade-in').forEach(element => {
                gsap.from(element, {
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });
            
            // Slide up animations
            gsap.utils.toArray('.slide-up').forEach(element => {
                gsap.from(element, {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });
            
            // Scale in animations
            gsap.utils.toArray('.scale-in').forEach(element => {
                gsap.from(element, {
                    scale: 0.8,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });
        }
        
        setupStaggerAnimations() {
            // Feature cards stagger animation
            gsap.from('.feature-card', {
                y: 30,
                opacity: 0,
                duration: 0.6,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.about-section',
                    start: 'top 70%',
                    toggleActions: 'play none none reverse'
                }
            });
            
            // Tech cards stagger animation
            gsap.from('.tech-card', {
                y: 30,
                opacity: 0,
                duration: 0.6,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.features-section',
                    start: 'top 70%',
                    toggleActions: 'play none none reverse'
                }
            });
            
            // Footer links stagger animation
            gsap.from('.footer-links li', {
                y: 20,
                opacity: 0,
                duration: 0.4,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.footer',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });
        }
    }
    
    // Initialize animations
    const animationManager = new AnimationManager();
    
    // =============================================================================
    // Swiper Carousel
    // =============================================================================
    
    class CarouselManager {
        constructor() {
            this.init();
        }
        
        init() {
            // Gallery Swiper
            this.gallerySwiper = new Swiper('.gallery-swiper', {
                slidesPerView: 1,
                spaceBetween: 20,
                loop: true,
                autoplay: {
                    delay: 4000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                breakpoints: {
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 30,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 40,
                    }
                },
                effect: 'slide',
                speed: 600,
                on: {
                    slideChange: function() {
                        console.log('Slide changed to:', this.activeIndex);
                    }
                }
            });
        }
        
        destroy() {
            if (this.gallerySwiper) {
                this.gallerySwiper.destroy();
            }
        }
    }
    
    // Initialize carousel
    const carouselManager = new CarouselManager();
    
    // =============================================================================
    // Form Handling
    // =============================================================================
    
    class FormManager {
        constructor() {
            this.init();
        }
        
        init() {
            this.bindEvents();
        }
        
        bindEvents() {
            // Contact form submission
            $('.contact-form').on('submit', (e) => {
                e.preventDefault();
                this.handleContactForm(e.currentTarget);
            });
            
            // Real-time form validation
            $('.form-control').on('blur', (e) => {
                this.validateField(e.currentTarget);
            });
        }
        
        handleContactForm(form) {
            const $form = $(form);
            const formData = {
                name: $form.find('#name').val(),
                email: $form.find('#email').val(),
                subject: $form.find('#subject').val(),
                message: $form.find('#message').val()
            };
            
            // Basic validation
            if (!this.validateForm(formData)) {
                return;
            }
            
            // Show loading state
            const $submitBtn = $form.find('button[type="submit"]');
            const originalText = $submitBtn.text();
            $submitBtn.text('Sending...').prop('disabled', true);
            
            // Simulate form submission (replace with actual implementation)
            setTimeout(() => {
                $submitBtn.text(originalText).prop('disabled', false);
                this.showSuccess('Message sent successfully!');
                $form[0].reset();
            }, 2000);
        }
        
        validateForm(data) {
            let isValid = true;
            
            // Name validation
            if (!data.name.trim()) {
                this.showFieldError('#name', 'Name is required');
                isValid = false;
            }
            
            // Email validation
            if (!data.email.trim() || !this.isValidEmail(data.email)) {
                this.showFieldError('#email', 'Valid email is required');
                isValid = false;
            }
            
            // Subject validation
            if (!data.subject.trim()) {
                this.showFieldError('#subject', 'Subject is required');
                isValid = false;
            }
            
            // Message validation
            if (!data.message.trim()) {
                this.showFieldError('#message', 'Message is required');
                isValid = false;
            }
            
            return isValid;
        }
        
        validateField(field) {
            const $field = $(field);
            const value = $field.val().trim();
            const fieldType = $field.attr('type') || 'text';
            
            // Remove existing error
            this.clearFieldError($field);
            
            // Validate based on field type
            if (!value) {
                this.showFieldError($field, 'This field is required');
                return false;
            }
            
            if (fieldType === 'email' && !this.isValidEmail(value)) {
                this.showFieldError($field, 'Please enter a valid email');
                return false;
            }
            
            return true;
        }
        
        isValidEmail(email) {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return regex.test(email);
        }
        
        showFieldError(field, message) {
            const $field = $(field);
            $field.addClass('is-invalid');
            
            // Remove existing error message
            $field.next('.invalid-feedback').remove();
            
            // Add error message
            $field.after(`<div class="invalid-feedback">${message}</div>`);
        }
        
        clearFieldError($field) {
            $field.removeClass('is-invalid');
            $field.next('.invalid-feedback').remove();
        }
        
        showSuccess(message) {
            // Create and show success message
            const $alert = $(`
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    ${message}
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            `);
            
            $('.contact-form').prepend($alert);
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                $alert.alert('close');
            }, 5000);
        }
    }
    
    // Initialize form manager
    const formManager = new FormManager();
    
    // =============================================================================
    // Utility Functions
    // =============================================================================
    
    // Debounce function for performance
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
    
    // Throttle function for scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // =============================================================================
    // Performance & Accessibility
    // =============================================================================
    
    // Reduce motion for users who prefer it
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
        // Disable animations for users who prefer reduced motion
        gsap.set('*', { duration: 0 });
        $('.swiper').each(function() {
            this.swiper?.disable();
        });
    }
    
    // Keyboard navigation improvements
    $(document).on('keydown', (e) => {
        // Escape key closes mobile menu
        if (e.key === 'Escape') {
            $('.navbar-collapse.show').collapse('hide');
        }
    });
    
    // =============================================================================
    // Development Helpers
    // =============================================================================
    
    // Log initialization complete
    console.log('HTML Starter Pack initialized successfully!');
    console.log('Theme:', themeManager.getTheme());
    console.log('Viewport:', $(window).width() + 'x' + $(window).height());
    
    // Expose managers globally for debugging
    window.starterPack = {
        theme: themeManager,
        navigation: navigationManager,
        animations: animationManager,
        carousel: carouselManager,
        forms: formManager
    };
    
    // =============================================================================
    // Responsive Design Helpers
    // =============================================================================
    
    // Viewport size detection
    function getViewportSize() {
        const width = $(window).width();
        
        if (width >= 1200) return 'desktop';
        if (width >= 992) return 'laptop';
        if (width >= 768) return 'tablet';
        if (width >= 576) return 'mobile-lg';
        return 'mobile';
    }
    
    // Update viewport class on body
    function updateViewportClass() {
        const viewportSize = getViewportSize();
        $('body').attr('data-viewport', viewportSize);
    }
    
    // Initial viewport update
    updateViewportClass();
    
    // Update on resize (debounced)
    $(window).on('resize', debounce(updateViewportClass, 250));
    
    // =============================================================================
    // Loading State Management
    // =============================================================================
    
    // Hide loading screen when everything is ready
    $(window).on('load', () => {
        $('.loading-screen').fadeOut(300);
    });
    
});

// =============================================================================
// Service Worker Registration (for PWA features)
// =============================================================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}