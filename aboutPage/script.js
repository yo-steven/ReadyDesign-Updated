// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const mobileToggle = document.querySelector('.about-page-navbar-mobile-toggle');
    const navLinks = document.querySelector('.about-page-navbar-links');

    mobileToggle.addEventListener('click', function() {
        navLinks.classList.toggle('mobile-active');
        this.classList.toggle('active');

        if (this.classList.contains('active')) {
            this.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            this.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    // Mobile Dropdown Toggle
    const dropdowns = document.querySelectorAll('.about-page-navbar-dropdown');

    dropdowns.forEach(dropdown => {
        const dropdownLink = dropdown.querySelector('.about-page-navbar-link');

        dropdownLink.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInside = navLinks.contains(event.target) || 
                            mobileToggle.contains(event.target);

        if (!isClickInside && navLinks.classList.contains('mobile-active')) {
            navLinks.classList.remove('mobile-active');
            mobileToggle.classList.remove('active');
            mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    // Adjust dropdown behavior on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
});

// Sticky Navigation on Scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.about-page-navbar-container');

    if (window.scrollY > 100) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
});

// Hero Section Parallax Effect
window.addEventListener('scroll', function() {
    const heroSection = document.querySelector('.about-page-hero-section');
    const scrollPosition = window.scrollY;

    if (heroSection) {
        // Create parallax effect on background
        heroSection.style.backgroundPositionY = scrollPosition * 0.1 + 'px';
    }
});

// Animation on scroll for Company Introduction elements
document.addEventListener('DOMContentLoaded', function() {
    const statItems = document.querySelectorAll('.about-page-company-introduction-stat-item');

    // Intersection Observer for stat items
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation class or directly animate with JS
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';

                // Animate the number counting
                const numberElement = entry.target.querySelector('.about-page-company-introduction-stat-number');
                if (numberElement) {
                    const finalNumber = numberElement.textContent;
                    animateNumber(numberElement, finalNumber);
                }

                // Unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    // Set initial styles and observe elements
    statItems.forEach(item => {
        item.style.opacity = 0;
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });

    // Function to animate counting
    function animateNumber(element, finalNumber) {
        let parsedFinal = parseInt(finalNumber);
        if (isNaN(parsedFinal)) {
            // Handle non-numeric cases (like "250+")
            if (finalNumber.includes('+')) {
                parsedFinal = parseInt(finalNumber.replace('+', ''));
            } else {
                element.textContent = finalNumber;
                return;
            }
        }

        let duration = 1500;
        let startTimestamp = null;
        let suffix = finalNumber.includes('+') ? '+' : '';

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentValue = Math.floor(progress * parsedFinal);

            element.textContent = currentValue + suffix;

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.textContent = finalNumber; // Ensure final value is exact
            }
        };

        window.requestAnimationFrame(step);
    }
});

// Animation for Mission & Approach section
document.addEventListener('DOMContentLoaded', function() {
    // Animate process steps on scroll
    const processSteps = document.querySelectorAll('.about-page-mission-approach-step');

    const options = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Set delay based on index for staggered animation
                setTimeout(() => {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);

                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Set initial styles and observe elements
    processSteps.forEach((step, index) => {
        step.style.opacity = 0;
        step.style.transform = 'translateX(50px)';
        step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(step);
    });

    // Animate the connecting line
    const connectingLine = document.querySelector('.about-page-mission-approach-connecting-line');

    if (connectingLine) {
        const lineObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    connectingLine.style.height = 'calc(100% - 100px)';
                    lineObserver.unobserve(connectingLine);
                }
            });
        }, { threshold: 0.1 });

        connectingLine.style.height = '0';
        connectingLine.style.transition = 'height 1.5s ease';
        lineObserver.observe(connectingLine);
    }
});

// Team Section Animations and Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Animate team cards on scroll
    const teamCards = document.querySelectorAll('.about-page-team-executive-card, .about-page-team-staff-card');

    const options = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Set delay based on index for staggered animation
                setTimeout(() => {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);

                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Set initial styles and observe elements
    teamCards.forEach((card, index) => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Interactive team member hover effect
    const staffCards = document.querySelectorAll('.about-page-team-staff-card');

    staffCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const badge = this.querySelector('.about-page-team-staff-badge');
            if (badge) {
                badge.style.transform = 'rotate(10deg) scale(1.1)';
                badge.style.transition = 'transform 0.3s ease';
            }
        });

        card.addEventListener('mouseleave', function() {
            const badge = this.querySelector('.about-page-team-staff-badge');
            if (badge) {
                badge.style.transform = 'rotate(0deg) scale(1)';
            }
        });
    });
});

// team Grid Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Create the ruler marks dynamically for each staff member
    const photoContainers = document.querySelectorAll('.about-page-team-staff-photo-container');

    photoContainers.forEach(container => {
        const rulerMarks = container.querySelector('.about-page-team-staff-ruler-marks');

        if (rulerMarks) {
            rulerMarks.innerHTML = ''; // Clear any existing marks

            // Create 20 ruler marks
            for (let i = 0; i < 20; i++) {
                const mark = document.createElement('div');
                mark.className = 'about-page-team-staff-ruler-mark';
                rulerMarks.appendChild(mark);
            }
        }
    });

    // Interactive "nail" effect
    const nails = document.querySelectorAll('.about-page-team-staff-nail');

    nails.forEach(nail => {
        nail.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.transition = 'all 0.2s ease';
        });

        nail.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Add measurement marks to the team grid tape
    const measurementMarks = document.querySelectorAll('.about-page-team-staff-measurement-mark');

    measurementMarks.forEach((mark, index) => {
        // Add measurement number for every 4th mark
        if (index % 4 === 0) {
            mark.setAttribute('data-mark', index * 5);
        }
    });
});

// Health and Safety Section Animations
document.addEventListener('DOMContentLoaded', function() {
    // Animate credential items on scroll
    const credentialItems = document.querySelectorAll('.about-page-health-safety-credential-item');

    const options = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Set delay based on index for staggered animation
                setTimeout(() => {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);

                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Set initial styles and observe elements
    credentialItems.forEach((item, index) => {
        item.style.opacity = 0;
        item.style.transform = 'translateX(50px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });

    // Badge hover effect
    const badges = document.querySelectorAll('.about-page-health-safety-badge');

    badges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            const badgeImage = this.querySelector('.about-page-health-safety-badge-image');
            if (badgeImage) {
                badgeImage.style.transform = 'scale(1.1)';
            }
        });

        badge.addEventListener('mouseleave', function() {
            const badgeImage = this.querySelector('.about-page-health-safety-badge-image');
            if (badgeImage) {
                badgeImage.style.transform = 'scale(1)';
            }
        });
    });

    // Safety icon pulse effect
    const safetyIcon = document.querySelector('.about-page-health-safety-icon');

    if (safetyIcon) {
        setInterval(() => {
            safetyIcon.style.transform = 'translate(-50%, -50%) scale(1.1)';
            safetyIcon.style.transition = 'transform 0.5s ease';

            setTimeout(() => {
                safetyIcon.style.transform = 'translate(-50%, -50%) scale(1)';
            }, 500);
        }, 3000);
    }
});

// Workmanship Warranties Section Animations
document.addEventListener('DOMContentLoaded', function() {
    // FAQ Toggle Functionality
    const faqItems = document.querySelectorAll('.about-page-warranty-faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.about-page-warranty-faq-question');

        question.addEventListener('click', function() {
            // Check if this item is already active
            const isActive = item.classList.contains('active');

            // Close all items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });

            // If the clicked item wasn't active, make it active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Badge Animation
    const badge = document.querySelector('.about-page-warranty-badge-inner');

    if (badge) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transform = 'scale(1)';
                    entry.target.style.opacity = '1';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        // Set initial styles and observe
        badge.style.transform = 'scale(0.8)';
        badge.style.opacity = '0';
        badge.style.transition = 'all 0.8s ease';
        observer.observe(badge);
    }

    // Testimonial Animation
    const testimonial = document.querySelector('.about-page-warranty-testimonial');

    if (testimonial) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transform = 'translateX(0)';
                    entry.target.style.opacity = '1';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        // Set initial styles and observe
        testimonial.style.transform = 'translateX(-30px)';
        testimonial.style.opacity = '0';
        testimonial.style.transition = 'all 0.6s ease';
        observer.observe(testimonial);
    }
});

// Generate measurement marks for the testimonial
const testimonialMarks = document.querySelector('.about-page-warranty-testimonial-marks');

if (testimonialMarks) {
    for (let i = 0; i < 20; i++) {
        const mark = document.createElement('div');
        mark.className = 'about-page-warranty-testimonial-mark';
        testimonialMarks.appendChild(mark);
    }
}

// Service Links Section Animations
document.addEventListener('DOMContentLoaded', function() {
    // Animate service links on scroll
    const serviceLinks = document.querySelectorAll('.about-page-service-link-item, .about-page-service-links-primary-item');

    const options = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Set delay based on index for staggered animation
                setTimeout(() => {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);

                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Set initial styles and observe elements
    serviceLinks.forEach((link, index) => {
        link.style.opacity = 0;
        link.style.transform = 'translateY(30px)';
        link.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(link);
    });

    // Contact link pulsing animation
    const contactLink = document.querySelector('.about-page-service-links-contact-link');

    if (contactLink) {
        setInterval(() => {
            contactLink.style.transform = 'scale(1.03)';

            setTimeout(() => {
                contactLink.style.transform = 'scale(1)';
            }, 500);
        }, 3000);
    }
});

// Service Links Section Animations
document.addEventListener('DOMContentLoaded', function() {
    // Animate service links on scroll
    const serviceLinks = document.querySelectorAll('.about-page-service-link-item, .about-page-service-links-primary-item');

    const options = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Set delay based on index for staggered animation
                setTimeout(() => {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);

                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Set initial styles and observe elements
    serviceLinks.forEach((link, index) => {
        link.style.opacity = 0;
        link.style.transform = 'translateY(30px)';
        link.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(link);
    });

    // Contact link pulsing animation
    const contactLink = document.querySelector('.about-page-service-links-contact-link');

    if (contactLink) {
        setInterval(() => {
            contactLink.style.transform = 'scale(1.03)';

            setTimeout(() => {
                contactLink.style.transform = 'scale(1)';
            }, 500);
        }, 3000);
    }
});

// Back to Top Button Functionality
document.addEventListener('DOMContentLoaded', function() {
    const backToTopBtn = document.querySelector('.about-page-back-to-top');

    if (backToTopBtn) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        // Scroll to top when button is clicked
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});