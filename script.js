document.addEventListener('DOMContentLoaded', () => {
    // Criar dinamicamente a barra de progresso no topo
    const sections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.nav-links a');

    // 1. FUNCIONALIDADE: Scroll Spy (Marca o botão conforme você desce a página)
window.addEventListener('scroll', () => {
    let current = "";
    
    // Barra de progresso (Mantida)
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progBar = document.getElementById("progress-bar");
    if(progBar) progBar.style.width = scrolled + "%";

    // Lógica para detectar a seção
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    // TRUQUE PARA A ÚLTIMA SEÇÃO:
    // Se o scroll chegar quase no fim da página, força a ativação da última seção (Stack)
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        current = "tech"; 
    }

    // Aplica a classe active
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

    // 2. FUNCIONALIDADE: Scroll Suave com Offset (Para não cobrir o título)
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            window.scrollTo({
                top: targetSection.offsetTop - 100,
                behavior: 'smooth'
            });
        });
    });
});