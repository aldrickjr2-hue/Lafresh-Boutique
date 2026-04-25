<template>
  <!-- 🇹🇷 Ana container / 🇬🇧 Main container -->
  <div id="app" style="max-width: 500px; margin: 20px auto; padding: 20px; font-family: Arial; background: #fff; border-radius: 10px;">

    <h2>LaFreshBoutique</h2>

    <h3>Register</h3>

    <input v-model="email" placeholder="Email" />

    <input v-model="motdepasse" type="password" placeholder="Mot de passe" />

    <button @click="Connexion">
      Vérifier Connexion
    </button>

    <p>{{ message }}</p>

  </div>
</template>

<script>
export default {
  name: "App",

  data() {
    return {
      email: "",
      motdepasse: "",
      message: "",
      mode: ""
    };
  },

  methods: {

    // 🇹🇷 Email kontrolü / 🇬🇧 Email validation
    checkEmail() {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(this.email);
    },

    // 🇹🇷 Şifre kontrolü / 🇬🇧 Password validation
    motDePasseControl() {
      return this.motdepasse.length >= 6;
    },

    // 🇹🇷 Giriş kontrolü / 🇬🇧 Login check
    Connexion() {
      const emailValid = this.checkEmail();
      const passwordValid = this.motDePasseControl();

      if (emailValid && passwordValid) {
        this.message = "✅ Email et mot de passe valides";
      } else {
        this.message = "❌ Email ou mot de passe incorrect";
      }
    }
  }
};
</script>

<style scoped>
body {
  background: #f4f6f9;
}
</style>
<style scoped>
/* Sayfa arka planı / Page background */
body {
  background-color: #f4f6f9;
  margin: 0;
}

/* Logo stili / Logo style */
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

/* Logo hover efekti / Logo hover effect */
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

/* Vue logo hover efekti / Vue logo hover effect */
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}

/* Navbar stili / Navbar style */
.navbar {
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 15px;
  background: linear-gradient(135deg, #42b883, #35495e);
  border-radius: 10px;
  margin-bottom: 20px;
}

/* Navbar linkleri / Navbar links */
.navbar a {
  color: white;
  text-decoration: none;
  font-weight: bold;
  padding: 8px 15px;
  border-radius: 6px;
  transition: all 0.3s ease;
}

/* Navbar hover efekti / Navbar hover effect */
.navbar a:hover {
  background-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

/* Aktif link stili / Active link style */
.router-link-active {
  background-color: white;
  color: #35495e;
}
</style>