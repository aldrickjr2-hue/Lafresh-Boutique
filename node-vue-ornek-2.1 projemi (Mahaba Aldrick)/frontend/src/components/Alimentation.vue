<template>
  <div>
    <!-- Navigasyon başlığı / Navigation title -->
    <nav>
      <h3>Alimentation et boissons</h3>
    </nav>

    <!-- Ürün listesi bölümü / Products section -->
    <section class="products">
      <!-- Her ürün için kart oluştur / Create a card for each product -->
      <div class="card" v-for="item in items" :key="item.name">
        
        <!-- Ürün görseli / Product image -->
        <img :src="item.image" alt="" />

        <!-- Ürün adı / Product name -->
        <h2>{{ item.name }}</h2>

        <!-- Ürün fiyatı / Product price -->
        <p>Prix: {{ item.price }} €</p>

        <!-- Ürün miktarı / Product quantity -->
        <p>Quantité: {{ item.quantity }}</p>

        <!-- Artırma ve azaltma butonları / Increase & decrease buttons -->
        <div class="buttons">
          <button @click="augmenter(item)">+</button>
          <button @click="diminuer(item)">-</button>
        </div>

        <!-- Sepete ekleme butonu / Add to cart button -->
        <div>
          <button @click="ajouterAuPanier(item)">Ajouter au panier</button>
        </div>
      </div>
    </section>

    <!-- Sepet bölümü / Shopping cart section -->
    <div>
      <h3>Panier</h3>

      <!-- Sepet ürün listesi / Cart item list -->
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
      // Varsayılan ürün listesi / Default product list
      items: [
        { name: "Legumes", price: 10, quantity: 0, image: "https://actinutrition.fr/wp-content/uploads/2020/01/legume-hiver-1000.jpg" },
        { name: "Viande", price: 20, quantity: 0, image: "https://img.freepik.com/photos-premium/fond-viande-crue-fraiche-legumes_488220-81837.jpg?semt=ais_hybrid&w=740&q=80" },
        { name: "Poulet", price: 15, quantity: 0, image: "https://jasmineandco.fr/wp-content/uploads/2024/04/poulet-au-four-nappe-de-sauce-made-for-meat-une-recette-savoureuse-1024x682.jpg"},
        { name: "Poissons", price: 25, quantity: 0, image: "https://static.cms.yp.ca/ecms/media/2/22611063_xl-1446118863-600x360.jpg" },
        { name: "Soda", price: 5, quantity: 0, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCFvITYCLUYODo5-IIlQFtDGYnezvaM1qngLVN1F63EClPydzSt7Px_ZB0TxDFOJ3c4S7fzeNu2baCFLdQ0ZEHu4HcU_sr&s&ec=121584914" },
        { name: "Lait", price: 3, quantity: 0, image: "https://img.freepik.com/photos-gratuite/deux-bouteilles-plastique_1203-1890.jpg" },
        { name: "Eau", price: 2, quantity: 0, image: "https://convergenceafrique.net/wp-content/uploads/2023/01/andza-fi9472209-800x640.jpg" }
      ],

      // Sepet listesi / Shopping cart list
      Panier: []
    }
  },

  methods: {
    // Backend'den ürünleri yükle / Load items from backend
    async chargerItems() {
      try {
        // API isteği gönder / Send API request
        const res = await fetch("http://localhost:3000/boutique");

        // JSON verisini al / Get JSON data
        const data = await res.json();

        // Eğer resim yoksa varsayılan ekle / Add default image if missing
        this.items = data.map(p => ({
          ...p,
          image: p.image || "https://via.placeholder.com/100"
        }));
      } catch (error) {
        // Hata durumunda konsola yaz / Log error
        console.error(error);
      }
    },

    // Ürün miktarını artır / Increase product quantity
    augmenter(item) {
      item.quantity++;
    },

    // Ürün miktarını azalt / Decrease product quantity
    diminuer(item) {
      if (item.quantity > 0) item.quantity--;
    },

    // Ürünü sepete ekle / Add item to cart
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
    this.chargerItems();
  }
};
</script>

<style>
/* Ürün container stili / Product container style */
.products {
  display: flex;
  flex-wrap: wrap; /* Taşarsa alt satıra geç / Wrap to next line */
  gap: 20px;
  justify-content: center;
  padding: 20px;
}
/* Ürün kartı stili / Product card style */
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