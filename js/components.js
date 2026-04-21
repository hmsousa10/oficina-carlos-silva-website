/* ================================================================
   Components.js — Shared UI Components
   Injects navbar, footer, preloader, SOS, WhatsApp widget
   into every page automatically based on data-page attribute.
   ================================================================ */
(function () {
    const page = document.body.getAttribute('data-page') || 'home';
    const main = document.querySelector('main');
    if (!main) return;

    /* ---------- NAV LINKS ---------- */
    const navItems = [
        { href: 'index.html', label: 'Início', id: 'home' },
        { href: 'sobre.html', label: 'Sobre Nós', id: 'sobre' },
        { href: 'servicos.html', label: 'Serviços', id: 'servicos' },
        { href: 'viajantes.html', label: 'Viajantes', id: 'viajantes' },
        { href: 'testemunhos.html', label: 'Testemunhos', id: 'testemunhos' },
        { href: 'contacto.html', label: 'Contacto', id: 'contacto' }
    ];

    const navLinksHTML = navItems.map(i =>
        `<li><a href="${i.href}" class="nav-link${i.id === page ? ' active' : ''}">${i.label}</a></li>`
    ).join('');

    /* ---------- SVG LOGO ---------- */
    const logoSVG = (w, h) => `<svg viewBox="0 0 40 44" fill="none" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="M20 2L37 12V32L20 42L3 32V12L20 2Z" stroke="currentColor" stroke-width="2.5" fill="rgba(232,168,56,0.1)"/><path d="M20 14C17.8 14 16 15.8 16 18C16 19.4 16.8 20.6 18 21.2V28C18 29.1 18.9 30 20 30C21.1 30 22 29.1 22 28V21.2C23.2 20.6 24 19.4 24 18C24 15.8 22.2 14 20 14Z" fill="currentColor"/><circle cx="20" cy="18" r="2" fill="rgba(232,168,56,0.8)"/></svg>`;

    /* ---------- INJECT BEFORE MAIN ---------- */
    main.insertAdjacentHTML('beforebegin', `
        <div id="preloader">
            <div class="preloader-inner">
                <div class="preloader-logo-ring">
                    <i class="fas fa-car"></i>
                </div>
                <div class="preloader-text">
                    <strong>Carlos Silva & Alexandra Pires</strong>
                    <span>Oficina de Confiança · Chaves</span>
                </div>
                <div class="preloader-bar"></div>
            </div>
        </div>

        <a href="tel:+351276107091" id="sos-btn" class="sos-float" aria-label="Emergência 24h">
            <i class="fas fa-phone-volume"></i><span>SOS 24h</span>
        </a>

        <button id="back-to-top" class="back-to-top" aria-label="Voltar ao topo">
            <i class="fas fa-chevron-up"></i>
        </button>

        <div id="wa-widget" class="wa-widget">
            <div class="wa-chat-box" id="wa-chat-box">
                <div class="wa-header">
                    <div class="wa-header-info">
                        <div class="wa-avatar">CS</div>
                        <div><strong>Carlos Silva</strong><span>Responde em minutos</span></div>
                    </div>
                    <button class="wa-close" id="wa-close" aria-label="Fechar">&times;</button>
                </div>
                <div class="wa-body">
                    <div class="wa-message">
                        <p>Olá! 👋 Como posso ajudar? Envie-nos uma mensagem e responderemos rapidamente.</p>
                        <span class="wa-time">Carlos Silva · Oficina</span>
                    </div>
                </div>
                <div class="wa-footer">
                    <a href="https://wa.me/351276107091?text=Olá! Gostaria de obter informações sobre os vossos serviços." target="_blank" rel="noopener noreferrer" class="wa-send-btn">
                        <i class="fab fa-whatsapp"></i> Iniciar Conversa
                    </a>
                </div>
            </div>
            <button class="wa-fab" id="wa-fab" aria-label="Abrir WhatsApp">
                <i class="fab fa-whatsapp"></i>
            </button>
        </div>

        <header id="navbar" class="navbar">
            <div class="nav-container">
                <a href="index.html" class="nav-logo" aria-label="Início">
                    <div class="logo-icon">${logoSVG(36, 40)}</div>
                    <div class="logo-text">
                        <span class="logo-name">Carlos Silva</span>
                        <span class="logo-tagline">Oficina de Confiança</span>
                    </div>
                </a>
                <nav class="nav-menu" id="nav-menu">
                    <ul class="nav-links">${navLinksHTML}</ul>
                </nav>
                <div class="nav-actions">
                    <a href="tel:+351276107091" class="nav-cta"><i class="fas fa-phone"></i><span>Ligar Agora</span></a>
                </div>
                <button id="hamburger" class="hamburger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
            </div>
        </header>
    `);

    /* ---------- INJECT AFTER MAIN ---------- */
    main.insertAdjacentHTML('afterend', `
        <footer class="footer">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-col footer-about">
                        <a href="index.html" class="footer-logo">
                            <div class="logo-icon">${logoSVG(32, 36)}</div>
                            <span class="logo-name">Carlos Silva</span>
                        </a>
                        <p>A oficina que trata o seu carro como se fosse nosso. Mais de 20 anos de confiança em Chaves.</p>
                    </div>
                    <div class="footer-col">
                        <h4>Navegação</h4>
                        <ul>
                            <li><a href="index.html">Início</a></li>
                            <li><a href="sobre.html">Sobre Nós</a></li>
                            <li><a href="servicos.html">Serviços</a></li>
                            <li><a href="testemunhos.html">Testemunhos</a></li>
                            <li><a href="contacto.html">Contacto</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Serviços</h4>
                        <ul>
                            <li><a href="servicos.html">Mecânica Geral</a></li>
                            <li><a href="servicos.html">Diagnóstico Eletrónico</a></li>
                            <li><a href="servicos.html">Carros Clássicos</a></li>
                            <li><a href="servicos.html">Resgate 24h</a></li>
                        </ul>
                    </div>
                    <div class="footer-col footer-emergency">
                        <h4>Emergência 24h</h4>
                        <a href="tel:+351276107091" class="footer-phone"><i class="fas fa-phone-volume"></i> +351 276 107 091</a>
                        <p>Ligamos de volta em <strong>5 minutos</strong>.</p>
                        <div class="footer-social">
                            <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                            <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                            <a href="#" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
                            <a href="https://wa.me/351276107091" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; 2026 Carlos Silva & Alexandra Pires, Lda. | NIF: 509890091</p>
                    <p class="footer-credit">Desenvolvido com <i class="fas fa-heart" style="color:var(--accent)"></i> em Chaves</p>
                </div>
            </div>
        </footer>
    `);

    /* Remove loading overlay after components are injected */
    requestAnimationFrame(() => document.body.classList.remove('loading'));
})();
