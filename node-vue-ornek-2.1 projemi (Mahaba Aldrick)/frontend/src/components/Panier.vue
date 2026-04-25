<template>
  <div>
    <h1>🛒 Mon Panier</h1>

    <ul>
      <li v-for="(item, index) in panier" :key="index">
        {{ item.name }} - {{ item.quantity }} - {{ item.price }} €
      </li>
    </ul>

    <h3>Total: {{ total }} €</h3>

    <button @click="viderPanier">Vider le panier</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      panier: []
    }
  },

  computed: {
    total() {
      return this.panier.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      )
    }
  },

  methods: {
    chargerPanier() {
      this.panier = JSON.parse(localStorage.getItem("panier")) || []
    },

    viderPanier(index) {
  this.panier.splice(index, 1);

  // 🔄 mettre à jour localStorage
  localStorage.setItem("panier", JSON.stringify(this.panier));
}
  },

 mounted() {
  this.panier = JSON.parse(localStorage.getItem("panier")) || []
}
}
</script>