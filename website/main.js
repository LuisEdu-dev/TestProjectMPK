document.addEventListener('DOMContentLoaded', () => {

    // Reveal animations on scroll
    const reveals = document.querySelectorAll('.card, .product-card, .testimonial-card, .section-title');
    
    // Add reveal class to items that shouldn't be animated immediately
    reveals.forEach(element => {
        element.classList.add('reveal');
    });

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Smooth scroll for nav links (if any anchor pointing to same page)
    const smoothLinks = document.querySelectorAll('a[href^="#"]');
    for (const link of smoothLinks) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = document.querySelector(link.getAttribute('href'));
            if(targetId){
                targetId.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Dynamic Navbar Background
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(13, 13, 13, 0.95)';
            navbar.style.boxShadow = 'var(--glass-shadow)';
        } else {
            navbar.style.background = 'var(--glass-bg)';
            navbar.style.boxShadow = 'none';
        }
    });
    // Video Scroll scrubbing logic
    const video = document.getElementById('hero-video');
    const scrollContainer = document.querySelector('.scroll-hero-container');

    if (video && scrollContainer) {
        // Force preload
        video.load();
        video.pause();

        const updateVideoTime = () => {
            if (isNaN(video.duration) || video.duration === 0) return; // Wait until loaded

            const containerTop = scrollContainer.getBoundingClientRect().top;
            const containerHeight = scrollContainer.offsetHeight - window.innerHeight;
            
            // Percentage scrolled inside the container
            let progress = -containerTop / containerHeight;
            if (progress < 0) progress = 0;
            if (progress > 1) progress = 1;

            const targetTime = progress * video.duration;

            requestAnimationFrame(() => {
                video.currentTime = targetTime;
            });
        };

        window.addEventListener('scroll', updateVideoTime);
        video.addEventListener('loadedmetadata', updateVideoTime);
        window.addEventListener('resize', updateVideoTime);
    }

});
