// Smooth Scrolling
document.querySelectorAll('.smoothscroll').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.querySelector('.nav').classList.remove('active');
        document.querySelector('.menu-toggle').classList.remove('active');
    });
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('active');
});

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    preloader.style.transition = 'opacity 0.5s';
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});

// Navbar & Hero Parallax
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('.header');
    const hero = document.querySelector('.hero');
    
    if (hero) hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    if (scrolled > 100) {
        header.style.background = 'rgba(10,10,10,0.98)';
        header.style.backdropFilter = 'blur(20px)';
    } else {
        header.style.background = 'rgba(10,10,10,0.95)';
        header.style.backdropFilter = 'blur(10px)';
    }
});

// ⭐ MOVING STARS (60 twinkling cyan particles)
function createParticles() {
    const hero = document.querySelector('.hero');
    const existing = hero.querySelectorAll('.particle');
    existing.forEach(p => p.remove());
    
    for (let i = 0; i < 60; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 4 + 1;
        const hue = Math.random() * 60 + 190;
        const brightness = Math.random() * 40 + 50;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: hsl(${hue}, 100%, ${brightness}%);
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            animation: float ${3 + Math.random() * 5}s infinite linear;
            opacity: ${Math.random() * 0.6 + 0.2};
            box-shadow: 0 0 ${Math.random() * 10 + 5}px hsl(${hue}, 100%, ${brightness}%);
        `;
        hero.appendChild(particle);
    }
}
setTimeout(createParticles, 1500);

// Scroll Animations
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.transition = 'all 0.8s cubic-bezier(0.25,0.46,0.45,0.94)';
        }
    });
}, observerOptions);

document.querySelectorAll('.process-item, .service-item, .portfolio-item, .section-title, .section-desc, .contact-form').forEach(el => {
    observer.observe(el);
});

// Contact Form
document.querySelector('.contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    
    alert(`🎉 Thank you ${name}!\n\nYour message is sent successfully.\n📧 Email: ${email}\n\nWe'll reply within 24 hours! 🚀`);
    
    e.target.reset();
    const btn = e.target.querySelector('button');
    btn.textContent = 'Sent! 🎉';
    btn.style.background = '#4ade80';
    setTimeout(() => {
        btn.textContent = 'Send Message';
        btn.style.background = '';
    }, 2000);
});

// Mouse Trail
document.addEventListener('mousemove', e => {
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        width: 6px; height: 6px;
        background: rgba(0,212,255,0.6);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX - 3}px;
        top: ${e.clientY - 3}px;
        transition: all 0.3s ease-out;
        box-shadow: 0 0 10px rgba(0,212,255,0.8);
    `;
    document.body.appendChild(trail);
    setTimeout(() => {
        trail.style.transform = 'scale(0)';
        trail.style.opacity = '0';
        setTimeout(() => trail.remove(), 300);
    }, 10);
});

window.addEventListener('resize', () => {
    document.querySelector('.nav').classList.remove('active');
    document.querySelector('.menu-toggle').classList.remove('active');
});

console.log('🌟 Veltrox Webs Fully Loaded! ⭐ Moving Stars Active!');
