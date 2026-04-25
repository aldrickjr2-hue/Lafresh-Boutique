// 🇹🇷 Express kütüphanesi / 🇬🇧 Express library
const express = require("express");

// 🇹🇷 CORS middleware / 🇬🇧 CORS middleware
const cors = require("cors");

// 🇹🇷 Dosya sistemi (async) / 🇬🇧 File system (async)
const fs = require("fs").promises;

// 🇹🇷 Şifre hashleme / 🇬🇧 Password hashing
const bcrypt = require("bcrypt");

// 🇹🇷 Kullanıcı dosyası / 🇬🇧 User file
const UTILISATEUR_FILE = "utilisateur.json";

// 🇹🇷 Express uygulaması / 🇬🇧 Express app
const app = express();

app.use(cors());
app.use(express.json());

// 🇹🇷 Ana route / 🇬🇧 Root route
app.get("/", (req, res) => {
  res.send("Hello depuis ton serveur");
});

// 🇹🇷 Boutique endpoint / 🇬🇧 Boutique endpoint
app.get("/boutique", async (req, res) => {
  try {
    const data = await fs.readFile("Boutique.json", "utf-8");
    res.json(JSON.parse(data));
  } catch (error) {
    console.error(error);
    res.status(500).send("Erreur serveur");
  }
});

// 🇹🇷 Kullanıcı kayıt endpoint'i / 🇬🇧 User register endpoint
app.post(("/api/register"), async (req, res) => {
  try {
    const { nom, motdepasse, email } = req.body;

    // 🇹🇷 İsim kontrolü / 🇬🇧 Name validation
    if (!nom || !nom.trim()) {
      return res.status(400).json({ erreur: "Nom vide" });
    }

    // 🇹🇷 Şifre kontrolü / 🇬🇧 Password validation
    if (!motdepasse || motdepasse.length < 3) {
      return res.status(400).json({ erreur: "Mot de passe trop court" });
    }

    // 🇹🇷 Kullanıcıları oku / 🇬🇧 Read users
    let utilisateurs = [];

    try {
      const data = await fs.readFile(UTILISATEUR_FILE, "utf-8");
      utilisateurs = JSON.parse(data);
    } catch {
      // 🇹🇷 Dosya yoksa boş başlat / 🇬🇧 If file doesn't exist, start empty
      utilisateurs = [];
    }

    // 🇹🇷 Kullanıcı var mı kontrol / 🇬🇧 Check if user exists
    const existNom = utilisateurs.find(
      (u) => u.nom === nom.trim()
    );

    if (existNom) {
      return res.status(409).json({ erreur: "Nom déjà utilisé" });
    }

    // 🇹🇷 Şifre hashleme / 🇬🇧 Hash password
    const hashedPassword = await bcrypt.hash(motdepasse, 10);

    // 🇹🇷 Yeni kullanıcı / 🇬🇧 New user
    const nouvelUtilisateur = {
      id: Date.now(),
      nom: nom.trim(),
      motdepasse: hashedPassword,
      email: email || null,
    };

    utilisateurs.push(nouvelUtilisateur);

    // 🇹🇷 Dosyaya yaz / 🇬🇧 Write file
    await fs.writeFile(
      UTILISATEUR_FILE,
      JSON.stringify(utilisateurs, null, 2)
    );

    // 🇹🇷 Başarılı cevap / 🇬🇧 Success response
    res.status(201).json({ message: "Enregistrement réussi" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ erreur: "Erreur serveur" });
  }
});

// 🇹🇷 Sunucuyu başlat / 🇬🇧 Start server
app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000");
});