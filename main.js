document.addEventListener('DOMContentLoaded', function() {
    
    // === MENÚ MÓVIL ===
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        if (navLinks.style.display === 'flex') {
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.flexDirection = 'column';
            navLinks.style.background = 'var(--light)';
            navLinks.style.padding = '2rem';
            navLinks.style.boxShadow = 'var(--shadow-lg)';
        }
    });
    
    // === SCROLL SUAVE ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Cerrar menú móvil
                if (window.innerWidth <= 968) {
                    navLinks.style.display = 'none';
                }
            }
        });
    });
    
    // === ANIMACIÓN AL SCROLL ===
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observar elementos
    document.querySelectorAll('.service-card, .step, .testimonial-card, .feature-item').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    // === FORMULARIO DE CONTACTO ===
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            nombre: document.getElementById('nombre').value,
            telefono: document.getElementById('telefono').value,
            email: document.getElementById('email').value,
            servicio: document.getElementById('servicio').value,
            mensaje: document.getElementById('mensaje').value,
            esUrgencia: document.getElementById('esUrgencia').checked
        };
        
        // Simular envío
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            let mensaje = '¡Solicitud enviada con éxito! ';
            if (formData.esUrgencia) {
                mensaje += 'Un especialista te contactará en los próximos 5 minutos.';
            } else {
                mensaje += 'Te contactaremos en menos de 15 minutos.';
            }
            
            alert(mensaje);
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
    
    // === EFECTO DE NÚMEROS CONTADORES ===
    const statNumbers = document.querySelectorAll('.stat-box .number');
    
    const animateNumber = (element) => {
        const final = element.textContent;
        const isPercentage = final.includes('%');
        const hasPlus = final.includes('+');
        const hasText = final.includes('min');
        
        let numericValue = parseInt(final.replace(/\D/g, ''));
        let current = 0;
        const increment = numericValue / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
                element.textContent = final;
                clearInterval(timer);
            } else {
                let display = Math.floor(current);
                if (hasPlus) display += '+';
                if (isPercentage) display += '%';
                if (hasText) display = display + 'min';
                if (final.includes(',')) display = display.toLocaleString();
                element.textContent = display;
            }
        }, 30);
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target.querySelector('.number');
                if (number) animateNumber(number);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-box').forEach(stat => {
        statsObserver.observe(stat);
    });
    
    // === HEADER SCROLL EFFECT ===
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        }
        
        lastScroll = currentScroll;
    });
    
    // === VALIDACIÓN DE TELÉFONO ===
    const telefonoInput = document.getElementById('telefono');
    telefonoInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) value = value.slice(0, 10);
        
        // Formato: (555) 123-4567
        if (value.length >= 6) {
            value = `(${value.slice(0,3)}) ${value.slice(3,6)}-${value.slice(6)}`;
        } else if (value.length >= 3) {
            value = `(${value.slice(0,3)}) ${value.slice(3)}`;
        }
        
        e.target.value = value;
    });
    
    console.log('🔧 HydroPro Plomería - Sitio cargado correctamente');
});