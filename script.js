const burger = document.getElementById('burger-menu');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');
const form = document.getElementById('contact-form');
const statusDiv = document.getElementById('form-status');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');

    navLinks.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });

    burger.classList.toggle('toggle');
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        nav.classList.remove('nav-active');
        
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector('button');
    const originalText = submitBtn.innerText;
    
    submitBtn.innerText = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        form.reset();
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
        
        statusDiv.style.color = '#4ade80';
        statusDiv.innerText = 'Message received. I will get back to you shortly.';
        
        setTimeout(() => {
            statusDiv.innerText = '';
        }, 4000);
    }, 1500);
});