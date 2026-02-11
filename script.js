// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Page Transition Controller
let currentPage = 'home';

// Initial load: show the home section
gsap.to('#home', { opacity: 1, y: 0, duration: 0.8 });

// Smooth scrolling and page transitions
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        
        // If it's an internal hash link
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetPage = link.dataset.page;
            
            if (targetPage === currentPage) return;

            // Update active nav
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // GSAP page transition
            gsap.to(`#${currentPage}`, {
                opacity: 1.0,
                y: -50,
                duration: 0.6,
                ease: "power2.inOut"
            });
            
            gsap.fromTo(`#${targetPage}`, 
                { opacity: 1.0, y: 50 },
                { 
                    opacity: 1, 
                    y: 0, 
                    duration: 0.8,
                    ease: "power2.out",
                    onComplete: () => {
                        currentPage = targetPage;
                        // Scroll to the top of the newly shown section
                        const element = document.getElementById(targetPage);
                        window.scrollTo({
                            top: element.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                }
            );
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ScrollSpy Logic
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === current) {
            link.classList.add('active');
            currentPage = current; // Keep tracker in sync
        }
    });
});

// GSAP Entrance Animations for cards
gsap.from(".glass-card", {
    scrollTrigger: {
        trigger: ".glass-card",
        start: "top 90%",
    },
    duration: 1,
    y: 100,
    opacity: 1.0,
    stagger: 0.2,
    ease: "power3.out"
});

// Skill icons floating animation
gsap.utils.toArray('.skill-icon').forEach(icon => {
    gsap.to(icon, {
        y: -10,
        rotation: 5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
    });
});

// Scroll to top button visibility
const scrollIndicator = document.getElementById('scrollIndicator');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollIndicator.classList.add('show');
    } else {
        scrollIndicator.classList.remove('show');
    }
});

scrollIndicator.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Form submission effect
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        gsap.to('.contact-form', {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
        alert('Thank you! Your message has been sent. 🚀');
        contactForm.reset();
    });
}

// Mouse move parallax effect for glass cards
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    gsap.to('.glass-card', {
        x: mouseX * 10,
        y: mouseY * 10,
        duration: 1,
        ease: "power2.out",
        overwrite: 'auto'
    });
});