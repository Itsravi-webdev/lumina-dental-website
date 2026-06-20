/**
 * script.js - Premium Dental Clinic Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Navbar Scroll Effect & Mobile Menu
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    // Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.innerHTML = navLinks.classList.contains('active') ? '<i class="fa-solid fa-times"></i>' : '<i class="fa-solid fa-bars"></i>';
    });

    // Close Menu on Link Click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });

    /* ==========================================================================
       Scroll Reveal Animations (Intersection Observer)
       ========================================================================== */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    // Initial Hero Fade Up Elements
    setTimeout(() => {
        document.querySelectorAll('.fade-up').forEach(el => el.classList.add('active'));
    }, 100);

    // General Reveal Elements
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


    /* ==========================================================================
       Smile Gallery Lightbox
       ========================================================================== */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightboxBtn = document.querySelector('.close-lightbox');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const fullImgData = item.getAttribute('data-full');
            lightboxImg.src = fullImgData;
            lightbox.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    const closeLightbox = () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scroll
    };

    closeLightboxBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });


    /* ==========================================================================
       Smile Gallery Simple Slider
       ========================================================================== */
    const gallerySlider = document.getElementById('gallerySlider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let slidetransform = 0;
    
    // Simple Next/Prev Buttons for Desktop Slider viewing
    if(nextBtn && prevBtn && gallerySlider) {
        nextBtn.addEventListener('click', () => {
            const maxScroll = gallerySlider.scrollWidth - gallerySlider.clientWidth;
            slidetransform += 350 + 24; // Card width + gap
            if(slidetransform > maxScroll) slidetransform = maxScroll;
            gallerySlider.style.transform = `translateX(-${slidetransform}px)`;
        });

        prevBtn.addEventListener('click', () => {
            slidetransform -= 350 + 24;
            if(slidetransform < 0) slidetransform = 0;
            gallerySlider.style.transform = `translateX(-${slidetransform}px)`;
        });
    }

    /* ==========================================================================
       Testimonials Carousel
       ========================================================================== */
    let currentTestimonial = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentTestimonial = index;
    }

    // Export function to global scope for onclick handlers
    window.currentSlide = function(n) {
        clearInterval(slideInterval);
        showSlide(n - 1);
        startSlideShow();
    };

    function startSlideShow() {
        slideInterval = setInterval(() => {
            let next = (currentTestimonial + 1) % slides.length;
            showSlide(next);
        }, 5000); // 5 seconds per slide
    }

    if (slides.length > 0) {
        startSlideShow();
    }


    /* ==========================================================================
       WhatsApp Booking Integration
       ========================================================================== */
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const mobile = document.getElementById('mobile').value;
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;

            // Format date 
            const formattedDate = new Date(date).toLocaleDateString('en-GB', {
                weekday: 'short', 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric'
            });

            // Construct WhatsApp Message
            // Using standard clinic number (e.g. 919876543210 from prompt template)
            const clinicPhone = '919876543210';
            
            const message = `Hello Lumina Dental Clinic, I would like to book an appointment. %0A%0A*Patient Details:*%0AName: ${name}%0APhone: ${mobile}%0AService Required: ${service}%0APreferred Date: ${formattedDate}%0A%0APlease confirm availability.`;

            // Open WhatsApp
            const whatsappUrl = `https://wa.me/${clinicPhone}?text=${message}`;
            
            // Open in new tab
            window.open(whatsappUrl, '_blank');
            
            // Optional: Reset form
            bookingForm.reset();
        });
    }

    /* ==========================================================================
       Premium Enhancements (Preloader, Counters, Back to Top)
       ========================================================================== */
    
    // Preloader
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 500);
        }
    });

    // Animated Counters
    const counters = document.querySelectorAll('.stat-number');
    const counterObserverOptions = {
        threshold: 0.5,
        rootMargin: "0px"
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-target');
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        entry.target.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.innerText = target + (target > 100 ? '+' : '');
                    }
                };
                updateCounter();
                observer.unobserve(entry.target);
            }
        });
    }, counterObserverOptions);

    counters.forEach(counter => counterObserver.observe(counter));

    // Back to Top Button
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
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
    }

    // Active Nav Link Highlighting
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current) && current !== '') {
                link.classList.add('active');
            }
        });
    });

});
