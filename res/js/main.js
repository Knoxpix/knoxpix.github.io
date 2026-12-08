/* ============================================
   PITUPHONG YAVIRACH — CYBERPUNK PORTFOLIO JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---- MATRIX RAIN ----
    const canvas = document.getElementById('matrix-rain');

    if (!reduceMotion) {
        const ctx = canvas.getContext('2d');

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>/{}[];=+-*&^%$#@!';
        const fontSize = 14;
        let columns = Math.floor(canvas.width / fontSize);
        let drops = Array(columns).fill(1);

        function drawMatrix() {
            ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#00f0ff';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillStyle = Math.random() > 0.95 ? '#00ff88' : '#00f0ff';
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        setInterval(drawMatrix, 50);

        window.addEventListener('resize', () => {
            columns = Math.floor(canvas.width / fontSize);
            drops = Array(columns).fill(1);
        });
    }

    // ---- TYPEWRITER EFFECT ----
    const typeEl = document.getElementById('typewriter');
    const phrases = [
        'whoami → Pituphong Yavirach',
        'role → Head of R&D @ SIAM AI',
        'mission → Secure AI Infrastructure',
        'specialty → Cybersecurity + AI',
        'certs → ISC2 CC | CPTE | NVIDIA',
        'experience → 20+ years protecting the digital world',
        'fun_fact → Anime otaku 🎌 Night owl 🌙 All-genre music 🎵',
    ];

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeSpeed = 70;

    function typeWriter() {
        const current = phrases[phraseIdx];

        if (isDeleting) {
            typeEl.textContent = current.substring(0, charIdx - 1);
            charIdx--;
            typeSpeed = 35;
        } else {
            typeEl.textContent = current.substring(0, charIdx + 1);
            charIdx++;
            typeSpeed = 70;
        }

        if (!isDeleting && charIdx === current.length) {
            typeSpeed = 2500;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            typeSpeed = 400;
        }

        setTimeout(typeWriter, typeSpeed);
    }

    if (reduceMotion) {
        typeEl.textContent = phrases[0];
    } else {
        typeWriter();
    }

    // ---- NAVIGATION ----
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const navLinkEls = document.querySelectorAll('.nav-link');

    // Sticky nav
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        const isOpen = navToggle.classList.toggle('open');
        navLinks.classList.toggle('open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close mobile nav on link click
    navLinkEls.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('open');
            navLinks.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('.section, .hero');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinkEls.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    });

    // ---- SCROLL REVEAL ----
    const revealElements = document.querySelectorAll(
        '.about-grid, .timeline-item, .skill-category, .cert-card, .contact-grid'
    );

    if (reduceMotion) {
        revealElements.forEach(el => el.classList.add('visible'));
    } else {
        revealElements.forEach(el => el.classList.add('reveal'));

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // ---- SKILL BAR ANIMATION ----
    const skillFills = document.querySelectorAll('.skill-fill');

    if (reduceMotion) {
        skillFills.forEach(fill => { fill.style.width = fill.getAttribute('data-width') + '%'; });
    } else {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.getAttribute('data-width');
                    entry.target.style.width = width + '%';
                }
            });
        }, { threshold: 0.5 });

        skillFills.forEach(fill => skillObserver.observe(fill));
    }

    // ---- STAT COUNTER ANIMATION ----
    const statNums = document.querySelectorAll('.stat-num');

    if (reduceMotion) {
        statNums.forEach(el => { el.textContent = el.getAttribute('data-count'); });
    } else {
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-count'));
                    animateCounter(el, target);
                    statObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        statNums.forEach(num => statObserver.observe(num));
    }

    function animateCounter(el, target) {
        let current = 0;
        const increment = Math.max(1, Math.floor(target / 60));
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = current;
        }, 25);
    }

    // ---- CERTIFICATION FILTER ----
    const filterBtns = document.querySelectorAll('.cert-filter-btn');
    const certCards = document.querySelectorAll('.cert-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            certCards.forEach(card => {
                const categories = card.getAttribute('data-cat');
                if (filter === 'all' || categories.includes(filter)) {
                    card.classList.remove('hidden');
                    card.style.animation = reduceMotion ? '' : 'fadeInUp 0.4s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ---- FOOTER YEAR ----
    document.getElementById('year').textContent = new Date().getFullYear();

    // ---- SMOOTH SCROLL ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
            }
        });
    });

});

// ---- FADE IN UP ANIMATION for cert filter ----
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(15px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);
