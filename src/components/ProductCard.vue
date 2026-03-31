<template>
  <!-- Tarjeta individual de producto con imagen, nombre y precio -->
  <article
    class="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card transition-transform duration-300 hover:-translate-y-1"
  >
    <!-- Imagen principal del producto -->
    <img
      :src="product.image"
      :alt="`Imagen de ${product.name}`"
      class="h-48 w-full object-cover"
      loading="lazy"
    />

    <div class="space-y-2 p-4">
      <!-- Nombre comercial del producto -->
      <h3 class="text-lg font-semibold text-slate-900">
        {{ product.name }}
      </h3>

      <!-- Precio formateado para mostrar moneda chilena -->
      <p class="text-base font-medium text-cyan-700">
        {{ formattedPrice }}
      </p>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

// Props que recibe la tarjeta desde Home.vue.
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

// Formatea el precio para que se vea como CLP: $1.290
const formattedPrice = computed(() => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(props.product.price)
})
</script>
