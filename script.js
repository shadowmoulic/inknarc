document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.getElementById('cursor');
    const cursorBlur = document.getElementById('cursor-blur');
    const heroTitle = document.querySelector('.hero-title');
    const heroImg = document.querySelector('.hero-img');
    const navContent = document.querySelector('.nav-content');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileDrawer = document.querySelector('.mobile-menu-drawer');
    const menuClose = document.querySelector('.menu-close');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // Mouse Tracking
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let blurX = 0, blurY = 0;

    // Video Control
    const heroVideo = document.getElementById('hero-video');
    if (heroVideo) {
        heroVideo.playbackRate = 0.3; // Slow down the video
    }

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animation Loop
    const animate = () => {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;

        blurX += (mouseX - blurX) * 0.05;
        blurY += (mouseY - blurY) * 0.05;

        if (cursor) {
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;
            cursor.style.transform = `translate(-50%, -50%)`;
        }

        if (cursorBlur) {
            cursorBlur.style.left = `${blurX}px`;
            cursorBlur.style.top = `${blurY}px`;
        }

        // Parallax Effect on Hero
        if (heroTitle) {
            const moveX = (mouseX - window.innerWidth / 2) * 0.01;
            const moveY = (mouseY - window.innerHeight / 2) * 0.01;
            heroTitle.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }

        if (heroImg) {
            const moveX = (mouseX - window.innerWidth / 2) * 0.005;
            const moveY = (mouseY - window.innerHeight / 2) * 0.005;
            heroImg.style.transform = `scale(1.05) translate(${moveX}px, ${moveY}px)`;
        }

        requestAnimationFrame(animate);
    };

    animate();

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (navContent) {
            if (window.scrollY > 100) {
                navContent.style.padding = '8px 24px';
                navContent.style.background = 'rgba(255, 255, 255, 0.8)';
                navContent.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
            } else {
                navContent.style.padding = '12px 32px';
                navContent.style.background = 'rgba(255, 255, 255, 0.4)';
                navContent.style.boxShadow = 'none';
            }
        }
    });

    // Hover Effects - High Performance
    const interactiveElements = document.querySelectorAll('a, button, .prog-card, .quote-card-light');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = `translate(-50%, -50%) scale(3)`;
            cursor.style.background = 'rgba(186, 157, 107, 0.2)';
            cursor.style.border = '1px solid #ba9d6b';
            cursor.style.mixBlendMode = 'normal';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = `translate(-50%, -50%) scale(1)`;
            cursor.style.background = '#ba9d6b';
            cursor.style.border = 'none';
            cursor.style.mixBlendMode = 'multiply';
        });
    });

    // Mobile Menu Interaction
    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
            mobileDrawer.classList.add('active');
        });
    }

    if (menuClose && mobileDrawer) {
        menuClose.addEventListener('click', () => {
            mobileDrawer.classList.remove('active');
        });
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileDrawer.classList.remove('active');
        });
    });

    // Magnetic Nav Restore
    if (navContent) {
        navContent.addEventListener('mousemove', (e) => {
            const rect = navContent.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            navContent.style.transform = `translate(${x * 0.05}px, ${y * 0.05}px)`;
        });

        navContent.addEventListener('mouseleave', () => {
            navContent.style.transform = `translate(0px, 0px)`;
        });
    }

    console.log('Ink \'n\' Arc | Luxury Light Experience Initialized');
});
