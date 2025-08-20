     // Page loading and initialization
        document.addEventListener('DOMContentLoaded', function() {
            // Ensure all fonts and resources are loaded before showing content
            Promise.all([
                document.fonts.ready,
                new Promise(resolve => {
                    if (document.readyState === 'complete') {
                        resolve();
                    } else {
                        window.addEventListener('load', resolve);
                    }
                })
            ]).then(() => {
                // Small delay to ensure smooth transition
                setTimeout(() => {
                    const loadingScreen = document.getElementById('loadingScreen');
                    loadingScreen.classList.add('hide');

                    // Start typing animation after loading screen disappears
                    setTimeout(() => {
                        typeWriter();
                    }, 800);
                }, 1500);
            });
        });

        // Scroll to home function for logo
        function scrollToHome() {
            document.getElementById('home').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(navLink => {
                navLink.classList.remove('active');
            });
            document.querySelector('.nav-link[href="#home"]').classList.add('active');
        }

        // Show Coming Soon Modal
        function showComingSoon() {
            document.getElementById('comingSoonModal').style.display = 'block';
        }

        // Close Modal
        function closeModal() {
            document.getElementById('comingSoonModal').style.display = 'none';
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('comingSoonModal');
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        }

        // Typing Animation
        const typingText = document.getElementById('typingText');
        const texts = [
            'Full Stack Developer',
            'React.js Expert',
            'Node.js Developer',
            'Python Programmer',
            'UI/UX Designer',
            'Problem Solver',
            'DSA Enthusiast',
            'MongoDB Expert'
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeWriter() {
            if (!typingText) return;

            const currentText = texts[textIndex];

            if (isDeleting) {
                typingText.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;

                if (charIndex === 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                    setTimeout(typeWriter, 500);
                } else {
                    setTimeout(typeWriter, 50);
                }
            } else {
                typingText.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;

                if (charIndex === currentText.length) {
                    isDeleting = true;
                    setTimeout(typeWriter, 2000);
                } else {
                    setTimeout(typeWriter, 100);
                }
            }
        }

        // Enhanced Contact Form with Direct Email Integration
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Create email body
            const emailBody = `Hello Salmon,%0D%0A%0D%0AName: ${encodeURIComponent(name)}%0D%0AEmail: ${encodeURIComponent(email)}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0ABest regards,%0D%0A${encodeURIComponent(name)}`;

            // Create mailto link
            const mailtoLink = `mailto:bodasalmonnaik@gmail.com?subject=${encodeURIComponent(subject)}&body=${emailBody}`;

            // Show loading state
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Opening Email...';
            submitBtn.style.opacity = '0.7';

            // Open email client
            window.location.href = mailtoLink;

            // Reset form and button after a short delay
            setTimeout(() => {
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.style.opacity = '1';

                // Show success message
                const successMsg = document.createElement('div');
                successMsg.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: var(--bg-card);
                    color: var(--primary-color);
                    padding: 2rem;
                    border-radius: 15px;
                    border: 1px solid var(--primary-color);
                    z-index: 10000;
                    text-align: center;
                    box-shadow: 0 10px 30px rgba(0, 245, 255, 0.3);
                `;
                successMsg.innerHTML = `
                    <i class="fas fa-check-circle" style="font-size: 2rem; margin-bottom: 1rem; display: block;"></i>
                    <h4>Email Client Opened!</h4>
                    <p style="margin-top: 0.5rem; opacity: 0.8;">Please send the email from your default email application.</p>
                `;
                document.body.appendChild(successMsg);

                // Remove success message after 3 seconds
                setTimeout(() => {
                    successMsg.remove();
                }, 3000);
            }, 1000);
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('.nav-link, a[href^="#"]').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });

                    // Update active nav link
                    document.querySelectorAll('.nav-link').forEach(navLink => {
                        navLink.classList.remove('active');
                    });
                    if (this.classList.contains('nav-link')) {
                        this.classList.add('active');
                    }

                    // Close mobile menu if open
                    document.getElementById('navLinks').classList.remove('active');
                    const mobileMenuIcon = document.querySelector('#mobileMenu i');
                    mobileMenuIcon.classList.remove('fa-times');
                    mobileMenuIcon.classList.add('fa-bars');
                }
            });
        });

        // Mobile menu toggle
        const mobileMenu = document.getElementById('mobileMenu');
        const navLinks = document.getElementById('navLinks');

        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenu.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;

        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light');
            const icon = themeToggle.querySelector('i');

            if (body.classList.contains('light')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });

        // Back to top button
        const backToTop = document.getElementById('backToTop');

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');

                    // Animate counter numbers
                    if (entry.target.classList.contains('stat-number')) {
                        animateCounter(entry.target);
                    }
                }
            });
        }, observerOptions);

        // Initialize observers after DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            const elementsToObserve = document.querySelectorAll(
                '.section-title, .about-content, .roadmap-item, .project-card, .service-card, .timeline-item, .contact-content'
            );

            elementsToObserve.forEach(el => {
                observer.observe(el);
            });

            // Observe stat numbers
            document.querySelectorAll('.stat-number').forEach(el => {
                observer.observe(el);
            });
        });

        // Counter animation
        function animateCounter(element) {
            const target = parseInt(element.dataset.target);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    element.textContent = target + (target === 50 ? '+' : '');
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current);
                }
            }, 16);
        }

        // Active navigation on scroll
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-link');

            let currentSection = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= sectionTop - 200) {
                    currentSection = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');
                }
            });
        });

        // Parallax effect for hero background
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroBackground = document.querySelector('.hero-background');

            if (heroBackground) {
                heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });

        // Smooth reveal for skills progress bars
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBars = entry.target.querySelectorAll('.skill-progress-bar');
                    progressBars.forEach((bar, index) => {
                        setTimeout(() => {
                            bar.style.width = bar.parentElement.parentElement.style.getPropertyValue('--progress') || '90%';
                        }, index * 200);
                    });
                }
            });
        }, {
            threshold: 0.3
        });

        document.addEventListener('DOMContentLoaded', () => {
            const skillsSection = document.querySelector('.skills');
            if (skillsSection) {
                skillsObserver.observe(skillsSection);
            }
        });

        // Add click effects to buttons
        document.addEventListener('DOMContentLoaded', () => {
            const buttons = document.querySelectorAll('.btn, .submit-btn');

            buttons.forEach(button => {
                button.addEventListener('click', function(e) {
                    const ripple = document.createElement('span');
                    const rect = this.getBoundingClientRect();
                    const size = Math.max(rect.height, rect.width);
                    const x = e.clientX - rect.left - size / 2;
                    const y = e.clientY - rect.top - size / 2;

                    ripple.style.cssText = `
                        position: absolute;
                        border-radius: 50%;
                        background: rgba(255, 255, 255, 0.6);
                        transform: scale(0);
                        animation: ripple 0.6s linear;
                        width: ${size}px;
                        height: ${size}px;
                        left: ${x}px;
                        top: ${y}px;
                        pointer-events: none;
                    `;

                    this.appendChild(ripple);

                    setTimeout(() => {
                        ripple.remove();
                    }, 600);
                });
            });
        });

        // Add CSS for ripple effect
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            
            .btn, .submit-btn {
                position: relative;
                overflow: hidden;
            }
        `;
        document.head.appendChild(style);

        // Preload critical resources
        function preloadResources() {
            const links = [
                'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Fira+Code:wght@400;500;600&family=Space+Grotesk:wght@400;700;900&display=swap',
                'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
            ];

            links.forEach(href => {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.as = 'style';
                link.href = href;
                document.head.appendChild(link);
            });
        }

        // Initialize preloading
        preloadResources();

        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                // Close modal on escape
                document.getElementById('comingSoonModal').style.display = 'none';

                // Close mobile menu on escape
                document.getElementById('navLinks').classList.remove('active');
                const mobileMenuIcon = document.querySelector('#mobileMenu i');
                mobileMenuIcon.classList.remove('fa-times');
                mobileMenuIcon.classList.add('fa-bars');
            }
        });

        // Improved performance for scroll events
        let ticking = false;

        function handleScroll() {
            if (!ticking) {
                requestAnimationFrame(() => {
                    // Back to top button
                    if (window.pageYOffset > 300) {
                        backToTop.classList.add('show');
                    } else {
                        backToTop.classList.remove('show');
                    }

                    // Parallax effect
                    const scrolled = window.pageYOffset;
                    const heroBackground = document.querySelector('.hero-background');
                    if (heroBackground) {
                        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
                    }

                    // Active navigation
                    const sections = document.querySelectorAll('section[id]');
                    const navLinks = document.querySelectorAll('.nav-link');

                    let currentSection = '';
                    sections.forEach(section => {
                        const sectionTop = section.offsetTop;
                        if (pageYOffset >= sectionTop - 200) {
                            currentSection = section.getAttribute('id');
                        }
                    });

                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${currentSection}`) {
                            link.classList.add('active');
                        }
                    });

                    ticking = false;
                });
                ticking = true;
            }
        }

        window.addEventListener('scroll', handleScroll);