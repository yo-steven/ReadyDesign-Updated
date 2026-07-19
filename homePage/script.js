function toggleNavigationVersion() {
    const mobileItems = document.querySelectorAll('.readydesign-mobile-only');
    const desktopItems = document.querySelectorAll('.readydesign-desktop-only');

    if (window.innerWidth <= 768) {
        // Show mobile, hide desktop
        mobileItems.forEach(item => item.style.display = 'block');
        desktopItems.forEach(item => item.style.display = 'none');
    } else {
        // Show desktop, hide mobile
        mobileItems.forEach(item => item.style.display = 'none');
        desktopItems.forEach(item => item.style.display = 'block');
    }
}

// Run on page load
document.addEventListener('DOMContentLoaded', toggleNavigationVersion);

// Run on window resize
window.addEventListener('resize', toggleNavigationVersion);


document.addEventListener('DOMContentLoaded', function() {
    // Header scroll effect
    const header = document.querySelector('.readydesign-header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const mobileToggle = document.querySelector('.readydesign-mobile-toggle');
    const nav = document.querySelector('.readydesign-nav');

    mobileToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');

        // Toggle body scroll
        if (nav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Mobile dropdown toggle
    const navItems = document.querySelectorAll('.readydesign-nav-item');

    if (window.innerWidth <= 768) {
        navItems.forEach(item => {
            const link = item.querySelector('.readydesign-nav-link');

            link.addEventListener('click', function(e) {
                if (item.querySelector('.readydesign-dropdown')) {
                    e.preventDefault();

                    // Close other dropdowns
                    navItems.forEach(otherItem => {
                        if (otherItem !== item) {
                            otherItem.classList.remove('active');
                        }
                    });

                    item.classList.toggle('active');
                }
            });
        });
    }

    // Hero slider functionality
    const heroSlides = document.querySelectorAll('.readydesign-hero-slide');
    const heroDots = document.querySelectorAll('.readydesign-hero-dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Hide all slides
        heroSlides.forEach(slide => {
            slide.classList.remove('active');
        });

        // Deactivate all dots
        heroDots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Show the selected slide and activate its dot
        heroSlides[index].classList.add('active');
        heroDots[index].classList.add('active');

        // Update current slide index
        currentSlide = index;
    }

    function nextSlide() {
        // Calculate next slide index (loop back to 0 if at the end)
        const nextIndex = (currentSlide + 1) % heroSlides.length;
        showSlide(nextIndex);
    }

    // Initialize slider interval
    function startSlideInterval() {
        slideInterval = setInterval(nextSlide, 6000);
    }

    // Stop slider on dot click
    function stopSlideInterval() {
        clearInterval(slideInterval);
    }

    // Dot click handler
    heroDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            stopSlideInterval();
            showSlide(index);
            startSlideInterval();
        });
    });

    // Start automatic slider
    startSlideInterval();

    // Adjust mobile menu behavior on resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navItems.forEach(item => {
                item.classList.remove('active');
            });

            // Reset mobile menu
            nav.classList.remove('active');
            mobileToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (
            nav.classList.contains('active') && 
            !nav.contains(e.target) && 
            !mobileToggle.contains(e.target)
        ) {
            nav.classList.remove('active');
            mobileToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});


document.addEventListener('DOMContentLoaded', function() {

    // Animation when scrolled into view
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 1 &&
            rect.bottom >= 0
        );
    }

    // Text fade-in effect
    const partnersContent = document.querySelector('.readydesign-partners-content');
    const partnersTitle = document.querySelector('.readydesign-partners-title');
    const partnersDescription = document.querySelectorAll('.readydesign-partners-description p');
    const partnersTagline = document.querySelector('.readydesign-partners-tagline');

    function animateContent() {
        if (isInViewport(partnersContent) && !partnersContent.classList.contains('animated')) {
            // Set initial states
            partnersTitle.style.opacity = '0';
            partnersTitle.style.transform = 'translateY(20px)';
            partnersTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

            partnersDescription.forEach((p, index) => {
                p.style.opacity = '0';
                p.style.transform = 'translateY(20px)';
                p.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            });

            partnersTagline.style.opacity = '0';
            partnersTagline.style.transform = 'translateY(20px)';
            partnersTagline.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

            // Animate elements
            setTimeout(() => {
                partnersTitle.style.opacity = '1';
                partnersTitle.style.transform = 'translateY(0)';

                partnersDescription.forEach((p, index) => {
                    setTimeout(() => {
                        p.style.opacity = '1';
                        p.style.transform = 'translateY(0)';
                    }, 200 * (index + 1));
                });

                setTimeout(() => {
                    partnersTagline.style.opacity = '1';
                    partnersTagline.style.transform = 'translateY(0)';
                }, 200 * (partnersDescription.length + 1));
            }, 300);

            partnersContent.classList.add('animated');
            window.removeEventListener('scroll', animateContent);
        }
    }

    // Initial check and add scroll listener for content
    window.addEventListener('scroll', animateContent);
    animateContent(); // Check on page load
});






document.addEventListener('DOMContentLoaded', function() {
    // Partner data with website links
    const partnerData = [
        // First slide
        [
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'YEG', website: 'https://gwg-art-culture-centre.replit.app/businesses/yeg/', duration: 'Partner since founding' },
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'GWG Art & Culture Centre', website: 'https://gwg-art-culture-centre.replit.app/', duration: 'Partner since founding' },
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'DUB Architects', website: 'https://dubarchitects.ca/', duration: 'Partner since founding' },
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'GAIRMC', website: 'https://global-ai-robotics.com/', duration: 'Partner since founding' },
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'UNCEDED', website: 'https://www.unceded.org/', duration: 'Partner since founding' },
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'CO-OP Cafe Japan', website: 'https://gwg-art-culture-centre.replit.app/businesses/coop/', duration: 'Partner since founding' }
        ],
        // Second slide
        [
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'TBA', website: null, duration: 'Partner since founding' },
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'TBA', website: null, duration: 'Partner since founding' },
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'TBA', website: null, duration: 'Partner since founding' },
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'TBA', website: null, duration: 'Partner since founding' },
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'TBA', website: null, duration: 'Partner since founding' },
            { logo: 'https://placehold.co/600x400/EEE/31343C', name: 'TBA', website: null, duration: 'Partner since founding' }
        ]
    ];

    // DOM elements
    const carouselTrack = document.querySelector('.readydesign-carousel-track');
    const indicatorsContainer = document.querySelector('.readydesign-carousel-indicators');
    const prevButton = document.querySelector('.readydesign-carousel-prev');
    const nextButton = document.querySelector('.readydesign-carousel-next');

    // Variables
    let currentSlide = 0;
    const totalSlides = partnerData.length;

    // Generate carousel slides
    function generateCarouselSlides() {
        // Clear existing content
        carouselTrack.innerHTML = '';
        indicatorsContainer.innerHTML = '';

        // Create slides
        partnerData.forEach((slidePartners, slideIndex) => {
            // Create slide
            const slide = document.createElement('div');
            slide.className = 'readydesign-carousel-slide';

            // Create partner items
            slidePartners.forEach(partner => {
                const partnerItem = document.createElement('div');
                partnerItem.className = 'readydesign-partner-item';
                
                // If website exists, make the whole item clickable
                if (partner.website) {
                    partnerItem.style.cursor = 'pointer';
                    partnerItem.addEventListener('click', () => {
                        window.open(partner.website, '_blank');
                    });
                }

                // Create partner logo
                const logoImg = document.createElement('img');
                logoImg.src = partner.logo;
                logoImg.alt = partner.name;
                logoImg.className = 'readydesign-partner-logo';

                // Create partner details
                const details = document.createElement('div');
                details.className = 'readydesign-partner-details';

                const name = document.createElement('div');
                name.className = 'readydesign-partner-name';
                name.textContent = partner.name;

                const duration = document.createElement('div');
                duration.className = 'readydesign-partner-duration';
                duration.textContent = partner.duration;

                // Append elements
                details.appendChild(name);
                details.appendChild(duration);

                partnerItem.appendChild(logoImg);
                partnerItem.appendChild(details);

                slide.appendChild(partnerItem);
            });

            // Append slide to track
            carouselTrack.appendChild(slide);

            // Create indicator
            const indicator = document.createElement('div');
            indicator.className = 'readydesign-carousel-indicator';
            if (slideIndex === 0) {
                indicator.classList.add('active');
            }
            indicator.dataset.slide = slideIndex;

            // Add click event to indicator
            indicator.addEventListener('click', () => {
                goToSlide(slideIndex);
            });

            // Append indicator
            indicatorsContainer.appendChild(indicator);
        });

        // Set initial position
        updateCarousel();
    }

    // Update carousel position
    function updateCarousel() {
        // Update slide position
        carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

        // Update indicators
        document.querySelectorAll('.readydesign-carousel-indicator').forEach((indicator, index) => {
            if (index === currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    // Go to specific slide
    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        updateCarousel();
    }

    // Next slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }

    // Previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }

    // Add event listeners
    prevButton.addEventListener('click', prevSlide);
    nextButton.addEventListener('click', nextSlide);

    // Auto advance carousel
    let carouselInterval = setInterval(nextSlide, 5000);

    // Pause auto-advance on hover
    const carousel = document.querySelector('.readydesign-partners-carousel');

    carousel.addEventListener('mouseenter', () => {
        clearInterval(carouselInterval);
    });

    carousel.addEventListener('mouseleave', () => {
        carouselInterval = setInterval(nextSlide, 5000);
    });

    // Mobile swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;

        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe left
            nextSlide();
        } else if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe right
            prevSlide();
        }
    }

    // Initialize carousel
    generateCarouselSlides();

    // Animate content when scrolled into view
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 1 &&
            rect.bottom >= 0
        );
    }

    // Animation for title accent
    const titleAccent = document.querySelector('.readydesign-partners-title-accent');
    const titleElement = document.querySelector('.readydesign-partners-title');

    function animateTitleAccent() {
        if (isInViewport(titleElement) && !titleElement.classList.contains('animated')) {
            setTimeout(() => {
                titleAccent.style.transition = 'all 0.8s ease';
                titleAccent.style.opacity = '1';
            }, 300);

            titleElement.classList.add('animated');
            window.removeEventListener('scroll', animateTitleAccent);
        }
    }

    // Animation for paragraphs
    const paragraphs = document.querySelectorAll('.readydesign-partners-paragraph');

    function animateParagraphs() {
        if (isInViewport(paragraphs[0]) && !paragraphs[0].classList.contains('animated')) {
            paragraphs.forEach((paragraph, index) => {
                paragraph.style.opacity = '0';
                paragraph.style.transform = 'translateY(20px)';
                paragraph.style.transition = 'opacity 0.6s ease, transform 0.6s ease, color 0.4s ease';

                setTimeout(() => {
                    paragraph.style.opacity = '1';
                    paragraph.style.transform = 'translateY(0)';
                }, 300 * (index + 1));

                paragraph.classList.add('animated');
            });

            window.removeEventListener('scroll', animateParagraphs);
        }
    }

    // Animation for tagline
    const tagline = document.querySelector('.readydesign-partners-tagline');

    function animateTagline() {
        if (isInViewport(tagline) && !tagline.classList.contains('animated')) {
            tagline.style.opacity = '0';
            tagline.style.transform = 'translateX(-20px)';
            tagline.style.transition = 'all 0.6s ease';

            setTimeout(() => {
                tagline.style.opacity = '1';
                tagline.style.transform = 'translateX(0)';
            }, 800);

            tagline.classList.add('animated');
            window.removeEventListener('scroll', animateTagline);
        }
    }

    // Add scroll listeners
    window.addEventListener('scroll', animateTitleAccent);
    window.addEventListener('scroll', animateParagraphs);
    window.addEventListener('scroll', animateTagline);

    // Check on page load
    animateTitleAccent();
    animateParagraphs();
    animateTagline();

    // More partners button animation
    const moreButton = document.querySelector('.readydesign-more-button');

    moreButton.addEventListener('click', () => {
        // This would typically navigate to a partners page
        // For now, we'll just show an alert
        alert('Navigating to full partners page');
    });
});


// Design Principles Section JavaScript

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the principle cards
    initPrincipleCards();

    // Show the feature cards with animation when they enter viewport
    initScrollAnimation();

    // Add interactive compass movement on mouse move
    initCompassInteraction();
});

// Initialize Principle Cards
function initPrincipleCards() {
    const cards = document.querySelectorAll('.rdesignp-principle-card');

    cards.forEach(card => {
        // Track if a card was closed manually
        let wasManuallyClosed = false;
        
        // Flip card on click of explore button
        const exploreBtn = card.querySelector('.rdesignp-principle-explore');
        if (exploreBtn) {
            exploreBtn.addEventListener('click', function() {
                wasManuallyClosed = false;
                card.classList.add('flipped');
            });
        }

        // Flip card back on close button click
        const closeBtn = card.querySelector('.rdesignp-principle-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                wasManuallyClosed = true;
                card.classList.remove('flipped');
                
                // Force a small delay before allowing hover effects again
                setTimeout(() => {
                    wasManuallyClosed = false;
                }, 500);
                
                console.log('Close button clicked, removing flipped class');
            });
        }

        // Add hover effects - only when not manually closed
        card.addEventListener('mouseenter', function() {
            if (wasManuallyClosed) return;
            
            const iconRing = this.querySelector('.rdesignp-principle-icon-ring');
            if (iconRing) {
                iconRing.style.boxShadow = '0 0 15px rgba(41, 121, 255, 0.4)';
            }
            
            // Only add hover-flip effect if specifically needed
            // Uncomment this if you want cards to flip on hover
            // if (!card.classList.contains('flipped')) {
            //     card.classList.add('flipped');
            // }
        });

        card.addEventListener('mouseleave', function() {
            const iconRing = this.querySelector('.rdesignp-principle-icon-ring');
            if (iconRing) {
                iconRing.style.boxShadow = 'none';
            }
            
            // Remove flipped class on mouse leave if needed
            // Uncomment this if you want cards to un-flip on mouse leave
            // if (!wasManuallyClosed && card.classList.contains('flipped')) {
            //     card.classList.remove('flipped');
            // }
        });
    });

    // Add staggered entrance animation
    animateCardsEntrance(cards);
}

// Animate cards entrance with staggered delay
function animateCardsEntrance(cards) {
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';

            setTimeout(() => {
                card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        }, index * 150);
    });
}

// Initialize scroll animations
function initScrollAnimation() {
    // Detect when elements enter viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });

    // Elements to animate on scroll
    const elementsToAnimate = document.querySelectorAll('.rdesignp-principles-compass, .rdesignp-principles-cta');
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(element);
    });

    // Add 'animated' class when in viewport
    document.addEventListener('scroll', () => {
        elementsToAnimate.forEach(element => {
            if (element.classList.contains('animated')) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    });
}

// Interactive compass that follows mouse movement
function initCompassInteraction() {
    const compass = document.querySelector('.rdesignp-compass-needle');
    const compassSection = document.querySelector('.rdesignp-principles-section');

    // Only initialize the compass interaction if both elements exist
    if (compass && compassSection) {
        compassSection.addEventListener('mousemove', function(e) {
            // Get mouse position relative to compass section
            const rect = compassSection.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate the center of the compass section
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate the angle between mouse position and center
            const angleRad = Math.atan2(y - centerY, x - centerX);
            const angleDeg = (angleRad * 180 / Math.PI) + 90; // Adjust to make it point north by default

            // Apply rotation with smooth transition
            compass.style.transition = 'transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)';
            compass.style.transform = `rotate(${angleDeg}deg)`;
        });
    } else {
        console.log('Compass elements not found, skipping compass interaction');
    }
}

// Add this JavaScript to your page to make the principle cards interactive



document.addEventListener('DOMContentLoaded', function() {
    // Get form elements
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const formInputs = document.querySelectorAll('.readydesign-form-input');

    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const company = document.getElementById('company').value;

        // Prepare data for submission
        const formData = {
            fullName,
            email,
            company
        };

        // Show loading state
        const submitButton = contactForm.querySelector('.readydesign-form-button');
        const originalButtonText = submitButton.innerHTML;
        submitButton.innerHTML = '<span>Processing...</span><i class="fas fa-spinner fa-spin"></i>';
        submitButton.disabled = true;

        // Send data to server
        fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            // Hide loading state
            submitButton.innerHTML = originalButtonText;
            submitButton.disabled = false;

            if (data.success) {
                // Show success message
                formSuccess.textContent = "Thank you for subscribing! You'll receive our next newsletter with the latest updates.";
                formSuccess.classList.add('show');

                // Reset form
                contactForm.reset();

                // Reset form labels
                formInputs.forEach(input => {
                    if (input.nextElementSibling && input.nextElementSibling.classList.contains('readydesign-form-label')) {
                        input.nextElementSibling.classList.remove('active');
                    }
                });

                // Hide success message after 5 seconds
                setTimeout(function() {
                    formSuccess.classList.remove('show');
                }, 5000);
            } else {
                // Show error message
                formSuccess.textContent = data.message || "Something went wrong. Please try again.";
                formSuccess.style.borderColor = "#e74c3c";
                formSuccess.classList.add('show');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            submitButton.innerHTML = originalButtonText;
            submitButton.disabled = false;
            
            // Show error message
            formSuccess.textContent = "An error occurred. Please try again later.";
            formSuccess.style.borderColor = "#e74c3c";
            formSuccess.classList.add('show');
        });
    });

    // Input focus effects
    formInputs.forEach(input => {
        // Check initial state
        if (input.value !== '') {
            input.nextElementSibling.classList.add('active');
        }

        // Focus event
        input.addEventListener('focus', function() {
            this.nextElementSibling.classList.add('active');
        });

        // Blur event
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.nextElementSibling.classList.remove('active');
            }
        });
    });

    // Animation when scrolled into view
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 1 &&
            rect.bottom >= 0
        );
    }

    const contactSection = document.querySelector('.readydesign-contact-section');
    const contactElements = [
        document.querySelector('.readydesign-contact-header'),
        document.querySelector('.readydesign-contact-description'),
        document.querySelector('.readydesign-contact-form')
    ];

    function animateOnScroll() {
        if (isInViewport(contactSection)) {
            contactElements.forEach((element, index) => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, 300 * index);
            });

            window.removeEventListener('scroll', animateOnScroll);
        }
    }

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Check on initial load
});