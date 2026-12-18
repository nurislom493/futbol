const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Hero orqasida suzib yuruvchi 20 ta oq, yarim shaffof nuqta
if (!prefersReducedMotion) {
  const particlesContainer = document.getElementById('heroParticles');
  if (particlesContainer) {
    const dotCount = 20;

    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement('span');
      dot.className = 'hero-dot';

      const size = 3 + Math.random() * 5; // 3px - 8px
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const dx = (Math.random() - 0.5) * 60;
      const dy = -15 - Math.random() * 45;
      const duration = 6 + Math.random() * 8; // 6s - 14s
      const delay = -Math.random() * 10;

      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${left}%`;
      dot.style.top = `${top}%`;
      dot.style.setProperty('--dx', `${dx}px`);
      dot.style.setProperty('--dy', `${dy}px`);
      dot.style.setProperty('--dur', `${duration}s`);
      dot.style.setProperty('--delay', `${delay}s`);

      particlesContainer.appendChild(dot);
    }
  }
}

// 2. Modal oyna (Ro'yxatdan o'tish)
const modal = document.getElementById('registerModal');
const openModalBtns = document.querySelectorAll('.open-modal-btn');
const closeModalBtn = document.getElementById('closeModal');
const registerForm = document.getElementById('registerForm');
const formSuccess = document.getElementById('formSuccess');
const successMsg = document.getElementById('successMsg');

function openModal() {
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  setTimeout(() => {
    registerForm.style.display = 'block';
    formSuccess.style.display = 'none';
    registerForm.reset();
  }, 300);
}

openModalBtns.forEach((btn) => btn.addEventListener('click', openModal));
closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const teamName = document.getElementById('teamName').value.trim();
  successMsg.textContent = `"${teamName}" jamoasi muvaffaqiyatli ro'yxatga olindi. Tez orada siz bilan bog'lanamiz!`;
  registerForm.style.display = 'none';
  formSuccess.style.display = 'block';

  if (!prefersReducedMotion) {
    launchConfetti(window.innerWidth / 2, window.innerHeight / 2);
  }
});

// 3. 3D Egilish (Tilt) + Nur (Spotlight) + Konfetti effektlari
const colors = ['#ff6b00', '#ff8c1a', '#cc5200', '#ffffff'];

function launchConfetti(originX, originY) {
  const count = 55;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';

    const color = colors[Math.floor(Math.random() * colors.length)];
    const angle = Math.random() * Math.PI * 2;
    const velocity = 130 + Math.random() * 260;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity + 190;
    const rot = (Math.random() * 720 - 360) + 'deg';

    piece.style.backgroundColor = color;
    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.width = `${6 + Math.random() * 6}px`;
    piece.style.height = `${10 + Math.random() * 8}px`;
    piece.style.setProperty('--tx', `${tx}px`);
    piece.style.setProperty('--ty', `${ty}px`);
    piece.style.setProperty('--rot', rot);

    document.body.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 2000);
  }
}

if (!prefersReducedMotion) {
  // Kartalar uchun 3D egilish va spotlight
  const cards = document.querySelectorAll('.tilt-card');
  const maxTilt = 12;

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Spotlight pozitsiyasi
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // 3D egilish
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });

  // Asosiy tugmalar bosilganda konfetti
  document.querySelectorAll('.confetti-trigger').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX || rect.left + rect.width / 2;
      const y = e.clientY || rect.top + rect.height / 2;
      launchConfetti(x, y);
    });
  });
}
