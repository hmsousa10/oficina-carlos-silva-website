/* ================================================================
   Carlos Silva & Alexandra Pires — Oficina de Confiança
   Main JavaScript — Multi-Page Version + EmailJS Integration
   ================================================================ */

/* ===================== EMAILJS CONFIG ===================== *
 * Para receber emails reais no Gmail, siga estes passos:
 *
 * 1. Vá a https://www.emailjs.com e crie uma conta gratuita
 * 2. Em "Email Services" → "Add New Service" → escolha "Gmail"
 *    → faça login com o Gmail da oficina → copie o Service ID
 * 3. Em "Email Templates" → "Create New Template" → configure:
 *    - Subject: "Nova mensagem de {{from_name}} — Oficina"
 *    - Content: use {{from_name}}, {{from_email}}, {{phone}},
 *      {{service}}, {{car}}, {{contact_pref}}, {{message}}
 *    → copie o Template ID
 * 4. Em "Account" → copie a Public Key
 * 5. Substitua os valores abaixo:
 * ============================================================ */
const EMAILJS_CONFIG = {
    publicKey:  'SUA_PUBLIC_KEY_AQUI',   // Cole a sua Public Key
    serviceId:  'SUA_SERVICE_ID_AQUI',   // Cole o Service ID do Gmail
    templateId: 'SUA_TEMPLATE_ID_AQUI'   // Cole o Template ID
};

document.addEventListener('DOMContentLoaded', () => {

    // ===================== PRELOADER =====================
    const preloader = document.getElementById('preloader');

    window.addEventListener('load', () => {
        setTimeout(() => { if (preloader) preloader.classList.add('loaded'); }, 600);
    });
    setTimeout(() => { if (preloader) preloader.classList.add('loaded'); }, 3000);

    // ===================== NAVBAR SCROLL =====================
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');

    function handleScroll() {
        const y = window.scrollY;
        if (navbar) navbar.classList.toggle('scrolled', y > 60);
        if (backToTop) backToTop.classList.toggle('visible', y > 600);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // ===================== MOBILE MENU =====================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        // Overlay
        const overlay = document.createElement('div');
        overlay.className = 'menu-overlay';
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:998;opacity:0;visibility:hidden;transition:all .3s ease;';
        document.body.appendChild(overlay);

        function toggleMenu(open) {
            const isOpen = typeof open === 'boolean' ? open : !navMenu.classList.contains('open');
            navMenu.classList.toggle('open', isOpen);
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
            overlay.style.opacity = isOpen ? '1' : '0';
            overlay.style.visibility = isOpen ? 'visible' : 'hidden';
        }

        hamburger.addEventListener('click', () => toggleMenu());
        overlay.addEventListener('click', () => toggleMenu(false));

        // Close on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => toggleMenu(false));
        });
    }

    // ===================== SMOOTH SCROLL (same-page #hash) =====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const id = this.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                const offset = navbar ? navbar.offsetHeight + 10 : 80;
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.scrollY - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===================== FADE-IN OBSERVER =====================
    const fadeEls = document.querySelectorAll('.fade-in');
    if (fadeEls.length) {
        const fadeObs = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) { e.target.classList.add('visible'); fadeObs.unobserve(e.target); }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        fadeEls.forEach(el => fadeObs.observe(el));
    }

    // ===================== COUNTER ANIMATION =====================
    const statsSection = document.getElementById('stats-section');
    if (statsSection) {
        let done = false;
        const cObs = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !done) {
                done = true;
                document.querySelectorAll('.counter').forEach(c => {
                    const target = parseInt(c.dataset.target);
                    const dur = 2000;
                    const inc = target / (dur / 16);
                    let cur = 0;
                    (function step() {
                        cur += inc;
                        if (cur < target) { c.textContent = Math.floor(cur).toLocaleString('pt-PT'); requestAnimationFrame(step); }
                        else { c.textContent = target.toLocaleString('pt-PT'); }
                    })();
                });
                cObs.disconnect();
            }
        }, { threshold: 0.3 });
        cObs.observe(statsSection);
    }

    // ===================== WHATSAPP WIDGET =====================
    const waFab = document.getElementById('wa-fab');
    const waClose = document.getElementById('wa-close');
    const waChatBox = document.getElementById('wa-chat-box');

    if (waFab && waChatBox) {
        waFab.addEventListener('click', () => waChatBox.classList.toggle('open'));
        if (waClose) waClose.addEventListener('click', () => waChatBox.classList.remove('open'));

        document.addEventListener('click', (e) => {
            if (waChatBox.classList.contains('open') &&
                !waChatBox.contains(e.target) &&
                !waFab.contains(e.target)) {
                waChatBox.classList.remove('open');
            }
        });
    }

    // ===================== FAQ ACCORDION =====================
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const wasActive = item.classList.contains('active');

            // Close all
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

            // Toggle clicked
            if (!wasActive) item.classList.add('active');
        });
    });

    // ===================== CONTACT FORM + EMAILJS =====================
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        // Initialize EmailJS if available
        if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.publicKey !== 'SUA_PUBLIC_KEY_AQUI') {
            emailjs.init(EMAILJS_CONFIG.publicKey);
        }

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalHTML = submitBtn.innerHTML;

            // Gather form data
            const formData = {
                from_name:    contactForm.querySelector('[name="name"]')?.value || '',
                from_email:   contactForm.querySelector('[name="email"]')?.value || '',
                phone:        contactForm.querySelector('[name="phone"]')?.value || '',
                service:      contactForm.querySelector('[name="service"]')?.value || '',
                car:          contactForm.querySelector('[name="car"]')?.value || '',
                contact_pref: contactForm.querySelector('[name="contact_preference"]')?.value || '',
                message:      contactForm.querySelector('[name="message"]')?.value || ''
            };

            // Loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> A enviar...';
            submitBtn.disabled = true;

            // Send via EmailJS or show success
            const showResult = (success, errorMsg) => {
                contactForm.innerHTML = `
                    <div class="form-status">
                        <div class="status-icon ${success ? 'success' : 'error'}">
                            <i class="fas fa-${success ? 'check-circle' : 'exclamation-circle'}"></i>
                        </div>
                        <h3>${success ? 'Mensagem Enviada!' : 'Erro ao Enviar'}</h3>
                        <p>${success
                            ? 'Obrigado pelo seu contacto, <strong>' + formData.from_name + '</strong>. Responderemos muito brevemente — normalmente em menos de 2 horas.'
                            : 'Ocorreu um problema ao enviar a sua mensagem. Por favor, tente ligar-nos diretamente ou envie um WhatsApp.' + (errorMsg ? '<br><small>' + errorMsg + '</small>' : '')
                        }</p>
                        ${!success ? '<a href="tel:+351276107091" class="btn btn-primary"><i class="fas fa-phone"></i> Ligar Agora</a>' : ''}
                    </div>
                `;
            };

            if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.publicKey !== 'SUA_PUBLIC_KEY_AQUI') {
                emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, formData)
                    .then(() => showResult(true))
                    .catch((err) => showResult(false, err?.text || ''));
            } else {
                // Demo mode — simulate send
                setTimeout(() => showResult(true), 1200);
            }
        });
    }

    // ===================== SERVICE CARDS → CONTACT =====================
    document.querySelectorAll('.service-card[data-service]').forEach(card => {
        card.addEventListener('click', () => {
            const serviceValue = card.getAttribute('data-service');
            // Navigate to contact page with service pre-selected
            window.location.href = `contacto.html?servico=${serviceValue}`;
        });
    });

    // ===================== PRE-SELECT SERVICE FROM URL =====================
    const urlParams = new URLSearchParams(window.location.search);
    const preService = urlParams.get('servico');
    if (preService) {
        const select = document.getElementById('form-service');
        if (select) {
            select.value = preService;
            // Highlight form briefly
            const form = document.getElementById('contact-form');
            if (form) {
                form.style.boxShadow = '0 0 0 2px var(--accent), 0 0 30px rgba(232,168,56,0.15)';
                setTimeout(() => { form.style.boxShadow = ''; }, 2500);
            }
        }
    }

    // ===================== HERO PARALLAX (homepage only) =====================
    const heroShapes = document.querySelectorAll('.hero-shape');
    if (heroShapes.length && window.innerWidth > 768) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;
            heroShapes.forEach((s, i) => {
                const speed = (i + 1) * 10;
                s.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        }, { passive: true });
    }

    // ===================== CARD TILT EFFECT =====================
    if (window.innerWidth > 1024) {
        document.querySelectorAll('.exp-card, .trust-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const r = card.getBoundingClientRect();
                const rx = (e.clientY - r.top - r.height / 2) / 20;
                const ry = (r.left + r.width / 2 - e.clientX) / 20;
                card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }

    // ===================== LAZY LOAD MAP =====================
    const mapWrapper = document.querySelector('.map-wrapper');
    const mapIframe = mapWrapper?.querySelector('iframe');
    if (mapIframe) {
        const src = mapIframe.getAttribute('src');
        mapIframe.removeAttribute('src');
        const mapObs = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) { mapIframe.src = src; mapObs.disconnect(); }
        }, { rootMargin: '200px' });
        mapObs.observe(mapWrapper);
    }

    // ===================== CONSOLE BRANDING =====================
    console.log(
        '%c🔧 Carlos Silva & Alexandra Pires, Lda %c\n%cA oficina que trata o seu carro como se fosse nosso.\nChaves, Portugal • Emergência 24h',
        'font-size:1.2rem;font-weight:bold;color:#e8a838;background:#0a1628;padding:10px 16px;border-radius:8px 8px 0 0;',
        '',
        'font-size:.85rem;color:#8899b4;background:#0a1628;padding:8px 16px;border-radius:0 0 8px 8px;'
    );
});
