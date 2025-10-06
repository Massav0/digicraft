document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initPopup();
    initServiceModals();
    initScrollAnimations();
    initFormValidation();
});

function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const spans = navToggle.querySelectorAll('span');
        spans.forEach((span, index) => {
            if (navMenu.classList.contains('active')) {
                if (index === 0) span.style.transform = 'rotate(45deg) translateY(8px)';
                if (index === 1) span.style.opacity = '0';
                if (index === 2) span.style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                span.style.transform = '';
                span.style.opacity = '';
            }
        });
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }

                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');

                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const spans = navToggle.querySelectorAll('span');
                    spans.forEach(span => {
                        span.style.transform = '';
                        span.style.opacity = '';
                    });
                }
            }
        });
    });

    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

function initPopup() {
    const popup = document.getElementById('promo-popup');
    const closeBtn = popup.querySelector('.popup-close');

    const hasSeenPopup = sessionStorage.getItem('promoPopupSeen');

    if (!hasSeenPopup) {
        setTimeout(function() {
            popup.classList.add('active');
            sessionStorage.setItem('promoPopupSeen', 'true');
        }, 3000);
    }

    closeBtn.addEventListener('click', function() {
        closePopup();
    });

    popup.addEventListener('click', function(e) {
        if (e.target === popup) {
            closePopup();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && popup.classList.contains('active')) {
            closePopup();
        }
    });
}

function closePopup() {
    const popup = document.getElementById('promo-popup');
    popup.classList.remove('active');
}

function initServiceModals() {
    const modal = document.getElementById('service-modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = modal.querySelector('.modal-close');

    const serviceDetails = {
        web: {
            title: 'Développement Web',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>`,
            description: 'Développement de sites web modernes et applications web performantes avec les dernières technologies.',
            features: [
                'Sites vitrine et corporate sur mesure',
                'Applications web complexes (SaaS, plateformes)',
                'Progressive Web Apps (PWA)',
                'Développement backend robuste (Node.js, Python)',
                'Intégrations API et microservices',
                'Systèmes de gestion de contenu (CMS)',
                'Optimisation de performance et SEO technique',
                'Maintenance et support continu'
            ],
            technologies: ['React', 'Vue.js', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Redis'],
            process: [
                'Analyse des besoins et spécifications',
                'Design et maquettes interactives',
                'Développement itératif avec revues régulières',
                'Tests complets (unitaires, intégration, E2E)',
                'Déploiement et mise en production',
                'Formation et documentation',
                'Support et maintenance'
            ]
        },
        mobile: {
            title: 'Développement Mobile',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="5" y="2" width="14" height="20" rx="2"></rect>
                <line x1="12" y1="18" x2="12" y2="18"></line>
            </svg>`,
            description: 'Création d\'applications mobiles natives et cross-platform pour iOS et Android avec une expérience utilisateur exceptionnelle.',
            features: [
                'Applications natives iOS (Swift) et Android (Kotlin)',
                'Applications cross-platform (React Native, Flutter)',
                'Design UI/UX mobile optimisé',
                'Intégrations natives (caméra, GPS, notifications)',
                'Synchronisation hors-ligne',
                'Paiements in-app et abonnements',
                'Analytics et crash reporting',
                'Publication sur App Store et Google Play'
            ],
            technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Redux', 'GraphQL'],
            process: [
                'Définition de l\'expérience mobile',
                'Prototypage et design interactif',
                'Développement avec tests sur devices',
                'Tests beta avec TestFlight/Google Play Beta',
                'Optimisation des performances',
                'Soumission aux stores',
                'Suivi post-lancement et updates'
            ]
        },
        seo: {
            title: 'SEO & Référencement',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
                <path d="M11 8v6"></path>
                <path d="M8 11h6"></path>
            </svg>`,
            description: 'Stratégies SEO complètes pour améliorer votre visibilité sur les moteurs de recherche et générer du trafic qualifié.',
            features: [
                'Audit SEO technique complet',
                'Recherche de mots-clés stratégiques',
                'Optimisation on-page (contenu, balises, structure)',
                'SEO technique (vitesse, mobile, Core Web Vitals)',
                'Stratégie de contenu et calendrier éditorial',
                'Link building et stratégie de netlinking',
                'SEO local et Google My Business',
                'Rapports mensuels et suivi de positions'
            ],
            technologies: ['Google Search Console', 'Google Analytics', 'Ahrefs', 'SEMrush', 'Screaming Frog'],
            process: [
                'Audit initial et analyse de la concurrence',
                'Définition des objectifs et KPIs',
                'Optimisations techniques prioritaires',
                'Création de contenu optimisé',
                'Campagne de netlinking',
                'Monitoring et ajustements',
                'Reporting mensuel détaillé'
            ]
        },
        branding: {
            title: 'Branding & Design',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                <path d="M2 17l10 5 10-5"></path>
                <path d="M2 12l10 5 10-5"></path>
            </svg>`,
            description: 'Création d\'identités visuelles fortes et designs graphiques qui reflètent l\'essence de votre marque.',
            features: [
                'Création de logo et identité visuelle',
                'Charte graphique complète',
                'Design système et bibliothèque de composants',
                'Design UI/UX pour web et mobile',
                'Supports print (carte de visite, brochures)',
                'Packaging et merchandising',
                'Guidelines de marque',
                'Déclinaisons multi-supports'
            ],
            technologies: ['Figma', 'Adobe Creative Suite', 'Sketch', 'InVision', 'Principle'],
            process: [
                'Brief et analyse de marque',
                'Recherche et moodboard',
                'Concepts initiaux (3 directions)',
                'Affinement du concept choisi',
                'Déclinaisons et applications',
                'Création de la charte graphique',
                'Livraison des fichiers sources'
            ]
        },
        ecommerce: {
            title: 'Boutique en Ligne',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>`,
            description: 'Solutions e-commerce complètes avec expérience d\'achat optimisée pour maximiser vos conversions et ventes.',
            features: [
                'Boutiques Shopify, WooCommerce ou solutions custom',
                'Gestion avancée de catalogue produits',
                'Systèmes de paiement sécurisés multiples',
                'Gestion des stocks et inventaire',
                'Programmes de fidélité et promotions',
                'Optimisation du tunnel de conversion',
                'Intégrations ERP/CRM',
                'Analytics e-commerce avancés'
            ],
            technologies: ['Shopify', 'WooCommerce', 'Stripe', 'PayPal', 'Magento', 'PrestaShop'],
            process: [
                'Analyse des besoins e-commerce',
                'Choix de la plateforme adaptée',
                'Configuration et personnalisation',
                'Import et organisation du catalogue',
                'Configuration paiements et livraison',
                'Tests d\'achat complets',
                'Formation à la gestion',
                'Optimisation continue post-lancement'
            ]
        },
        ads: {
            title: 'Facebook Ads & Marketing Digital',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="20" x2="12" y2="10"></line>
                <line x1="18" y1="20" x2="18" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="16"></line>
            </svg>`,
            description: 'Campagnes publicitaires performantes sur Facebook, Instagram, Google Ads pour atteindre votre audience cible.',
            features: [
                'Stratégie publicitaire multi-canaux',
                'Création de campagnes Facebook & Instagram Ads',
                'Google Ads (Search, Display, Shopping)',
                'Ciblage d\'audience précis et lookalike',
                'Création de visuels et vidéos publicitaires',
                'A/B testing et optimisation continue',
                'Retargeting et remarketing',
                'Rapports de performance détaillés'
            ],
            technologies: ['Facebook Business Manager', 'Google Ads', 'Google Tag Manager', 'Pixel tracking'],
            process: [
                'Définition des objectifs marketing',
                'Étude de l\'audience cible',
                'Création de la stratégie publicitaire',
                'Mise en place des campagnes',
                'Création des contenus publicitaires',
                'Lancement et monitoring',
                'Optimisation basée sur les données',
                'Scaling des campagnes rentables'
            ]
        },
        analytics: {
            title: 'Data & Analytics',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 3v18h18"></path>
                <path d="m19 9-5 5-4-4-3 3"></path>
            </svg>`,
            description: 'Solutions d\'analyse de données avancées pour prendre des décisions business éclairées basées sur des insights concrets.',
            features: [
                'Configuration Google Analytics 4 avancée',
                'Google Tag Manager et tracking personnalisé',
                'Tableaux de bord personnalisés (Data Studio)',
                'Analyse du comportement utilisateur',
                'Tracking d\'événements et conversions',
                'Segmentation d\'audience avancée',
                'Rapports automatisés',
                'Recommandations actionnables'
            ],
            technologies: ['Google Analytics 4', 'Google Tag Manager', 'Looker Studio', 'BigQuery', 'Hotjar'],
            process: [
                'Audit de la configuration actuelle',
                'Définition des KPIs et objectifs',
                'Mise en place du tracking',
                'Configuration des tableaux de bord',
                'Formation à l\'utilisation',
                'Analyse mensuelle des données',
                'Recommandations d\'optimisation'
            ]
        },
        consulting: {
            title: 'Consulting Digital',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>`,
            description: 'Accompagnement stratégique et conseil expert pour votre transformation digitale et croissance en ligne.',
            features: [
                'Audit digital complet (site, présence en ligne)',
                'Stratégie digitale sur mesure',
                'Roadmap de transformation digitale',
                'Conseil en architecture technique',
                'Optimisation des processus business',
                'Formation des équipes',
                'Accompagnement au changement',
                'Veille technologique et recommandations'
            ],
            technologies: ['Outils d\'audit variés', 'Frameworks stratégiques', 'Outils de gestion de projet'],
            process: [
                'Audit initial approfondi',
                'Ateliers de co-création',
                'Définition de la stratégie',
                'Création de la roadmap',
                'Accompagnement à l\'implémentation',
                'Formation des équipes',
                'Suivi et ajustements',
                'Rapports d\'avancement réguliers'
            ]
        }
    };

    window.openServiceModal = function(serviceType) {
        const service = serviceDetails[serviceType];
        if (!service) return;

        let modalContent = `
            <div class="service-icon" style="margin-bottom: 1.5rem;">
                ${service.icon}
            </div>
            <h2 style="font-size: 2rem; margin-bottom: 1rem;">${service.title}</h2>
            <p style="color: var(--color-text-secondary); font-size: 1.125rem; line-height: 1.8; margin-bottom: 2rem;">
                ${service.description}
            </p>

            <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--color-primary);">Ce qui est inclus</h3>
            <ul style="list-style: none; margin-bottom: 2rem; display: grid; gap: 0.75rem;">
                ${service.features.map(feature => `
                    <li style="display: flex; align-items: flex-start; gap: 0.75rem;">
                        <span style="color: var(--color-primary); font-weight: 700; flex-shrink: 0;">✓</span>
                        <span style="color: var(--color-text-secondary);">${feature}</span>
                    </li>
                `).join('')}
            </ul>

            <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--color-primary);">Technologies utilisées</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem;">
                ${service.technologies.map(tech => `
                    <span style="background: rgba(255, 107, 53, 0.1); border: 1px solid rgba(255, 107, 53, 0.3);
                    padding: 0.5rem 1rem; border-radius: 9999px; font-size: 0.875rem; color: var(--color-primary);">
                        ${tech}
                    </span>
                `).join('')}
            </div>

            <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--color-primary);">Notre processus</h3>
            <ol style="list-style: none; margin-bottom: 2rem; display: grid; gap: 0.75rem; counter-reset: step;">
                ${service.process.map((step, index) => `
                    <li style="display: flex; align-items: flex-start; gap: 1rem; counter-increment: step;">
                        <span style="background: var(--color-primary); color: white; width: 32px; height: 32px;
                        border-radius: 50%; display: flex; align-items: center; justify-content: center;
                        font-weight: 700; flex-shrink: 0; font-size: 0.875rem;">
                            ${index + 1}
                        </span>
                        <span style="color: var(--color-text-secondary); padding-top: 0.375rem;">${step}</span>
                    </li>
                `).join('')}
            </ol>

            <div style="background: rgba(255, 107, 53, 0.1); border: 1px solid rgba(255, 107, 53, 0.3);
            border-radius: 1rem; padding: 1.5rem; text-align: center;">
                <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">
                    Prêt à démarrer votre projet ?
                </p>
                <button onclick="document.getElementById('contact').scrollIntoView({behavior: 'smooth'}); closeServiceModal();"
                class="btn btn-primary">
                    Demander un devis gratuit
                </button>
            </div>
        `;

        modalBody.innerHTML = modalContent;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeServiceModal = function() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeServiceModal);

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeServiceModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeServiceModal();
        }
    });
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .value-item, .contact-method');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });

    const counters = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                counters.forEach(counter => {
                    const target = counter.textContent.replace(/\D/g, '');
                    const suffix = counter.textContent.replace(/[0-9]/g, '');
                    let current = 0;
                    const increment = target / 50;

                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.ceil(current) + suffix;
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target + suffix;
                        }
                    };

                    updateCounter();
                });
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
}

function initFormValidation() {
    const form = document.querySelector('.contact-form');

    if (!form) return;

    const inputs = form.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });

    form.addEventListener('submit', function(e) {
        let isValid = true;

        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) {
            e.preventDefault();
        }
    });
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    if (field.hasAttribute('required') && value === '') {
        isValid = false;
        errorMessage = 'Ce champ est requis';
    } else if (field.type === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Email invalide';
        }
    } else if (field.type === 'tel' && value !== '') {
        const phoneRegex = /^[0-9\s\-\+\(\)]+$/;
        if (!phoneRegex.test(value) || value.replace(/\D/g, '').length < 10) {
            isValid = false;
            errorMessage = 'Numéro de téléphone invalide';
        }
    }

    const formGroup = field.closest('.form-group');
    const existingError = formGroup.querySelector('.error-message');

    if (existingError) {
        existingError.remove();
    }

    if (!isValid) {
        field.classList.add('error');
        field.style.borderColor = 'var(--color-error)';

        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = errorMessage;
        errorDiv.style.color = 'var(--color-error)';
        errorDiv.style.fontSize = 'var(--font-size-sm)';
        errorDiv.style.marginTop = '0.25rem';
        formGroup.appendChild(errorDiv);
    } else {
        field.classList.remove('error');
        field.style.borderColor = '';
    }

    return isValid;
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});