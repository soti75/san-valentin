// Función para mostrar mensaje oculto
function showLove() {
    const hiddenMessage = document.getElementById('hiddenMessage');
    hiddenMessage.classList.add('show');
    
    // Crear más corazones flotantes
    createFloatingHearts();
    
    // Vibración en móviles (si está disponible)
    if (navigator.vibrate) {
        navigator.vibrate(200);
    }
    
    // Cambiar el texto del botón
    const button = document.querySelector('.love-button');
    button.innerHTML = '¡Te amo! 💕';
    
    // Reproducir sonido (opcional)
    playSound();
}

// Crear corazones flotantes adicionales
function createFloatingHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.fontSize = Math.random() * 20 + 20 + 'px';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '0';
            heart.style.zIndex = '1000';
            heart.style.animation = 'floatUp 3s ease-out forwards';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 100);
    }
}

// Animación para corazones flotantes
const style = document.createElement('style');
style.innerHTML = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Función para reproducir sonido (opcional)
function playSound() {
    // Puedes agregar un archivo de sonido si lo deseas
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBDGH0fPTgjMGHm7A7+OZURE');
    audio.volume = 0.1;
    audio.play().catch(e => console.log('No se pudo reproducir el sonido'));
}

// Cambiar colores dinámicamente
let colorIndex = 0;
const colors = [
    'linear-gradient(135deg, #ff6b9d, #ff3d71, #ff477e)',
    'linear-gradient(135deg, #ff477e, #c9184a, #ff6b9d)',
    'linear-gradient(135deg, #ffc0cb, #ff69b4, #ff1493)'
];

setInterval(() => {
    colorIndex = (colorIndex + 1) % colors.length;
    document.body.style.background = colors[colorIndex];
}, 5000);

// Agregar interactividad al corazón principal
const heartSvg = document.querySelector('.heart-pulse');
if (heartSvg) {
    heartSvg.addEventListener('click', () => {
        heartSvg.style.transform = 'scale(1.5)';
        setTimeout(() => {
            heartSvg.style.transform = 'scale(1)';
        }, 500);
        
        // Crear explosión de corazones pequeños
        for (let i = 0; i < 10; i++) {
            const miniHeart = document.createElement('span');
            miniHeart.innerHTML = '💖';
            miniHeart.style.position = 'absolute';
            miniHeart.style.fontSize = '20px';
            miniHeart.style.left = '50%';
            miniHeart.style.top = '50%';
            miniHeart.style.transform = 'translate(-50%, -50%)';
            miniHeart.style.animation = `explode${i} 1s ease-out forwards`;
            heartSvg.appendChild(miniHeart);
            
            // Crear animación única para cada corazón
            const styleExplode = document.createElement('style');
            const angle = (360 / 10) * i;
            styleExplode.innerHTML = `
                @keyframes explode${i} {
                    0% {
                        transform: translate(-50%, -50%) scale(0);
                    }
                    100% {
                        transform: translate(
                            calc(-50% + ${Math.cos(angle * Math.PI / 180) * 100}px),
                            calc(-50% + ${Math.sin(angle * Math.PI / 180) * 100}px)
                        ) scale(0);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(styleExplode);
            
            setTimeout(() => {
                miniHeart.remove();
            }, 1000);
        }
    });
}

// Mensaje de consola especial
console.log('%c💖 ¡Feliz San Valentín! 💖', 
    'color: #ff477e; font-size: 30px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');

// Detectar fecha de San Valentín
const today = new Date();
if (today.getMonth() === 1 && today.getDate() === 14) {
    console.log('¡Hoy es San Valentín! 🎉');
    // Agregar efectos especiales para el día
    document.body.classList.add('valentines-day');
}