// ===== БУРГЕР-МЕНЮ (новое) =====
const burgerBtn = document.getElementById('burgerBtn');
const nav = document.querySelector('.nav');

if (burgerBtn && nav) {
  const toggleMenu = () => {
    const isOpen = nav.classList.toggle('open');
    burgerBtn.textContent = isOpen ? '✕' : '☰';
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  burgerBtn.addEventListener('click', toggleMenu);
  
  // Закрытие по клику на ссылку
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      burgerBtn.textContent = '☰';
      document.body.style.overflow = '';
    });
  });
  
  // Закрытие по клику вне меню
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burgerBtn.contains(e.target) && nav.classList.contains('open')) {
      toggleMenu();
    }
  });
}

// ===== ТВОИ FADE-IN АНИМАЦИИ (улучшено) =====
const faders = document.querySelectorAll(".fade-slide, .reveal-left, .reveal-right, .section, .card, .case");

const appearOptions = {
  threshold: 0.2,  // Немного раньше (было 0.25)
  rootMargin: '0px 0px -50px 0px'  // Предзагрузка
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    
    // Добавляем класс для всех типов анимаций
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);  // Одноразово (как было)
  });
}, appearOptions);

faders.forEach(el => appearOnScroll.observe(el));

// ===== RIPPLE-ЭФФЕКТ ДЛЯ КНОПОК (новое — твой стиль) =====
document.querySelectorAll('.ripple').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.classList.add('ripple-circle');
    ripple.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${x}px; top: ${y}px;
    `;
    
    this.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 650);
  });
});

// ===== ТВОИ АНИМАЦИИ КНОПОК (оптимизировано) =====
document.querySelectorAll('.btn, .nav-link, a, button').forEach(btn => {
  // Mouseenter — плавный переход
  btn.addEventListener('mouseenter', () => {
    if (window.matchMedia('(hover: hover)').matches) {  // Только для мыши
      btn.style.transform = 'translateY(-3px) scale(1.03)';
      btn.style.boxShadow = '0 12px 40px rgba(76,201,240,0.15)';
    }
  });

  // Mouseleave — возврат
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.boxShadow = '';
  });

  // Touch устройство — упрощенный эффект
  btn.addEventListener('touchstart', (e) => {
    if (!window.matchMedia('(hover: hover)').matches) {
      btn.style.transform = 'scale(0.98)';
    }
  }, { passive: true });

  btn.addEventListener('touchend', () => {
    btn.style.transform = '';
  }, { passive: true });
});

// ===== PASSIVE SCROLL (оптимизация производительности) =====
let ticking = false;
function updateScroll() {
  ticking = false;
}

document.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateScroll);
    ticking = true;
  }
}, { passive: true });

// ===== ПЛАВНЫЙ СКРОЛЛ (бонус) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  });
});

// ===== REDUCE MOTION (доступность) =====
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('reduce-motion');
}

// ===== END OF FILE =====
