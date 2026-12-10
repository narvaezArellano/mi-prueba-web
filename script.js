document.addEventListener('DOMContentLoaded', () => {
  // 1. Año actual en el footer
  document.getElementById('currentYear').textContent = new Date().getFullYear();

  // 2. Menú móvil
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // 3. Efecto de escritura dinámica en el Hero
  const phrases = [
    'Soluciones Informáticas Empresariales',
    'Arquitectura de Software Escalable',
    'Optimización de Bases de Datos',
    'Integración y Alta Disponibilidad'
  ];
  const typedElement = document.getElementById('typedText');
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
      typedElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 35 : 65;

    if (!isDeleting && charIndex === currentPhrase.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 400;
    }

    setTimeout(typeLoop, speed);
  }
  typeLoop();

  // 4. Animación de aparición al hacer scroll (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.classList.contains('metrics-bar')) {
          animateMetrics();
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  // 5. Contadores animados de métricas
  let metricsAnimated = false;
  function animateMetrics() {
    if (metricsAnimated) return;
    metricsAnimated = true;

    const counters = document.querySelectorAll('.metric-value');
    counters.forEach(counter => {
      const target = parseFloat(counter.dataset.target);
      const isDecimal = !Number.isInteger(target);
      const duration = 1200;
      const startTime = performance.now();

      function update(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const current = progress * target;
        counter.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          counter.textContent = isDecimal ? target.toFixed(1) : target;
        }
      }
      requestAnimationFrame(update);
    });
  }

  // 6. Filtro interactivo de proyectos
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 7. Botón para copiar correo electrónico
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyFeedback = document.getElementById('copyFeedback');

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = 'Correo copiado al portapapeles: ' + email;
    } catch {
      copyFeedback.textContent = 'Correo de contacto: ' + email;
    }
    setTimeout(() => {
      copyFeedback.textContent = '';
    }, 4000);
  });
});
