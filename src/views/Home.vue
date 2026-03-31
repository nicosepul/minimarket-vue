<template>
  <!-- Contenedor general con fondo suave y buen espaciado en movil -->
  <main class="min-h-screen bg-gradient-to-b from-cyan-50 via-sky-50 to-white px-4 py-8 sm:px-6 lg:px-10">
    <section class="mx-auto w-full max-w-6xl">
      <!-- Encabezado principal de la pagina -->
      <header class="mb-8 text-center sm:mb-10">
        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">Web Ventas</p>
        <h1 class="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Productos Colun</h1>
        <p class="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
          Catalogo de lacteos y productos variados para venta: leche, yogurt, queso, mantequilla y mas.
        </p>
      </header>

      <!-- Grid responsive: 1 columna movil, 2 tablet, 3 desktop -->
      <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>
  </main>
</template>

<script setup>
import ProductCard from '../components/ProductCard.vue'

// Import de imagenes desde src/assets para usar rutas locales dentro del proyecto.
import leche1Img from '../assets/leche1.jpg'
import yogurtImg from '../assets/yogurt.jpg'
import quesoImg from '../assets/queso.jpg'
import mantequillaImg from '../assets/mantequilla.jpg'
import manjarImg from '../assets/manjar.jpg'

// Datos de ejemplo de productos reales de la marca Colun.
const products = [
  {
    id: 1,
    name: 'Leche Entera Colun 1L',
    price: 1290,
    image: leche1Img
  },
  {
    id: 2,
    name: 'Yogurt Batido Colun Frutilla 125g',
    price: 490,
    image: yogurtImg
  },
  {
    id: 3,
    name: 'Queso Gauda Colun Laminado 500g',
    price: 4990,
    image: quesoImg
  },
  {
    id: 4,
    name: 'Mantequilla Colun 250g',
    price: 2890,
    image: mantequillaImg
  },
  {
    id: 5,
    name: 'Manjar Colun Tradicional 400g',
    price: 2190,
    image: manjarImg
  }
]
</script>
