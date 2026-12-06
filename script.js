/**
 * Portfólio Pessoal — Junior Ferreira (juniorferreira.dev.br)
 * Script responsável pelas interações de tema, navegação, filtros e animações.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Atualiza automaticamente o ano atual no rodapé
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Alternância de Tema (Dark / Light) com persistência no localStorage
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    themeToggle.addEventListener('click', () => {
        const nextTheme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', nextTheme);
        localStorage.setItem('theme', nextTheme);
    });

    // 3. Controle do Menu Mobile (Abrir/Fechar e fechar ao clicar em um link)
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 4. Sombra na Navbar, ScrollSpy e Botão Voltar ao Topo
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a');
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        // Adiciona borda e sombra na navbar após rolar 20px
        navbar.classList.toggle('scrolled', window.scrollY > 20);

        // Exibe o botão "Voltar ao topo" após rolar 400px
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('show', window.scrollY > 400);
        }

        // Identifica qual seção está em foco no viewport (ScrollSpy)
        let currentSection = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 160) {
                currentSection = sec.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.toggle('active', item.getAttribute('href') === `#${currentSection}`);
        });
    }, { passive: true });

    // Ação de clique para rolar suavemente até o topo
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 5. Efeito Spotlight: atualiza coordenadas do cursor sobre os cards
    document.querySelectorAll('.spotlight-card').forEach(card => {
        card.addEventListener('mousemove', event => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
            card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
        });
    });

    // 6. Alternância de abas na janela de código do Hero (TypeScript / Swift)
    document.querySelectorAll('.code-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.code-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.code-panel').forEach(p => p.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
        });
    });

    // 7. Filtro de categorias na seção Tech Stack
    const filterBtns = document.querySelectorAll('.filter-btn');
    const techCards = document.querySelectorAll('.tech-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.dataset.filter;
            techCards.forEach(card => {
                const isMatch = category === 'all' || card.dataset.category === category;
                card.classList.toggle('hidden-item', !isMatch);
            });
        });
    });

    // 8. Botão para copiar e-mail com notificação visual (Toast)
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const toast = document.getElementById('toast');

    copyEmailBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText('junior.ferreira88@icloud.com');
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3200);
        } catch {
            window.location.href = 'mailto:junior.ferreira88@icloud.com';
        }
    });

    // 9. Animação de entrada suave ao rolar a página (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 60);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
        observer.observe(el);
    });
});
