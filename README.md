<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CHILONZOR CUP 2026 — Maktab Futbol Turniri</title>
  <link rel="stylesheet" href="style.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
</head>
<body>

  <!-- Yuqori qism (Navbar) -->
  <header class="navbar">
    <div class="logo">⚽ <span>CHILONZOR</span> CUP</div>
    <nav>
      <a href="#malumot">Ma'lumot</a>
      <a href="#statistika">Turnir haqida</a>
      <button class="nav-btn open-modal-btn">Ro'yxatdan o'tish</button>
    </nav>
  </header>

  <!-- Asosiy ekran (Hero Section) -->
  <main>
    <section class="hero">
      <div class="hero-glow"></div>
      <div class="hero-particles" id="heroParticles" aria-hidden="true"></div>
      <div class="hero-content">
        <div class="badge">🔥 Maktab Futbol Turniri 2026</div>
        <h1 class="main-title">
          O'Z KUCHINGNI <br>
          <span class="highlight">MAYDONDA</span> ISBOTLA!
        </h1>
        <p class="subtitle">
          Maktabimizning eng kuchli jamoalari bitta kubok uchun kurashadi. Tezlik, mahorat va haqiqiy jamoaviy ruh — hammasini biz bilan his qil!
        </p>

        <div class="hero-actions">
          <button class="cta-btn confetti-trigger open-modal-btn">comandaga qoshiling</button>
          <a href="#malumot" class="secondary-btn">Batafsil ma'lumot ↓</a>
        </div>
      </div>
    </section>

    <!-- Statistika qatori -->
    <section id="statistika" class="stats-bar">
      <div class="stats-grid">
        <div class="stat-item">
          <span class="stat-num">16</span>
          <span class="stat-label">Jamoa</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">40×20</span>
          <span class="stat-label">Maydon (m)</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">5+1</span>
          <span class="stat-label">Format</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">🏆</span>
          <span class="stat-label">Bosh kubok</span>
        </div>
      </div>
    </section>

    <!-- 3 ta karta bo'limi -->
    <section id="malumot" class="cards-section">
      <div class="section-header">
        <h2>TURNIR <span class="highlight">TAFSILOTLARI</span></h2>
        <p>O'yinga tayyor bo'lishingiz uchun kerak bo'ladigan barcha muhim ma'lumotlar</p>
      </div>

      <div class="cards-container">
        
        <!-- 1-karta: Joy -->
        <div class="card tilt-card">
          <div class="card-spotlight"></div>
          <div class="card-content">
            <div class="card-icon">📍</div>
            <h3>Joy</h3>
            <p class="card-main-text">Chilonzor tumani, maktab sport majmuasi</p>
            <p class="card-desc">Boshlanishi: 25-dekabr, soat 09:00. Tomoshabinlar va muxlislar uchun kirish bepul.</p>
          </div>
        </div>

        <!-- 2-karta: Stadion -->
        <div class="card tilt-card">
          <div class="card-spotlight"></div>
          <div class="card-content">
            <div class="card-icon">🏟️</div>
            <h3>Stadion</h3>
            <p class="card-main-text">Yangi avlod sun'iy qoplamali maydon</p>
            <p class="card-desc">O'lchami 40×20 m, yorug'lik tizimi, kiyinish xonalari va muxlislar uchun qulay o'rindiqlar mavjud.</p>
          </div>
        </div>

        <!-- 3-karta: To'p -->
        <div class="card tilt-card">
          <div class="card-spotlight"></div>
          <div class="card-content">
            <div class="card-icon">⚽</div>
            <h3>To'p</h3>
            <p class="card-main-text">Rasmiy FIFA Quality Pro to'plari</p>
            <p class="card-desc">O'yinlar 5-o'lchamli, yuqori nazorat va aniq zarba berishga mo'ljallangan professional to'plarda o'tkaziladi.</p>
          </div>
        </div>

      </div>
    </section>

    <!-- Pastki chaqiruv bo'limi -->
    <section id="qoshilish" class="join-banner">
      <h2>Jamoangni yig' va g'alabaga intil!</h2>
      <p>Ro'yxatdan o'tish uchun jismoniy tarbiya o'qituvchisiga yoki sardorlarga murojaat qiling.</p>
      <button class="cta-btn dark-btn confetti-trigger open-modal-btn">
        comandaga qoshiling
      </button>
    </section>
  </main>

  <footer class="footer">
    <p>&copy; 2026 Maktab Futbol Turniri. Barcha huquqlar himoyalangan.</p>
  </footer>

  <!-- Ro'yxatdan o'tish Modal oynasi -->
  <div class="modal-overlay" id="registerModal" aria-hidden="true">
    <div class="modal">
      <button class="modal-close" id="closeModal" aria-label="Yopish">&times;</button>
      <h3>Jamoani ro'yxatdan o'tkazish</h3>
      <p>Ma'lumotlaringizni qoldiring, sardorlarimiz siz bilan bog'lanishadi.</p>
      <form id="registerForm">
        <div class="form-group">
          <label for="teamName">Jamoa nomi</label>
          <input type="text" id="teamName" placeholder="Masalan: 9-A Tigers" required>
        </div>
        <div class="form-group">
          <label for="captainName">Sardor ismi</label>
          <input type="text" id="captainName" placeholder="Ism familiyangiz" required>
        </div>
        <div class="form-group">
          <label for="phone">Telefon raqam</label>
          <input type="tel" id="phone" placeholder="+998 90 123 45 67" required>
        </div>
        <button type="submit" class="cta-btn modal-submit">Ariza yuborish</button>
      </form>
      <div class="form-success" id="formSuccess">
        <span>🎉</span>
        <h4>Tabriklaymiz!</h4>
        <p id="successMsg">Jamoangiz muvaffaqiyatli ro'yxatga olindi.</p>
      </div>
    </div>
  </div>

  <script src="script.js"></script>
</body>
</html>
