<template>
  <div>
    <h1>Connexion</h1>
    <!-- Büyük kapak resmi / Large hero image -->
    <div class="hero"></div>

    <!-- Navigasyon menüsü / Navigation menu -->
    <nav class="menu">
      <!-- Ana sayfa linki / Home link -->
      <router-link to="/">Accueil</router-link>

      <!-- Gıda sayfası linki / Food page link -->
      <router-link to="/alimentation">Alimentation</router-link>

      <!-- Kıyafet sayfası linki / Clothing page link -->
      <router-link to="/vetements">Vêtements</router-link>

      <!-- Sepet sayfası linki / Cart page link -->
      <router-link to="/panier">Panier</router-link>

      <router-link to="/Register">Enregistrement</router-link>
    </nav>

    <!-- Sayfa içeriğinin gösterildiği alan / Page content display area -->
    <router-view />
  </div>
</template>

<style>
/* 🌌 GENEL STİL / GLOBAL STYLE */
body {
  margin: 0;
  font-family: 'Segoe UI', Roboto, Arial, sans-serif;
  color: #ffffff;

  /* 🌠 PREMIUM ARKA PLAN / PREMIUM BACKGROUND */
  background-image: url("https://images.unsplash.com/photo-1556742400-b5b7c5121f7a");
  background-size: cover; /* 📏 resmi kapla / cover image */
  background-position: center; /* 🎯 ortala / center image */
  background-attachment: fixed; /* 📌 sabit arka plan / fixed background */
}

/* 🌑 KARARTMA KATMANI / DARK OVERLAY */
body::before {
  content: "";
  position: fixed;
  inset: 0;

  background: rgba(5, 10, 25, 0.75); /* 🌙 koyu filtre / dark filter */
  z-index: -1;
}

/* 🌄 HERO ALANI / HERO SECTION */
.hero {
  width: 100%;
  height: 420px;

  background-image: url('https://as2.ftcdn.net/v2/jpg/17/38/02/27/1000_F_1738022738_cg1BEXrqnm3wExdUojgNU3DSjHOJbP3E.jpg');
  background-size: cover;
  background-position: center;

  position: relative; /* 📌 overlay için / for overlay */
}

/* 🌑 HERO ÜSTÜ KARARTMA / HERO OVERLAY */
.hero::after {
  content: "";
  position: absolute;
  inset: 0;

  background: rgba(0, 0, 0, 0.5); /* 🌙 dark layer / koyu katman */
}

/* 📌 MENÜ / NAVIGATION BAR */
.menu {
  display: flex;
  justify-content: center; /* 📍 ortala / center */
  gap: 18px;

  padding: 15px;

  background: rgba(10, 15, 35, 0.85); /* 🌌 cam efekti / glass effect */
  backdrop-filter: blur(12px);

  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

/* 🔗 LİNKLER / LINKS */
.menu a {
  color: #cbd5ff; /* 🔵 açık mavi / light blue */
  text-decoration: none;

  padding: 10px 14px;
  border-radius: 10px;

  transition: 0.3s; /* ⚡ yumuşak geçiş / smooth transition */
}

/* 🖱️ HOVER EFEKTİ / HOVER EFFECT */
.menu a:hover {
  background: rgba(120, 140, 255, 0.2);
  transform: translateY(-2px); /* ⬆️ hover lift / yukarı hareket */
}

/* ✅ AKTİF SAYFA / ACTIVE ROUTE */
.menu a.router-link-active {
  background: linear-gradient(135deg, #3b5bff, #6c7bff);
  color: white;
  box-shadow: 0 4px 15px rgba(59, 91, 255, 0.4);
}

/* 🧱 ANA KAPSAYICI / MAIN CONTAINER */
.container {
  max-width: 1200px;
  margin: 40px auto;
  padding: 20px;
}

/* 🧾 ÜRÜN KARTI / PRODUCT CARD */
.card {
  background: rgba(255, 255, 255, 0.06); /* 🌙 şeffaf kart / transparent card */
  backdrop-filter: blur(10px);

  border: 1px solid rgba(255, 255, 255, 0.1);

  border-radius: 15px;
  padding: 15px;

  text-align: center;

  transition: 0.3s; /* ⚡ smooth animation */
}

/* 🖱️ KART HOVER / CARD HOVER */
.card:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.1);
}

/* 📦 GRID DÜZENİ / GRID LAYOUT */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 20px;

  padding: 20px;
}

/* 📱 MOBİL UYUMLU / RESPONSIVE */
@media (max-width: 768px) {
  .menu {
    flex-wrap: wrap; /* 🔁 satır kaydır / wrap items */
    gap: 10px;
  }

  .hero {
    height: 250px;
  }

  .container {
    padding: 10px;
  }
}
</style>