// ===== Typing Animation =====
const typingText = document.querySelector('.typing-text');
const text = typingText.dataset.text;
let index = 0;

function typeEffect() {
    typingText.textContent = text.slice(0, index);
    index++;
    if (index <= text.length) {
        setTimeout(typeEffect, 150);
    }
}
typeEffect();

// ===== Scroll to Top =====
const scrollTopBtn = document.getElementById('scroll-top');
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Download CV =====
document.getElementById('download-cv').addEventListener('click', () => {
    window.open('assets/cv.pdf', '_blank');
});

// ===== Scroll Reveal =====
const sections = document.querySelectorAll('.section');
const revealOnScroll = () => {
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            section.classList.add('show');
        }
    });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// ===== Dark / Light Mode Toggle =====
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    toggleBtn.textContent = '🌞 Light Mode';
}

// Toggle theme
toggleBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    toggleBtn.textContent = isLight ? '🌞 Light Mode' : '🌙 Dark Mode';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});
