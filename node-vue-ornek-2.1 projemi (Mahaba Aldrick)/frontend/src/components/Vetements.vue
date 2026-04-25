<template>
  <div>
    <!-- Navigasyon başlığı / Navigation title -->
    <nav>
      <h3>Vêtements et chaussures</h3>
    </nav>

    <!-- Ürünler bölümü / Products section -->
    <section class="products">
      <!-- Her ürün için kart / Card for each item -->
      <div class="card" v-for="item in vetements" :key="item.name">
        
        <!-- Ürün resmi (yoksa varsayılan) / Product image (fallback if missing) -->
        <img :src="item.image || 'https://via.placeholder.com/100'" alt="" />

        <!-- Ürün adı / Product name -->
        <h2>{{ item.name }}</h2>

        <!-- Fiyat / Price -->
        <p>Prix: {{ item.price }} €</p>

        <!-- Miktar / Quantity -->
        <p>Quantité: {{ item.quantity }}</p>

        <!-- Artır / Increase -->
        <button @click="augmenter(item)">+</button>

        <!-- Azalt / Decrease -->
        <button @click="diminuer(item)">-</button>

        <!-- Sepete ekle / Add to cart -->
        <button @click="ajouterAuPanier(item)">Ajouter au panier</button>
      </div>
    </section>

    <!-- Sepet bölümü / Cart section -->
    <div>
      <h3>Panier</h3>

      <!-- Sepet listesi / Cart list -->
      <ul>
        <li v-for="(item, index) in Panier" :key="index">
          {{ item.name }} - Quantité: {{ item.quantity }} - Prix: {{ item.price }} €
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import Panier from './Panier.vue';
export default {
  data() {
    return {
      // Kıyafet listesi / Clothing items list
      vetements: [
        { name: "Robes", price: 20, quantity: 0, image:"https://boutique-africaine.com/cdn/shop/files/Sada2db9295df4571836e2897288b7dddK_480x480.webp?v=1721729037" },
        { name: "Chemises", price: 15, quantity: 0 , image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKzt_8Hup4mbGQ5nOUFEyc-k8dFpMJWbABOA&s" },
        { name: "Chaussures", price: 25, quantity: 0 , image:"https://blog.jacquesdemeter.fr/wp-content/uploads/2014/10/chaussure-cuir-hoomme-accueil.jpg" },
        { name: "Jupes", price: 5, quantity: 0 , image: "https://i.pinimg.com/originals/3f/17/b3/3f17b305e3c530dc3270613435cdd5ab.jpg"},
        { name: "Casquettes", price: 3, quantity: 0, image: "https://clubs.misterugby.com/wp-content/uploads/2019/03/memf.jpg" },
        { name: "Manteaux", price: 50, quantity: 0, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPEb_TpdCZhbTeH-oeUWkjZ_FJT6ZANHrFAQ&s" }
      ],

      // Sepet listesi / Shopping cart list
      Panier: []
    };
  },

  methods: {
    // Backend'den kıyafetleri yükle / Load clothing items from backend
    async chargerVetements() {
      try {
        // API isteği gönder / Send API request
        const res = await fetch("http://localhost:3000/boutique");

        // JSON verisini al / Get JSON data
        const data = await res.json();

        // Veriyi düzenle / Format data
        this.vetements = data.map(p => ({
          ...p,

          // Varsayılan miktar / Default quantity
          quantity: p.quantity || 0,

          // Varsayılan resim / Default image
          image: p.image || "https://via.placeholder.com/100"
        }));
      } catch (error) {
        // Hata logla / Log error
        console.error("Erreur:", error);
      }
    },

    // Miktarı artır / Increase quantity
    augmenter(item) {
      item.quantity++;
    },

    // Miktarı azalt / Decrease quantity
    diminuer(item) {
      if (item.quantity > 0) item.quantity--;
    },

    // Sepete ekle / Add to cart
   ajouterAuPanier(item) {
  if (item.quantity === 0) return;

  let panier = JSON.parse(localStorage.getItem("panier")) || [];

  const exist = panier.find(i => i.name === item.name);

  if (exist) {
    exist.quantity += item.quantity;
  } else {
    panier.push({
      name: item.name,
      price: item.price,
      quantity: item.quantity
    });
  }

  localStorage.setItem("panier", JSON.stringify(panier));

  item.quantity = 0;
}
  },

  // Component yüklendiğinde çalışır / Runs when component is mounted
  mounted() {
    this.chargerVetements();
  }
};
</script>

<style>
/* Ürün container / Products container */
.products {
  display: flex;
  flex-wrap: wrap; /* Taşarsa alt satıra geç / Wrap items */
  gap: 20px;
  justify-content: center;
  padding: 20px;
}
/* Kart stili / Card style */
.card {
  width: 150px;
  background: white;
  border-radius: 10px;
  padding: 15px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  transition: transform 0.2s;
}

/* Hover efekti / Hover effect */
.card:hover {
  transform: translateY(-5px);
}

/* Görsel stili / Image style */
.card img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  margin-bottom: 10px;
}

/* Buton grubu / Button group */
.buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
}

/* Buton stili / Button style */
button {
  padding: 5px 10px;
  border: none;
  background: #42b883;
  color: white;
  border-radius: 5px;
  cursor: pointer;
}

/* Hover buton / Button hover */
button:hover {
  background: #35495e;
}
</style>