/* ================================================================
   Components.js — Shared UI Components (Multilingual Version)
   Injects navbar, footer, preloader, SOS, WhatsApp widget
   into every page automatically based on detected language.
   ================================================================ */
(function () {
    const path = window.location.pathname;
    let lang = 'pt';
    let langPrefix = '';
    let assetsPrefix = '';

    if (path.includes('/en/')) {
        lang = 'en';
        langPrefix = 'en/';
        assetsPrefix = '../';
    } else if (path.includes('/es/')) {
        lang = 'es';
        langPrefix = 'es/';
        assetsPrefix = '../';
    }

    const page = document.body.getAttribute('data-page') || 'home';
    const main = document.querySelector('main');
    if (!main) return;

    /* ---------- TRANSLATIONS ---------- */
    const i18n = {
        pt: {
            nav: { home: 'Início', about: 'Sobre Nós', services: 'Serviços', travelers: 'Viajantes', testimonials: 'Testemunhos', contact: 'Contacto', call: 'Ligar Agora' },
            status: { open: 'Aberto Agora', emergency: 'SOS 24h Ativo' },
            footer: { about: 'A oficina que trata o seu carro como se fosse nosso. Mais de 20 anos de confiança em Chaves.', nav: 'Navegação', services: 'Serviços', emergency: 'Emergência 24h', response: 'Ligamos de volta em <strong>5 minutos</strong>.', developed: 'Desenvolvido com' },
            wa: { welcome: 'Olá! 👋 Como posso ajudar? Escolha uma opção ou escreva a sua mensagem.', min: 'Responde em minutos', price: 'Preço de Revisão', rescue: 'Emergência / Reboque', where: 'Onde Estamos?', start: 'Iniciar Conversa Livre' },
            sos: 'SOS 24h'
        },
        en: {
            nav: { home: 'Home', about: 'About', services: 'Services', travelers: 'Travelers', testimonials: 'Testimonials', contact: 'Contact', call: 'Call Now' },
            status: { open: 'Open Now', emergency: 'SOS 24h Active' },
            footer: { about: 'The workshop that treats your car as if it were ours. Over 20 years of trust in Chaves.', nav: 'Navigation', services: 'Services', emergency: '24h Emergency', response: 'We call back in <strong>5 minutes</strong>.', developed: 'Developed with' },
            wa: { welcome: 'Hello! 👋 How can I help? Choose an option or write your message.', min: 'Responds in minutes', price: 'Service Price', rescue: 'Emergency / Towing', where: 'Where are we?', start: 'Start Free Chat' },
            sos: 'SOS 24h'
        },
        es: {
            nav: { home: 'Inicio', about: 'Sobre Nosotros', services: 'Servicios', travelers: 'Viajeros', testimonials: 'Testimonios', contact: 'Contacto', call: 'Llamar Ahora' },
            status: { open: 'Abierto Ahora', emergency: 'SOS 24h Activo' },
            footer: { about: 'El taller que trata su coche como se fosse nuestro. Más de 20 años de confianza en Chaves.', nav: 'Navegación', services: 'Servicios', emergency: 'Urgencias 24h', response: 'Le devolvemos la llamada en <strong>5 minutos</strong>.', developed: 'Desarrollado con' },
            wa: { welcome: '¡Hola! 👋 ¿Cómo posso ajudar? Escolha una opción o escriba su mensaje.', min: 'Responde en minutos', price: 'Precio de Revisión', rescue: 'Urgencia / Grúa', where: '¿Onde estamos?', start: 'Iniciar Chat Libre' },
            sos: 'SOS 24h'
        }
    };

    const t = i18n[lang];

    /* ---------- LOGIC: OPEN / CLOSED STATUS ---------- */
    function getStatus() {
        const now = new Date();
        const day = now.getDay();
        const hour = now.getHours();
        const min = now.getMinutes();
        const time = hour + min / 60;
        if (day >= 1 && day <= 5 && time >= 8.5 && time < 18) return { label: t.status.open, class: 'status-open' };
        if (day === 6 && time >= 9 && time < 13) return { label: t.status.open, class: 'status-open' };
        return { label: t.status.emergency, class: 'status-emergency' };
    }
    const status = getStatus();

    /* ---------- NAV LINKS ---------- */
    const links = {
        pt: { home: 'index.html', about: 'sobre.html', services: 'servicos.html', travelers: 'viajantes.html', testimonials: 'testemunhos.html', contact: 'contacto.html' },
        en: { home: 'index.html', about: 'about.html', services: 'services.html', travelers: 'travelers.html', testimonials: 'testimonials.html', contact: 'contact.html' },
        es: { home: 'index.html', about: 'sobre.html', services: 'servicios.html', travelers: 'viajeros.html', testimonials: 'testimonios.html', contact: 'contacto.html' }
    };
    const l = links[lang];

    const navItems = [
        { href: l.home, label: t.nav.home, id: 'home' },
        { href: l.about, label: t.nav.about, id: 'about' },
        { href: l.services, label: t.nav.services, id: 'servicos' },
        { href: l.travelers, label: t.nav.travelers, id: 'viajantes' },
        { href: l.testimonials, label: t.nav.testimonials, id: 'testemunhos' },
        { href: l.contact, label: t.nav.contact, id: 'contacto' }
    ];

    const navLinksHTML = navItems.map(i =>
        `<li><a href="${i.href}" class="nav-link${i.id === page ? ' active' : ''}">${i.label}</a></li>`
    ).join('');

    const logoSVG = (w, h) => `<svg viewBox="0 0 40 44" fill="none" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="M20 2L37 12V32L20 42L3 32V12L20 2Z" stroke="currentColor" stroke-width="2.5" fill="rgba(232,168,56,0.1)"/><path d="M20 14C17.8 14 16 15.8 16 18C16 19.4 16.8 20.6 18 21.2V28C18 29.1 18.9 30 20 30C21.1 30 22 29.1 22 28V21.2C23.2 20.6 24 19.4 24 18C24 15.8 22.2 14 20 14Z" fill="currentColor"/><circle cx="20" cy="18" r="2" fill="rgba(232,168,56,0.8)"/></svg>`;

    /* ---------- INJECT BEFORE MAIN ---------- */
    main.insertAdjacentHTML('beforebegin', `
        <div id="preloader">
            <div class="preloader-inner">
                <div class="preloader-logo-ring"><i class="fas fa-car"></i></div>
                <div class="preloader-text">
                    <strong>Carlos Silva & Alexandra Pires</strong>
                    <span>Oficina de Confiança · Chaves</span>
                </div>
                <div class="preloader-bar"></div>
            </div>
        </div>

        <a href="tel:+351935593673" id="sos-btn" class="sos-float" aria-label="Emergency 24h">
            <i class="fas fa-phone-volume"></i><span>${t.sos}</span>
        </a>

        <button id="back-to-top" class="back-to-top" aria-label="Back to top"><i class="fas fa-chevron-up"></i></button>

        <div id="wa-widget" class="wa-widget">
            <div class="wa-chat-box" id="wa-chat-box">
                <div class="wa-header">
                    <div class="wa-header-info">
                        <div class="wa-avatar">CS</div>
                        <div><strong>Carlos Silva</strong><span>${t.wa.min}</span></div>
                    </div>
                    <button class="wa-close" id="wa-close" aria-label="Close">&times;</button>
                </div>
                <div class="wa-body">
                    <div class="wa-message">
                        <p>${t.wa.welcome}</p>
                        <span class="wa-time">Carlos Silva · Oficina</span>
                    </div>
                    <div class="wa-quick-links">
                        <a href="https://wa.me/351935593673?text=Olá! Gostaria de saber o preço médio para uma revisão." target="_blank" class="wa-quick-btn">
                            <i class="fas fa-wrench"></i> ${t.wa.price}
                        </a>
                        <a href="https://wa.me/351935593673?text=URGENTE: Preciso de assistência / reboque agora." target="_blank" class="wa-quick-btn">
                            <i class="fas fa-truck-fast"></i> ${t.wa.rescue}
                        </a>
                        <a href="https://wa.me/351935593673?text=Olá! Onde fica exatamente a vossa oficina?" target="_blank" class="wa-quick-btn">
                            <i class="fas fa-map-marker-alt"></i> ${t.wa.where}
                        </a>
                    </div>
                </div>
                <div class="wa-footer">
                    <a href="https://wa.me/351935593673?text=Olá! Vi o vosso site e gostaria de obter informações sobre os vossos serviços." target="_blank" rel="noopener noreferrer" class="wa-send-btn">
                        <i class="fab fa-whatsapp"></i> ${t.wa.start}
                    </a>
                </div>
            </div>
            <button class="wa-fab" id="wa-fab" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></button>
        </div>

        <header id="navbar" class="navbar">
            <div class="nav-container">
                <a href="${assetsPrefix}${l.home}" class="nav-logo">
                    <div class="logo-icon">${logoSVG(36, 40)}</div>
                    <div class="logo-text">
                        <span class="logo-name">Carlos Silva</span>
                        <span class="logo-tagline">Oficina de Confiança</span>
                    </div>
                </a>
                <nav class="nav-menu" id="nav-menu">
                    <ul class="nav-links">
                        ${navLinksHTML}
                    </ul>
                    <div class="lang-switcher-mobile">
                        <a href="${assetsPrefix}index.html" class="lang-btn ${lang === 'pt' ? 'active' : ''}">🇵🇹 PT</a>
                        <a href="${assetsPrefix}es/index.html" class="lang-btn ${lang === 'es' ? 'active' : ''}">🇪🇸 ES</a>
                        <a href="${assetsPrefix}en/index.html" class="lang-btn ${lang === 'en' ? 'active' : ''}">🇬🇧 EN</a>
                    </div>
                </nav>
                <div class="nav-actions">
                    <div class="lang-switcher">
                        <a href="${assetsPrefix}index.html" class="lang-btn ${lang === 'pt' ? 'active' : ''}" title="Português">🇵🇹</a>
                        <a href="${assetsPrefix}es/index.html" class="lang-btn ${lang === 'es' ? 'active' : ''}" title="Español">🇪🇸</a>
                        <a href="${assetsPrefix}en/index.html" class="lang-btn ${lang === 'en' ? 'active' : ''}" title="English">🇬🇧</a>
                    </div>
                    <a href="tel:+351935593673" class="nav-cta"><i class="fas fa-phone"></i><span>${t.nav.call}</span></a>
                </div>
                <button id="hamburger" class="hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
            </div>
        </header>
    `);

    /* ---------- INJECT AFTER MAIN ---------- */
    main.insertAdjacentHTML('afterend', `
        <footer class="footer">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-col footer-about">
                        <a href="${assetsPrefix}${l.home}" class="footer-logo">
                            <div class="logo-icon">${logoSVG(32, 36)}</div>
                            <span class="logo-name">Carlos Silva</span>
                        </a>
                        <p>${t.footer.about}</p>
                    </div>
                    <div class="footer-col">
                        <h4>${t.footer.nav}</h4>
                        <ul>
                            <li><a href="${l.home}">${t.nav.home}</a></li>
                            <li><a href="${l.about}">${t.nav.about}</a></li>
                            <li><a href="${l.services}">${t.nav.services}</a></li>
                            <li><a href="${l.travelers}">${t.nav.travelers}</a></li>
                            <li><a href="${l.contact}">${t.nav.contact}</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>${t.footer.services}</h4>
                        <ul>
                            <li><a href="${l.services}">${lang === 'pt' ? 'Mecânica Geral' : lang === 'en' ? 'General Mechanics' : 'Mecánica General'}</a></li>
                            <li><a href="${l.services}">${lang === 'pt' ? 'Diagnóstico' : lang === 'en' ? 'Diagnostics' : 'Diagnóstico'}</a></li>
                            <li><a href="${l.services}">${lang === 'pt' ? 'Clássicos' : lang === 'en' ? 'Classic Cars' : 'Clásicos'}</a></li>
                            <li><a href="${l.services}">${lang === 'pt' ? 'Resgate' : lang === 'en' ? 'Rescue' : 'Rescate'}</a></li>
                        </ul>
                    </div>
                    <div class="footer-col footer-emergency">
                        <h4>${t.footer.emergency}</h4>
                        <a href="tel:+351935593673" class="footer-phone"><i class="fas fa-phone-volume"></i> +351 935 593 673</a>
                        <div class="footer-status-wrap" style="margin-bottom:12px">
                            <div class="status-badge ${status.class}"><span class="status-dot"></span>${status.label}</div>
                        </div>
                        <p>${t.footer.response}</p>
                        <div class="footer-social">
                            <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                            <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                            <a href="#" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
                            <a href="https://wa.me/351935593673?text=Olá!" aria-label="WhatsApp" target="_blank"><i class="fab fa-whatsapp"></i></a>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; 2026 Carlos Silva & Alexandra Pires, Lda. | NIF: 509890091</p>
                    <p class="footer-credit">${t.footer.developed} <i class="fas fa-heart" style="color:var(--accent)"></i> em Chaves</p>
                </div>
            </div>
        </footer>
    `);

    requestAnimationFrame(() => document.body.classList.remove('loading'));
})();
