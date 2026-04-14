/**
 * New Hope Business Website - Core Logic
 * Handles: Background Carousel, Logo Profile Modal, Mobile Menu, Scroll Animations, and Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Background Image Carousel ---
    const heroSection = document.querySelector('.hero');
    const images = ['photo_store/home.jpeg', 'photo_store/home_1.jpeg', 'photo_store/home_2.jpeg', 'photo_store/home_3.jpeg', 'photo_store/home_4.jpeg', 'photo_store/home_5.jpeg', 'photo_store/home_6.jpeg'];
    let currentImageIndex = 0;
    let isTransitioning = false;
    let autoPlayInterval;

    function updateIndicators() {
        document.querySelectorAll('.indicator-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentImageIndex);
        });
    }

    function updateHeroBackground() {
        if (isTransitioning || !heroSection) return;
        
        isTransitioning = true;
        const imageUrl = images[currentImageIndex];
        
        // Prepare the new background image on the pseudo-element (::after)
        const pseudoStyle = heroSection.style;
        
        // Add sliding class to trigger animation
        heroSection.classList.add('sliding');
        
        // After the sliding animation completes, update the main background
        setTimeout(() => {
            heroSection.style.backgroundImage = `linear-gradient(135deg, rgba(15, 15, 15, 0.40), rgba(15, 15, 15, 0.40)), linear-gradient(to bottom, rgba(212, 175, 55, 0.1), rgba(15, 15, 15, 0.25)), url('${imageUrl}')`;
            
            // Remove the sliding class for next transition
            setTimeout(() => {
                heroSection.classList.remove('sliding');
                updateIndicators();
                isTransitioning = false;
            }, 50);
        }, 800);
    }

    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateHeroBackground();
        resetAutoPlay();
    }

    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateHeroBackground();
        resetAutoPlay();
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            currentImageIndex = (currentImageIndex + 1) % images.length;
            updateHeroBackground();
        }, 8000);
    }

    // Set initial background (only on pages with hero section)
    if (heroSection) {
        updateHeroBackground();
        startAutoPlay();
    }

    // Navigation Button Controls
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    
    if (prevBtn) prevBtn.addEventListener('click', prevImage);
    if (nextBtn) nextBtn.addEventListener('click', nextImage);

    // Indicator Dots Control
    document.querySelectorAll('.indicator-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
            currentImageIndex = parseInt(e.target.dataset.index);
            updateHeroBackground();
            resetAutoPlay();
        });
    });

    // --- Logo Profile Modal ---
    const logoBtn = document.getElementById('logo-btn');
    const logoModal = document.getElementById('logo-modal');
    const logoModalClose = document.getElementById('logo-modal-close');

    function openLogoModal() {
        if (logoModal) {
            logoModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeLogoModal() {
        if (logoModal) {
            logoModal.classList.remove('active');
            document.body.style.overflow = 'initial';
        }
    }

    if (logoBtn && logoModal) {
        logoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            openLogoModal();
        });
    }

    if (logoModalClose && logoModal) {
        logoModalClose.addEventListener('click', (e) => {
            e.preventDefault();
            closeLogoModal();
        });
    }

    if (logoModal) {
        // Close modal when clicking outside the content
        logoModal.addEventListener('click', (e) => {
            if (e.target === logoModal) {
                closeLogoModal();
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && logoModal.classList.contains('active')) {
                closeLogoModal();
            }
        });
    }
    
    // --- Mobile Menu Toggle ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    function closeMenu() {
        if (navLinks) {
            navLinks.classList.remove('nav-active');
        }
        if (mobileMenu) {
            mobileMenu.classList.remove('active');
        }
        document.body.style.overflow = 'initial';
    }

    function openMenu() {
        if (navLinks) {
            navLinks.classList.add('nav-active');
        }
        if (mobileMenu) {
            mobileMenu.classList.add('active');
        }
        document.body.style.overflow = 'hidden';
    }

    function toggleMenu() {
        if (navLinks && navLinks.classList.contains('nav-active')) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleMenu();
        });

        // Close mobile menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', (e) => {
                closeMenu();
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navLinks.classList.contains('nav-active') && 
                !navLinks.contains(e.target) && 
                !mobileMenu.contains(e.target)) {
                closeMenu();
            }
        });
    }

    // --- Fade-in Animations (Intersection Observer) ---
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });

    // --- Contact Form Validation ---
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameField = contactForm.querySelector('input[name="name"]');
            const emailField = contactForm.querySelector('input[name="email"]');
            const serviceField = contactForm.querySelector('select[name="service"]');
            const messageField = contactForm.querySelector('textarea[name="message"]');
            const privacyField = contactForm.querySelector('input[name="privacy"]');
            
            let isValid = true;
            const errors = [];

            // Name validation
            if (!nameField.value.trim()) {
                nameField.style.borderColor = '#e74c3c';
                isValid = false;
                errors.push('Name is required');
            } else {
                nameField.style.borderColor = 'var(--gold)';
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailField.value.trim()) {
                emailField.style.borderColor = '#e74c3c';
                isValid = false;
                errors.push('Email is required');
            } else if (!emailRegex.test(emailField.value)) {
                emailField.style.borderColor = '#e74c3c';
                isValid = false;
                errors.push('Please enter a valid email address');
            } else {
                emailField.style.borderColor = 'var(--gold)';
            }

            // Service validation
            if (!serviceField.value) {
                serviceField.style.borderColor = '#e74c3c';
                isValid = false;
                errors.push('Please select a service');
            } else {
                serviceField.style.borderColor = 'var(--gold)';
            }

            // Message validation
            if (!messageField.value.trim()) {
                messageField.style.borderColor = '#e74c3c';
                isValid = false;
                errors.push('Message is required');
            } else if (messageField.value.trim().length < 10) {
                messageField.style.borderColor = '#e74c3c';
                isValid = false;
                errors.push('Message must be at least 10 characters');
            } else {
                messageField.style.borderColor = 'var(--gold)';
            }

            // Privacy checkbox validation
            if (!privacyField.checked) {
                isValid = false;
                errors.push('You must agree to the privacy policy');
            }

            if (isValid) {
                // Simulate success with message submission
                const submitBtn = contactForm.querySelector('.btn');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = '✓ Message Sent Successfully!';
                submitBtn.style.background = '#27ae60';
                submitBtn.disabled = true;
                
                // Log form data (in production, this would be sent to a server)
                console.log('Form Data:', {
                    name: nameField.value,
                    email: emailField.value,
                    phone: contactForm.querySelector('input[name="phone"]')?.value || 'Not provided',
                    company: contactForm.querySelector('input[name="company"]')?.value || 'Not provided',
                    service: serviceField.value,
                    message: messageField.value,
                    timestamp: new Date().toISOString()
                });
                
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = 'var(--gold)';
                    submitBtn.disabled = false;
                }, 3000);
            } else if (errors.length > 0) {
                // Show error message
                alert('Please fix the following errors:\n\n' + errors.join('\n'));
            }
        });
    }
});