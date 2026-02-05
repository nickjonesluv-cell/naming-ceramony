// ============================================
// Pink Princess Baby - Interactive JavaScript
// ============================================

// Create Floating Bubbles
function createBubbles() {
    const bubblesContainer = document.querySelector('.bubbles-container');
    const bubbleCount = 5; // Minimal for very classy look

    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        const size = Math.random() * 60 + 40; // 40-100px
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.animationDelay = Math.random() * 5 + 's';
        bubble.style.animationDuration = (Math.random() * 8 + 12) + 's'; // Slower, more elegant
        bubblesContainer.appendChild(bubble);
    }
}

// Create Floating Hearts
function createHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const heartCount = 8; // Minimal for sophistication
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝'];

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 8 + 's';
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        heartsContainer.appendChild(heart);
    }
}

// Create Twinkling Stars
function createStars() {
    const starsContainer = document.querySelector('.stars');
    const starCount = 5; // Minimal for refined look

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.textContent = '✨';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 2 + 's';
        starsContainer.appendChild(star);
    }
}

// Countdown Timer
function initCountdown() {
    const eventDate = new Date('2026-02-07T12:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate - now;

        if (distance < 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Scroll-triggered Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Card Hover Effects with Confetti
function initCardEffects() {
    const cards = document.querySelectorAll('.detail-card, .contact-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add sparkle effect
            createSparkles(card);
        });
    });
}

function createSparkles(element) {
    const sparkleCount = 5;
    const sparkles = ['✨', '⭐', '🌟', '💫'];

    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.position = 'absolute';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.fontSize = '1.5rem';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.animation = 'sparkleFloat 1s ease-out forwards';
        element.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 1000);
    }
}

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
  @keyframes sparkleFloat {
    0% {
      opacity: 1;
      transform: translateY(0) scale(0);
    }
    100% {
      opacity: 0;
      transform: translateY(-50px) scale(1);
    }
  }
`;
document.head.appendChild(style);

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Loading Animation
function hideLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }, 3000);
}

// Baby Character Interaction
function initBabyInteraction() {
    const babyIllustration = document.querySelector('.baby-illustration');

    if (babyIllustration) {
        babyIllustration.addEventListener('click', () => {
            // Create celebration effect
            createCelebration();
            createConfettiCannon();
        });
    }
}

function createConfettiCannon() {
    const celebrationEmojis = ['🎉', '🎊', '🎈', '🎀', '🌸', '🦋', '🌺', '💕', '✨', '⭐'];
    const container = document.querySelector('.baby-character');

    for (let i = 0; i < 8; i++) { // Minimal confetti for very classy feel
        const emoji = document.createElement('div');
        emoji.textContent = celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];
        emoji.style.position = 'absolute';
        emoji.style.left = '50%';
        emoji.style.top = '50%';
        emoji.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        emoji.style.pointerEvents = 'none';

        const angle = (Math.PI * 2 * i) / 30 + (Math.random() * 0.5 - 0.25);
        const velocity = 150 + Math.random() * 150;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        emoji.style.animation = `celebrate 2s ease-out forwards`;
        emoji.style.setProperty('--tx', tx + 'px');
        emoji.style.setProperty('--ty', ty + 'px');

        container.appendChild(emoji);
        setTimeout(() => emoji.remove(), 2000);
    }
}

function createCelebration() {
    const celebrationEmojis = ['🎉', '🎊', '🎈', '🎀', '🌸', '🦋', '🌺'];
    const container = document.querySelector('.baby-character');

    for (let i = 0; i < 15; i++) {
        const emoji = document.createElement('div');
        emoji.textContent = celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];
        emoji.style.position = 'absolute';
        emoji.style.left = '50%';
        emoji.style.top = '50%';
        emoji.style.fontSize = '2rem';
        emoji.style.pointerEvents = 'none';

        const angle = (Math.PI * 2 * i) / 15;
        const velocity = 100 + Math.random() * 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        emoji.style.animation = `celebrate 1.5s ease-out forwards`;
        emoji.style.setProperty('--tx', tx + 'px');
        emoji.style.setProperty('--ty', ty + 'px');

        container.appendChild(emoji);
        setTimeout(() => emoji.remove(), 1500);
    }
}

// Add celebration animation
const celebrateStyle = document.createElement('style');
celebrateStyle.textContent = `
  @keyframes celebrate {
    0% {
      opacity: 1;
      transform: translate(-50%, -50%) translate(0, 0) scale(0);
    }
    50% {
      opacity: 1;
    }
    100% {
      opacity: 0;
      transform: translate(-50%, -50%) translate(var(--tx), var(--ty)) scale(1);
    }
  }
`;
document.head.appendChild(celebrateStyle);

// ============================================
// Add to Calendar
// ============================================

function initAddToCalendar() {
    const calendarButton = document.getElementById('addToCalendar');

    calendarButton.addEventListener('click', () => {
        const event = {
            title: 'Baby Girl Naming Ceremony - Surya & Monika',
            description: 'Join us in celebrating our little princess naming ceremony!',
            location: 'JR Function Hall, Mitra Supermarket, Varma Complex, Murlinagar, Visakhapatnam',
            start: '2026-02-07T12:00:00',
            end: '2026-02-07T15:00:00'
        };

        // Create Google Calendar URL
        const startDate = event.start.replace(/[-:]/g, '').split('.')[0] + 'Z';
        const endDate = event.end.replace(/[-:]/g, '').split('.')[0] + 'Z';
        const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}`;

        // Open in new tab
        window.open(googleCalendarUrl, '_blank');

        // Show confirmation
        createCelebration();
    });
}

// ============================================
// Blessings Form
// ============================================

function initBlessingsForm() {
    const form = document.getElementById('blessingsForm');
    const blessingsList = document.getElementById('blessingsList');

    // Load existing blessings from localStorage
    loadBlessings();

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = form.querySelector('.form-input');
        const messageInput = form.querySelector('.form-textarea');

        const blessing = {
            name: nameInput.value.trim(),
            message: messageInput.value.trim(),
            timestamp: new Date().toISOString()
        };

        // Save to localStorage
        saveBlessings(blessing);

        // Add to display
        addBlessingToDisplay(blessing);

        // Reset form
        form.reset();

        // Show celebration
        createCelebration();

        // Scroll to blessings list
        blessingsList.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

function saveBlessings(blessing) {
    let blessings = JSON.parse(localStorage.getItem('babyBlessings') || '[]');
    blessings.unshift(blessing); // Add to beginning
    localStorage.setItem('babyBlessings', JSON.stringify(blessings));
}

function loadBlessings() {
    const blessings = JSON.parse(localStorage.getItem('babyBlessings') || '[]');
    blessings.forEach(blessing => addBlessingToDisplay(blessing));
}

function addBlessingToDisplay(blessing) {
    const blessingsList = document.getElementById('blessingsList');
    const card = document.createElement('div');
    card.className = 'blessing-card';
    card.innerHTML = `
    <div class="blessing-name">${escapeHtml(blessing.name)}</div>
    <div class="blessing-text">${escapeHtml(blessing.message)}</div>
  `;
    blessingsList.insertBefore(card, blessingsList.firstChild);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize all features
document.addEventListener('DOMContentLoaded', () => {
    createBubbles();
    createHearts();
    createStars();
    initCountdown();
    initScrollAnimations();
    initCardEffects();
    initSmoothScroll();
    hideLoadingScreen();
    initBabyInteraction();
    initAddToCalendar();
    initBlessingsForm();

    // Add visible class to hero after load
    setTimeout(() => {
        document.querySelector('.baby-character')?.classList.add('visible');
    }, 500);
});

// Performance: Throttle expensive operations
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
