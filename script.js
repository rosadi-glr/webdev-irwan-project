document.addEventListener('DOMContentLoaded', function() {
    const body = document.body;
    const navBar = document.getElementById('main-nav');
    const firstParagraph = document.getElementById('first-paragraph');
    const challengeButton = document.getElementById('challenge-button');
    let currentFontSize = 16; 
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            console.log(`Anda mengklik: ${this.textContent.trim()}`);
            this.classList.add('is-active');
            setTimeout(() => {
                this.classList.remove('is-active');
            }, 300);
        });
    });

    const articles = document.querySelectorAll('.article-utama');
    articles.forEach(article => {
        article.addEventListener('click', function() {
            console.log('Artikel diklik:', this.querySelector('h2').textContent);
            const header = this.querySelector('header');
            header.style.backgroundColor = '#FF7F00'; 
            header.style.color = '#0F0F28';
            setTimeout(() => {
                header.style.backgroundColor = ''; 
                header.style.color = '';
            }, 500);
        });
    });

    challengeButton.addEventListener('click', function(event) {
        event.preventDefault();
        
        const newText = "Data terbaru: HTML Semantik adalah praktik menggunakan tag HTML yang sesuai dengan makna konten yang dibawanya. Ini meningkatkan SEO dan aksesibilitas.";

        if (firstParagraph) {
            firstParagraph.textContent = newText;
            console.log('Paragraf pertama telah diubah dengan data baru.');
            firstParagraph.style.color = '#FFD700'; 
            firstParagraph.style.fontWeight = 'bold';
            setTimeout(() => {
                firstParagraph.style.color = '#ffffff'; 
                firstParagraph.style.fontWeight = 'normal';
            }, 1000);
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'f' || event.key === 'F') {
            event.preventDefault();
            currentFontSize += 2;
            if (currentFontSize > 24) {l
                currentFontSize = 16;
            }
            
            navBar.style.fontSize = `${currentFontSize}px`;
            console.log(`Ukuran font Nav Bar diubah menjadi: ${currentFontSize}px`);
        }
    });

    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        const scrollThreshold = 200;
        if (scrollPosition > scrollThreshold) {
            body.classList.add('scrolled-bg');
        } else {
            body.classList.remove('scrolled-bg');
        }
    });
});