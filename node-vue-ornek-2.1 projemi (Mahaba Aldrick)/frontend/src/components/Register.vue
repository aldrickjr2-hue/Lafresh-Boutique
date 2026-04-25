<template> 
<div> 
  <h1>Formulaire d'enregistrement</h1> 
  <form @submit.prevent="soumettre"> <input v-model.trim="nom" placeholder="Nom" required>
   <input type="password" v-model.trim="motdepasse" placeholder="Mot de passe"> 
   <input type="email" v-model.trim="email" placeholder="Email"> 
   <button type="submit">S'inscrire</button> 
   <p :class="message.includes('✅') ? 'success' : 'error'"> {{ message }} </p> 
   </form> 
   </div> 
   </template>
<script>
export default {
  data() {
    return {
      nom: "",          // 🇹🇷 Kullanıcı adı / 🇬🇧 Username
      motdepasse: "",  // 🇹🇷 Şifre / 🇬🇧 Password
      email: "",       // 🇹🇷 Email adresi / 🇬🇧 Email address
      message: "",     // 🇹🇷 Kullanıcıya gösterilen mesaj / 🇬🇧 Message shown to user
      loading: false   // 🇹🇷 Yükleniyor durumu / 🇬🇧 Loading state
    };
  },

  methods: {
    // 🇹🇷 İsim kontrolü (en az 3 karakter)
    // 🇬🇧 Name validation (at least 3 characters)
    checkNom() {
      return this.nom.trim().length > 2;
    },

    // 🇹🇷 Email format kontrolü
    // 🇬🇧 Email format validation
    checkEmail() {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(this.email);
    },

    // 🇹🇷 Şifre kontrolü (en az 6 karakter)
    // 🇬🇧 Password validation (minimum 6 characters)
    motDePasseControl() {
      return this.motdepasse.length >= 6;
    },

    // 🇹🇷 Form gönderme fonksiyonu
    // 🇬🇧 Form submit function
    async soumettre() {
      // 🇹🇷 İsim hatalıysa
      // 🇬🇧 If name is invalid
      if (!this.checkNom()) {
        this.message = "❌ Nom invalide";
        return;
      }

      // 🇹🇷 Email hatalıysa
      // 🇬🇧 If email is invalid
      if (!this.checkEmail()) {
        this.message = "❌ Email invalide";
        return;
      }

      // 🇹🇷 Şifre hatalıysa
      // 🇬🇧 If password is invalid
      if (!this.motDePasseControl()) {
        this.message = "❌ Mot de passe trop court";
        return;
      }

      // 🇹🇷 API çağrısı yapılır
      // 🇬🇧 Call API
      await this.register();
    },

    // 🇹🇷 Kullanıcıyı backend'e gönderme
    // 🇬🇧 Send user data to backend
    async register() {
      this.loading = true;

      try {
        const response = await fetch("http://localhost:3000/api/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nom: this.nom.trim(),            // 🇹🇷 İsim temizlenir / 🇬🇧 Trimmed name
            motdepasse: this.motdepasse,     // 🇹🇷 Şifre / 🇬🇧 Password
            email: this.email.trim()         // 🇹🇷 Email temizlenir / 🇬🇧 Trimmed email
          })
        });

        let data = {};

        try {
          data = await response.json();
        } catch {
          // 🇹🇷 JSON parse hatası / 🇬🇧 JSON parse error
        }

        // 🇹🇷 Hata varsa
        // 🇬🇧 If response is not OK
        if (!response.ok) {
          this.message = "❌ " + (data.erreur || "Erreur inconnue");
          return;
        }

        // 🇹🇷 Başarılı kayıt
        // 🇬🇧 Successful registration
        this.message = "✅ " + data.message;

        // 🇹🇷 Formu temizle
        // 🇬🇧 Reset form
        this.nom = "";
        this.email = "";
        this.motdepasse = "";

      } catch (error) {
        // 🇹🇷 Sunucuya ulaşılamadı
        // 🇬🇧 Cannot reach server
        this.message = "❌ Impossible de contacter le serveur";
      } finally {
        // 🇹🇷 Yükleme bitti
        // 🇬🇧 Loading finished
        this.loading = false;
      }
    }
  }
};
</script>
<style>

div {
  font-family: Arial, sans-serif;
}

/* 📦 Form container */
form {
  max-width: 420px;
  margin: 40px auto;
  padding: 25px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

/* 🧾 Title */
h1 {
  text-align: center;
  color: #2c3e50;
  margin-top: 20px;
}

/* ✏️ Inputs */
input {
  width: 95%;
  padding: 12px 14px;
  margin: 10px 0;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  transition: 0.3s;
}

/* ✨ Focus effect */
input:focus {
  border-color: #42b883;
  outline: none;
  box-shadow: 0 0 6px rgba(66, 184, 131, 0.3);
}

/* 🔘 Button */
button {
  width: 100%;
  padding: 12px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;
  margin-top: 10px;
}

/* 🖱️ Hover button */
button:hover {
  background: #369f6e;
  transform: translateY(-2px);
}

/* 📢 Message */
p {
  text-align: center;
  margin-top: 15px;
  font-weight: bold;
  color: #2c3e50;
}

/* ❌ Error message (optionnel si tu ajoutes classes) */
.error {
  color: red;
}

/* ✅ Success message */
.success {
  color: green;
}
</style>