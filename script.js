document.addEventListener('DOMContentLoaded', function() {
            // Navegação entre páginas
            const navLinks = document.querySelectorAll('.nav-links a, .btn');
            const pages = document.querySelectorAll('.page');
            
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetPage = this.getAttribute('data-page');
                    
                    // Esconde todas as páginas
                    pages.forEach(page => {
                        page.classList.remove('active');
                    });
                    
                    // Mostra a página alvo
                    document.getElementById(targetPage).classList.add('active');
                    
                    // Scroll para o topo
                    window.scrollTo(0, 0);
                });
            });
            
            // Cards interativos
            const cards = document.querySelectorAll('.card');
            
            cards.forEach(card => {
                card.addEventListener('click', function() {
                    this.classList.toggle('active');
                });
            });
            
            // Menu responsivo
            const menuToggle = document.querySelector('.menu-toggle');
            const navLinksContainer = document.querySelector('.nav-links');
            
            menuToggle.addEventListener('click', function() {
                navLinksContainer.classList.toggle('show');
            });
            
            // Animação de digitação para o título principal
            const title = document.querySelector('#home h1');
            const originalText = title.textContent;
            title.textContent = '';
            
            let i = 0;
            function typeWriter() {
                if (i < originalText.length) {
                    title.textContent += originalText.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            }
            
            typeWriter();
        });