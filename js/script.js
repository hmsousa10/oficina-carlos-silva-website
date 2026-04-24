/* ================================================================
   Carlos Silva & Alexandra Pires — Oficina de Confiança
   Main JavaScript — Multi-Page Version + EmailJS Integration
   ================================================================ */

const EMAILJS_CONFIG = {
    publicKey:  'ATbBV3ublLsher5vQ',   
    serviceId:  'service_qmr46kc',   
    templateId: 'template_cm3wu5o'   
};

document.addEventListener('DOMContentLoaded', () => {

    // Language Detection
    const path = window.location.pathname;
    let lang = 'pt';
    if (path.includes('/en/')) lang = 'en';
    else if (path.includes('/es/')) lang = 'es';

    const translations = {
        pt: {
            sending: 'A enviar...',
            successTitle: 'Mensagem Enviada!',
            successBody: 'Obrigado pelo seu contacto, <strong>{{name}}</strong>. Responderemos muito brevemente — normalmente em menos de 2 horas.',
            errorTitle: 'Erro ao Enviar',
            errorBody: 'Ocorreu um problema ao enviar a sua mensagem. Por favor, tente ligar-nos diretamente ou envie um WhatsApp.',
            callNow: 'Ligar Agora'
        },
        en: {
            sending: 'Sending...',
            successTitle: 'Message Sent!',
            successBody: 'Thank you for your contact, <strong>{{name}}</strong>. We will respond shortly — usually in less than 2 hours.',
            errorTitle: 'Error Sending',
            errorBody: 'There was a problem sending your message. Please try calling us directly or send a WhatsApp.',
            callNow: 'Call Now'
        },
        es: {
            sending: 'Enviando...',
            successTitle: '¡Mensaje Enviado!',
            successBody: 'Gracias por su contacto, <strong>{{name}}</strong>. Responderemos muy pronto — normalmente en menos de 2 horas.',
            errorTitle: 'Error al Enviar',
            errorBody: 'Ocurrió un problema al enviar su mensaje. Por favor, intente llamarnos directamente o envíe un WhatsApp.',
            callNow: 'Llamar Ahora'
        }
    };

    const t = translations[lang];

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
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => toggleMenu(false));
        });
    }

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
    const counters = document.querySelectorAll('.counter');
    if (counters.length) {
        const countObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // 2 seconds
                    const step = target / (duration / 16); // 60fps
                    
                    let current = 0;
                    const update = () => {
                        current += step;
                        if (current < target) {
                            counter.innerText = Math.ceil(current);
                            requestAnimationFrame(update);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    update();
                    countObs.unobserve(counter);
                }
            });
        }, { threshold: 1 });
        counters.forEach(c => countObs.observe(c));
    }

    // ===================== WHATSAPP WIDGET =====================
    const waFab = document.getElementById('wa-fab');
    const waClose = document.getElementById('wa-close');
    const waChatBox = document.getElementById('wa-chat-box');

    if (waFab && waChatBox) {
        waFab.addEventListener('click', () => waChatBox.classList.toggle('open'));
        if (waClose) waClose.addEventListener('click', () => waChatBox.classList.remove('open'));
        document.addEventListener('click', (e) => {
            if (waChatBox.classList.contains('open') && !waChatBox.contains(e.target) && !waFab.contains(e.target)) {
                waChatBox.classList.remove('open');
            }
        });
    }

    // ===================== CONTACT FORM + EMAILJS =====================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.publicKey !== 'ATbBV3ublLsher5vQ') {
            emailjs.init(EMAILJS_CONFIG.publicKey);
        }

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const formData = {
                from_name:    contactForm.querySelector('[name="name"]')?.value || '',
                from_email:   contactForm.querySelector('[name="email"]')?.value || '',
                phone:        contactForm.querySelector('[name="phone"]')?.value || '',
                service:      contactForm.querySelector('[name="service"]')?.value || '',
                car:          contactForm.querySelector('[name="car"]')?.value || '',
                contact_pref: contactForm.querySelector('[name="contact_preference"]')?.value || '',
                message:      contactForm.querySelector('[name="message"]')?.value || ''
            };

            submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${t.sending}`;
            submitBtn.disabled = true;

            const showResult = (success, errorMsg) => {
                contactForm.innerHTML = `
                    <div class="form-status">
                        <div class="status-icon ${success ? 'success' : 'error'}">
                            <i class="fas fa-${success ? 'check-circle' : 'exclamation-circle'}"></i>
                        </div>
                        <h3>${success ? t.successTitle : t.errorTitle}</h3>
                        <p>${success 
                            ? t.successBody.replace('{{name}}', formData.from_name)
                            : t.errorBody + (errorMsg ? '<br><small>' + errorMsg + '</small>' : '')
                        }</p>
                        ${!success ? `<a href="tel:+351935593673" class="btn btn-primary"><i class="fas fa-phone"></i> ${t.callNow}</a>` : ''}
                    </div>
                `;
            };

            if (typeof emailjs !== 'undefined') {
                emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, formData)
                    .then(() => showResult(true))
                    .catch((err) => showResult(false, err?.text || ''));
            } else {
                setTimeout(() => showResult(true), 1200);
            }
        });
    }

    // ===================== SERVICE CARDS → CONTACT =====================
    document.querySelectorAll('.service-card[data-service]').forEach(card => {
        card.addEventListener('click', () => {
            const serviceValue = card.getAttribute('data-service');
            const contactPage = lang === 'pt' ? 'contacto.html' : lang === 'en' ? 'contact.html' : 'contacto.html';
            window.location.href = `${contactPage}?servico=${serviceValue}`;
        });
    });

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
});
