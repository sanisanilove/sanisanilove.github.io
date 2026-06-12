document.addEventListener("DOMContentLoaded", () => {
    // 1. Frases das fotos
const romanticTexts = [
    "O começo de tudo. Desde esse dia, meu mundo ficou muito mais colorido ao seu lado. ❤️",
    "Olho para você e tenho certeza de que fiz a melhor escolha da minha vida. 😍",
    "O meu lugar favorito no mundo inteirinho é do seu lado. 🗺️❤️",
    "Obrigado por me fazer o homem mais feliz do mundo todos os dias. 🌹",
    
    "Amo cada detalhe em você, mas o seu sorriso ainda é o meu ponto fraco. 😊✨",
    "Mais um momento inesquecível com a mulher da minha vida. Minha parceira para tudo! 🔐",
    "Com você, até os dias mais simples viram os melhores dias. Te amo muito! ❤️",
    "Aqui foi o primeiro lugar que eu te vi! 📍",
    "Linda demais, sou fã desse teu rostinho. 😍", 
    "Contigo o tempo voa, me sinto bem demais do teu lado. ❤️", 
    "Amo esse teu jeito palhaça que me faz rir do nada. 😂",
];
    const items = document.querySelectorAll('.carousel-item');
    const textElement = document.getElementById('carousel-text');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let currentIndex = 0;

    // Atualiza o texto e as classes visuais do carrossel
    function updateCarousel() {
        textElement.style.opacity = 0;

        setTimeout(() => {
            textElement.textContent = romanticTexts[currentIndex];
            textElement.style.opacity = 1;
        }, 250);

        items.forEach((item, index) => {
            item.classList.remove('active', 'prev', 'next', 'hidden-slide');

            if (index === currentIndex) {
                item.classList.add('active');
            } else if (index === (currentIndex - 1 + items.length) % items.length) {
                item.classList.add('prev');
            } else if (index === (currentIndex + 1) % items.length) {
                item.classList.add('next');
            } else {
                item.classList.add('hidden-slide');
            }
        });
    }

    // Eventos dos botões
    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % items.length;
        updateCarousel();
    };

    const prevSlide = () => {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        updateCarousel();
    };

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Permitir clicar diretamente na foto lateral
    items.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
    });

    // Navegação pelas setas do teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
    });

    // 2. Controle Customizado do Player de Música
    const audio = document.getElementById('bg-music');
    const playBtn = document.getElementById('playBtn');
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    const progressBar = document.getElementById('progressBar');
    const progressContainer = document.getElementById('progressContainer');

    playBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            playIcon.classList.add('hidden');
            pauseIcon.classList.remove('hidden');
        } else {
            audio.pause();
            playIcon.classList.remove('hidden');
            pauseIcon.classList.add('hidden');
        }
    });

    audio.addEventListener('timeupdate', () => {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
    });

    progressContainer.addEventListener('click', (e) => {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        if (duration) {
            audio.currentTime = (clickX / width) * duration;
        }
    });

    // 3. Gerador de Corações Flutuantes no Fundo
    const heartsContainer = document.getElementById('hearts-container');
    const heartSymbols = ['❤️', '💖', '💝', '💕'];

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

        // Posição horizontal aleatória
        heart.style.left = Math.random() * 100 + 'vw';
        // Tamanho aleatório
        heart.style.fontSize = Math.random() * 15 + 10 + 'px';
        // Velocidade da animação aleatória
        heart.style.animationDuration = Math.random() * 4 + 6 + 's';

        heartsContainer.appendChild(heart);

        // Remove o coração após a animação acabar
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }

    // 1. Criar o molde do coração usando um vetor (Path SVG)
    const heartShape = confetti.shapeFromPath({
        path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
    });

    function rainHearts() {
        confetti({
            particleCount: 2,
            angle: 90,
            spread: 360,
            startVelocity: 0,
            gravity: 0.4,
            drift: Math.random() * 2 - 1,
            origin: {
                x: Math.random(),
                y: -0.1
            },
            colors: ['#ff4d6d', '#ff758f', '#ff8fa3', '#ffb3c1', '#ff0a54'],
            shapes: [heartShape],
            scalar: Math.random() * 1.2 + 0.8,

            // ADICIONE ESTA LINHA ABAIXO:
            ticks: 350 // Tempo de vida do coração. 350 é perfeito para navegar a tela toda até o rodapé!
        });
    }

    // 3. Iniciar o loop (executa a função a cada 200 milissegundos)
    setInterval(rainHearts, 200);

    // Cria um coração a cada 1.5 segundos
    setInterval(createHeart, 1500);

    // Inicializa o carrossel
    updateCarousel();
});