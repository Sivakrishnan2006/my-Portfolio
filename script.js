/**
 * Sivakrishnan S - Portfolio Script
 * Pure Vanilla JavaScript implementing typing, interactive particle canvas,
 * project modal drawers, scroll animation triggers, and contact form handling.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. DYNAMIC NAVIGATION BAR STICKY & ACTIVE LINKS
    // ==========================================================================
    const navbar = document.getElementById('myNavbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky nav transition
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link toggling on scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initial execution on load

    // ==========================================================================
    // 2. MOBILE NAVIGATION DRAWER
    // ==========================================================================
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinksMenu = document.getElementById('navLinks');

    if (mobileToggle && navLinksMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navLinksMenu.classList.toggle('active');
        });

        // Close menu when navigation links are clicked
        navLinksMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('open');
                navLinksMenu.classList.remove('active');
            });
        });
    }

    // ==========================================================================
    // 3. TYPING EFFECT FOR HERO SUBTITLE
    // ==========================================================================
    const typingSpan = document.querySelector('.typing-text');
    const roles = [
        "Computer Science and Engineering"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeEffect = () => {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Speed up when deleting
        } else {
            typingSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 2000; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(typeEffect, typingSpeed);
    };

    if (typingSpan) {
        typeEffect();
    }

    // ==========================================================================
    // 4. INTERACTIVE GOLD CANVAS PARTICLES
    // ==========================================================================
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas?.getContext('2d');

    if (canvas && ctx) {
        let particlesArray = [];
        let mouse = {
            x: null,
            y: null,
            radius: 120
        };

        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        setCanvasSize();
        window.addEventListener('resize', setCanvasSize);

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });

        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                // Slower velocities for custom background flow
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.4 - 0.2;
                this.baseAlpha = Math.random() * 0.2 + 0.15;
                this.alpha = this.baseAlpha;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Handle boundary collisions
                if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
                if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;

                // Mouse interaction / push effect
                if (mouse.x != null && mouse.y != null) {
                    let dx = this.x - mouse.x;
                    let dy = this.y - mouse.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        const forceDirectionX = dx / distance;
                        const forceDirectionY = dy / distance;
                        const maxForce = 0.5;
                        const force = (mouse.radius - distance) / mouse.radius;
                        this.x += forceDirectionX * force * maxForce * 5;
                        this.y += forceDirectionY * force * maxForce * 5;
                        this.alpha = 0.6; // Light up near cursor
                    } else {
                        if (this.alpha > this.baseAlpha) this.alpha -= 0.01;
                    }
                } else {
                    if (this.alpha > this.baseAlpha) this.alpha -= 0.01;
                }
            }

            draw() {
                // Gold particles HSL(45, 65%, 52%)
                ctx.fillStyle = `rgba(212, 175, 55, ${this.alpha})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.closePath();
                ctx.fill();
            }
        }

        const initParticles = () => {
            particlesArray = [];
            // Control amount depending on screen size
            const count = Math.floor((canvas.width * canvas.height) / 13000);
            for (let i = 0; i < Math.min(count, 100); i++) {
                particlesArray.push(new Particle());
            }
        };

        const drawLines = () => {
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a + 1; b < particlesArray.length; b++) {
                    let dx = particlesArray[a].x - particlesArray[b].x;
                    let dy = particlesArray[a].y - particlesArray[b].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        // Dynamic opacity based on distance
                        let opacity = (100 - distance) / 100 * 0.07;
                        ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                        ctx.closePath();
                    }
                }
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particlesArray.forEach(p => {
                p.update();
                p.draw();
            });
            drawLines();
            requestAnimationFrame(animate);
        };

        initParticles();
        animate();

        window.addEventListener('resize', initParticles);
    }

    // ==========================================================================
    // 5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const skillBars = document.querySelectorAll('.skill-bar-inner');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it is the skills section, animate the progress bars
                if (entry.target.id === 'skills') {
                    skillBars.forEach(bar => {
                        const widthVal = bar.getAttribute('data-progress');
                        bar.style.width = widthVal;
                    });
                }
                
                // Once triggered, stop observing this element
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================================================
    // 6. PROJECTS DETAILED POPUP MODAL DATA & EVENT HANDLER
    // ==========================================================================
    const projectDetails = {
        'ai-academic': {
            title: 'AI Academic Assistant',
            category: 'Artificial Intelligence',
            description: 'Developed a robust Agentic AI-powered academic assistant system utilizing Google Colab, Hugging Face API pipelines, and Python. The program facilitates content analysis, intelligent RAG execution, and automated summarizations for academic study flows.',
            features: [
                'Engineered NLP-based query routing using open LLMs to understand complex queries.',
                'Integrated Retrieval-Augmented Generation (RAG) chains for hyper-accurate workspace search.',
                'Provides personalized academic curriculum synthesis based on scanned documents.',
                'Deployed RAG workflows directly processing textbooks, notes, and study syllabuses.'
            ],
            tags: ['Python', 'Google Colab', 'Hugging Face APIs', 'RAG Chain', 'LLM Integration', 'NLP']
        },
        'medical-analysis': {
            title: 'Medical Prescription Analysis',
            category: 'Full-Stack AI Integration',
            description: 'Built a full-stack digital web portal integrating deep analytical pipelines. The application processes doctor prescription forms to guide patients, alert pharmacists, and flag potential dosage anomalies.',
            features: [
                'Created detailed mapping systems matching prescription details with medical guidelines.',
                'Includes smart checking criteria alerting on harmful multi-drug interactions.',
                'Analyzes structural data formats to detect potential omissions or dosage warnings.',
                'Designed clean, responsive interfaces built using modular HTML/CSS/JS frontend wrappers.'
            ],
            tags: ['Full-Stack', 'Artificial Intelligence', 'NLP', 'Web Application', 'Drug Safety Systems']
        },
        'trading-dashboard': {
            title: 'Trading Export & Import Dashboard',
            category: 'Data Analysis (Power BI)',
            description: 'Constructed an interactive corporate executive-level Power BI reporting platform mapping export and import trading margins, transactional volumes, and territorial product sales vectors.',
            features: [
                'Engineered ETL pipelines within Power Query to ingest, clean, and map disorganized raw trade values.',
                'Constructed interactive spatial maps, trending graphs, and time-slice filtering capabilities.',
                'Analyzed Key Performance Indicators (KPIs) like net profit percentages, quantities shipped, and region growth.',
                'Enabled executives to identify profitable export categories, optimizing trade route decisions.'
            ],
            tags: ['Power BI', 'Power Query', 'ETL Data Pipeline', 'KPI Tracking', 'Data Analytics', 'Trading Dashboards']
        }
    };

    const modal = document.getElementById('projectModal');
    const modalContent = document.getElementById('modalContent');
    const modalClose = document.getElementById('modalCloseBtn');
    const projectCards = document.querySelectorAll('.project-card');

    const openModal = (projectId) => {
        const data = projectDetails[projectId];
        if (!data || !modalContent) return;

        // Construct modal inner markup
        let featuresHTML = data.features.map(f => `<li>${f}</li>`).join('');
        let tagsHTML = data.tags.map(t => `<span class="tag">${t}</span>`).join('');

        modalContent.innerHTML = `
            <span class="project-detail-cat">${data.category}</span>
            <h3>${data.title}</h3>
            <p>${data.description}</p>
            <h4>Key Contributions & Features</h4>
            <ul>
                ${featuresHTML}
            </ul>
            <div class="modal-detail-tags">
                ${tagsHTML}
            </div>
        `;

        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    };

    const closeModal = () => {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto'; // Re-enable scroll
    };

    projectCards.forEach(card => {
        const btn = card.querySelector('.open-modal-btn');
        const projectId = card.getAttribute('data-project');
        
        if (btn && projectId) {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openModal(projectId);
            });
        }
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // ==========================================================================
    // 7. CONTACT FORM SUBMISSION HANDLER & FRONTEND FEEDBACK
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    const formSubmitBtn = document.getElementById('formSubmitBtn');

    if (contactForm && formFeedback && formSubmitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Visual loading state
            formSubmitBtn.disabled = true;
            formSubmitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
            formFeedback.className = 'form-feedback';
            formFeedback.textContent = '';

            // Simulate form submission API delay
            setTimeout(() => {
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                
                if (name && email) {
                    formFeedback.classList.add('success');
                    formFeedback.textContent = `Thank you, ${name}! Your message has been sent successfully. Sivakrishnan will get back to you shortly.`;
                    
                    // Reset fields
                    contactForm.reset();
                } else {
                    formFeedback.classList.add('error');
                    formFeedback.textContent = 'Oops! Please fill in all the required fields correctly.';
                }

                // Restore button state
                formSubmitBtn.disabled = false;
                formSubmitBtn.innerHTML = `<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>`;
            }, 1200);
        });
    }
});
