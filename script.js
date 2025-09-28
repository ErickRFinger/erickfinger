document.addEventListener('DOMContentLoaded', () => {
    // Efeito de Digitação
    const typingElement = document.querySelector('.typing-effect');
    if (typingElement) {
        const words = ["Desenvolvedor Web", "Engenheiro de Computação", "Entusiasta de Hardware"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentWord = words[wordIndex];
            // Usar isDeleting para determinar o comprimento do substring
            const text = isDeleting ? currentWord.substring(0, charIndex - 1) : currentWord.substring(0, charIndex + 1);
            typingElement.textContent = text;

            // Mudar para apagar ou para a próxima palavra
            if (!isDeleting && text.length === currentWord.length) {
                setTimeout(() => isDeleting = true, 2000); // Pausa antes de apagar
            } else if (isDeleting && text.length === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }

            // Atualizar charIndex
            charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
            
            const typeSpeed = isDeleting ? 100 : 150;
            setTimeout(type, typeSpeed);
        }

        type();
    }
});