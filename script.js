document.addEventListener('DOMContentLoaded', () => {
    // Efeito de Digitação
    const typingElement = document.querySelector('.typing-effect');
    if (typingElement) {
        const words = ["Desenvolvedor Fullstack", "Desenvolvedor Web", "Engenheiro de Computação", "Entusiasta de Hardware"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentWord = words[wordIndex];
            const text = isDeleting ? currentWord.substring(0, charIndex - 1) : currentWord.substring(0, charIndex + 1);
            typingElement.textContent = text;

            if (!isDeleting && text.length === currentWord.length) {
                setTimeout(() => isDeleting = true, 2000);
            } else if (isDeleting && text.length === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }

            charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
            
            const typeSpeed = isDeleting ? 100 : 150;
            setTimeout(type, typeSpeed);
        }

        type();
    }

    // Configuração do tsParticles
    if (typeof tsParticles !== 'undefined') {
        tsParticles.load("tsparticles", {
            fpsLimit: 60,
            interactivity: {
                events: {
                    onHover: {
                        enable: true,
                        mode: "repulse",
                    },
                    resize: true,
                },
                modes: {
                    repulse: {
                        distance: 100,
                        duration: 0.4,
                    },
                },
            },
            particles: {
                color: {
                    value: "#BB86FC",
                },
                links: {
                    color: "#BB86FC",
                    distance: 150,
                    enable: true,
                    opacity: 0.2,
                    width: 1,
                },
                collisions: {
                    enable: true,
                },
                move: {
                    direction: "none",
                    enable: true,
                    outModes: {
                        default: "bounce",
                    },
                    random: false,
                    speed: 1,
                    straight: false,
                },
                number: {
                    density: {
                        enable: true,
                        area: 800,
                    },
                    value: 80,
                },
                opacity: {
                    value: 0.2,
                },
                shape: {
                    type: "circle",
                },
                size: {
                    value: { min: 1, max: 5 },
                },
            },
            detectRetina: true,
        });
    }
});