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

});