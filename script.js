document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('showLove');
    const videoBtn = document.getElementById('showVideo');
    const message = document.getElementById('message');
    const container = document.querySelector('.container');
    
    // Asegurarse de que el botón del video esté oculto al inicio
    if (videoBtn) {
        videoBtn.style.display = 'none';
    }
    
    // Array de mensajes románticos
    const messages = [
        "Cada momento contigo es especial ❤️",
        "Tu sonrisa ilumina mi día",
        "Eres mi persona favorita 💖",
        "Me haces muy feliz 🌹",
        "Contigo todo es mejor 💝"
    ];
    
    let currentMessage = 0;

    // Función para crear corazones flotantes
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.top = window.innerHeight + 'px';
        heart.style.opacity = '1';
        heart.style.transition = 'all ' + (Math.random() * 2 + 3) + 's ease-out';
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.top = '0px';
            heart.style.opacity = '0';
        }, 100);

        setTimeout(() => {
            document.body.removeChild(heart);
        }, 5000);
    }

    button.addEventListener('click', () => {
        if (message.classList.contains('hidden')) {
            message.classList.remove('hidden');
            setTimeout(() => {
                message.classList.add('show');
            }, 10);
            
            // Iniciar animación de corazones
            setInterval(createFloatingHeart, 300);
            
            // Mostrar el botón del video después de mostrar el mensaje
            setTimeout(() => {
                if (videoBtn) {
                    videoBtn.style.display = 'inline-block';
                }
            }, 1000);
        } else {
            // Cambiar mensaje
            const messageElements = message.querySelectorAll('p');
            messageElements[1].textContent = messages[currentMessage];
            currentMessage = (currentMessage + 1) % messages.length;
        }
        
        // Efecto de brillo
        container.style.animation = 'none';
        container.offsetHeight; // Trigger reflow
        container.style.animation = 'glow 1s ease-in-out';
    });


});