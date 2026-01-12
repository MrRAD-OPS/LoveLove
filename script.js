const envelope = document.getElementById('envelope');
const cardContent = document.getElementById('cardContent');
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const closeCard = document.getElementById('closeCard');


let isCardOpen = false;
let isMusicPlaying = false;


document.addEventListener('DOMContentLoaded', function() {
 
    const hearts = document.querySelectorAll('.hearts span');
    hearts.forEach((heart, index) => {
        heart.style.setProperty('--i', index);
    });

    envelope.addEventListener('click', openEnvelope);
    closeCard.addEventListener('click', closeEnvelope);
    musicToggle.addEventListener('click', toggleMusic);

    const photoFrames = document.querySelectorAll('.photo-frame');
    photoFrames.forEach(frame => {
        frame.addEventListener('click', function() {

            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-5px)';
            }, 150);
        });
    });

    createConfetti();
});

function openEnvelope() {
    if (isCardOpen) return;

    isCardOpen = true;

    envelope.classList.add('open');

    setTimeout(() => {
        cardContent.classList.add('show');
  
        playMusic();

        animateCardElements();

        createConfetti();
        
    }, 800);
}

function closeEnvelope() {
    if (!isCardOpen) return;
    isCardOpen = false;
    cardContent.classList.remove('show');
    setTimeout(() => {
        envelope.classList.remove('open');
        

        stopMusic();
        
    }, 300);
}


function playMusic() {
    if (backgroundMusic.readyState >= 2) {
        backgroundMusic.play().then(() => {
            isMusicPlaying = true;
            musicToggle.textContent = '🔊';
        }).catch(error => {
            console.log('Music autoplay blocked:', error);
            musicToggle.textContent = '🔇';
        });
    }
}

function stopMusic() {
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    isMusicPlaying = false;
    musicToggle.textContent = '🎵';
}

function toggleMusic() {
    if (isMusicPlaying) {
        stopMusic();
    } else {
        playMusic();
    }
}
function animateCardElements() {
    const elements = [
        '.card-header',
        '.message-card',
        '.gallery-section',
        '.love-quotes',
        '.footer'
    ];

    elements.forEach((selector, index) => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.8s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 200);
        }
    });
}
function createConfetti() {
    const colors = ['#ff6b6b', '#ff8e8e', '#ff4757', '#ff6b9d', '#ff8e53'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
        }, i * 50);
    }
}

function createConfettiPiece(color) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = color;
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    confetti.style.animation = 'confettiFall 3s linear forwards';
    
    document.body.appendChild(confetti);
    setTimeout(() => {
        if (confetti.parentNode) {
            confetti.parentNode.removeChild(confetti);
        }
    }, 3000);
}
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && isCardOpen) {
        closeEnvelope();
    }
    if (event.key === 'Enter' && !isCardOpen) {
        openEnvelope();
    }
    if (event.key === 'm' || event.key === 'M') {
        toggleMusic();
    }
});
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(event) {
    touchStartY = event.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(event) {
    touchEndY = event.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const swipeDistance = touchEndY - touchStartY;
    
    if (Math.abs(swipeDistance) > swipeThreshold) {
        if (swipeDistance < 0 && !isCardOpen) {
            openEnvelope();
        } else if (swipeDistance > 0 && isCardOpen) {
            closeEnvelope();
        }
    }
}
window.addEventListener('load', function() {
    envelope.style.opacity = '0';
    envelope.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        envelope.style.transition = 'all 1s ease';
        envelope.style.opacity = '1';
        envelope.style.transform = 'scale(1)';
    }, 500);
});
function addHeartbeatEffect() {
    const heartIcon = document.querySelector('.heart-icon');
    if (heartIcon) {
        setInterval(() => {
            heartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => {
                heartIcon.style.transform = 'scale(1)';
            }, 200);
        }, 2000);
    }
}
setTimeout(addHeartbeatEffect, 1000);
function addSparkleEffect() {
    const envelopeFront = document.querySelector('.envelope-front');
    if (envelopeFront) {
        setInterval(() => {
            const sparkle = document.createElement('div');
            sparkle.style.position = 'absolute';
            sparkle.style.width = '4px';
            sparkle.style.height = '4px';
            sparkle.style.backgroundColor = 'white';
            sparkle.style.borderRadius = '50%';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animation = 'sparkle 1s linear forwards';
            sparkle.style.pointerEvents = 'none';
            
            envelopeFront.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 1000);
        }, 3000);
    }
}
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkle {
        0% {
            opacity: 0;
            transform: scale(0);
        }
        50% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(sparkleStyle);
setTimeout(addSparkleEffect, 2000);
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.floating-hearts');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});
let loveCount = 0;
function addLoveCounter() {
    const loveCounter = document.createElement('div');
    loveCounter.style.position = 'fixed';
    loveCounter.style.bottom = '20px';
    loveCounter.style.left = '20px';
    loveCounter.style.color = 'white';
    loveCounter.style.fontSize = '1.2rem';
    loveCounter.style.fontWeight = 'bold';
    loveCounter.style.textShadow = '2px 2px 4px rgba(0,0,0,0.5)';
    loveCounter.style.zIndex = '1000';
    loveCounter.textContent = `💕 Love Level: ${loveCount}`;
    
    document.body.appendChild(loveCounter);
    envelope.addEventListener('click', function() {
        loveCount++;
        loveCounter.textContent = `💕 Love Level: ${loveCount}`;
        loveCounter.style.transform = 'scale(1.2)';
        setTimeout(() => {
            loveCounter.style.transform = 'scale(1)';
        }, 200);
    });
}
setTimeout(addLoveCounter, 1000); 