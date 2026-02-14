// Generate floating hearts in background
function generateFloatingHearts() {
    const container = document.querySelector('.hearts-container');
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💓'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 8000);
    }, 300);
}

// Interactive heart buttons
document.querySelectorAll('.heart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const message = this.getAttribute('data-message');
        const display = document.getElementById('messageDisplay');
        
        // Create and display message
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message';
        msgDiv.textContent = message;
        display.appendChild(msgDiv);
        
        // Animate heart click
        this.style.transform = 'scale(1.4) rotate(20deg)';
        setTimeout(() => {
            this.style.transform = '';
        }, 300);
        
        // Create particles
        createParticles(this);
        
        // Remove message after animation
        setTimeout(() => msgDiv.remove(), 1500);
    });
});

// Create particle effect
function createParticles(element) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = '💕';
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.fontSize = '20px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '999';
        particle.style.animation = `particleFloat ${Math.random() * 0.5 + 0.5}s ease-out forwards`;
        particle.style.setProperty('--tx', (Math.random() - 0.5) * 100);
        particle.style.setProperty('--ty', -100 - Math.random() * 100);
        
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1500);
    }
}

// Add particle animation to CSS dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes particleFloat {
        to {
            transform: translate(var(--tx), var(--ty));
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Yes/No Game
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const finalContent = document.getElementById('finalContent');

yesBtn.addEventListener('click', function() {
    // Hide game section
    document.querySelector('.game-section').style.display = 'none';
    
    // Show final message
    finalContent.classList.remove('hidden');
    
    // Create confetti
    createConfetti();
});

noBtn.addEventListener('click', function() {
    // Move the no button away when hovered
    const randomX = (Math.random() - 0.5) * 200;
    const randomY = (Math.random() - 0.5) * 200;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
});

// Create confetti animation
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const confettiPieces = 50;
    const colors = ['#ff1493', '#ff69b4', '#ff69b4', '#ffc0cb', '#ff1493'];
    
    for (let i = 0; i < confettiPieces; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.delay = (Math.random() * 0.5) + 's';
        
        // Random sizes
        const size = Math.random() * 10 + 5;
        piece.style.width = size + 'px';
        piece.style.height = size + 'px';
        
        confettiContainer.appendChild(piece);
        
        setTimeout(() => piece.remove(), 3500);
    }
}

// Reset button
document.getElementById('resetBtn').addEventListener('click', function() {
    location.reload();
});

// Memory cards interactivity
document.querySelectorAll('.memory-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'heartPulse 0.6s ease-out';
        }, 10);
    });
});

// Page load animation
window.addEventListener('load', function() {
    generateFloatingHearts();
    
    // Add a gentle glow effect
    document.body.style.animation = 'fadeIn 0.5s ease-out';
});

// Fade in animation
const fadeInStyle = document.createElement('style');
fadeInStyle.innerHTML = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(fadeInStyle);

// Add some sweet messages in console
console.log('%c💕 Happy Valentine\'s Day! 💕', 'color: #ff1493; font-size: 20px; font-weight: bold;');
console.log('%cYou\'re viewing a special love letter created with code and a lot of love! 💖', 'color: #ff69b4; font-size: 14px;');
