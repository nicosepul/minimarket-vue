<template>
  <!-- Tarjeta individual con imagen, nombre, precio y accion de compra -->
  <article
    class="group overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-100 sm:rounded-2xl"
  >
    <div class="relative">
      <!-- Imagen principal del producto -->
      <img
        :src="product.image"
        :alt="`Imagen de ${product.name}`"
        class="h-28 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] sm:h-44"
        loading="lazy"
      />

      <!-- Etiquetas tipo marketplace para destacar oferta -->
      <div class="absolute left-1.5 top-1.5 flex gap-1 sm:left-2 sm:top-2">
        <span class="rounded-md bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">-{{ discountPercent }}%</span>
        <span class="rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">HOT</span>
      </div>
    </div>

    <div class="space-y-2 p-2.5 sm:space-y-3 sm:p-4">
      <!-- Nombre comercial del producto -->
      <h3 class="line-clamp-2 text-xs font-semibold leading-tight text-slate-900 sm:text-base">
        {{ product.name }}
      </h3>

      <!-- Precio formateado para mostrar moneda chilena -->
      <div class="space-y-0.5">
        <p class="text-sm font-extrabold text-red-600 sm:text-xl">{{ formattedPrice }}</p>
        <p class="text-[10px] text-slate-400 line-through sm:text-xs">{{ originalPrice }}</p>
        <p class="text-[10px] font-semibold text-slate-500 sm:text-xs">{{ soldText }}</p>
      </div>

      <!-- Descripcion corta para ayudar a decidir la compra -->
      <p class="hidden line-clamp-2 text-sm text-slate-600 sm:block">
        {{ product.description || 'Producto disponible en minimarket.' }}
      </p>

      <div class="grid grid-cols-2 gap-2">
        <!-- Boton para abrir modal con detalle del producto -->
        <button
          type="button"
          class="rounded-lg border border-slate-200 px-2 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50 sm:rounded-xl sm:px-3 sm:py-2 sm:text-sm"
          @click="$emit('show-detail', product)"
        >
          Ver detalle
        </button>

        <!-- Agrega el producto al carrito sin salir de la pantalla -->
        <button
          type="button"
          class="rounded-lg border border-orange-200 bg-orange-50 px-2 py-1.5 text-[11px] font-semibold text-orange-700 transition hover:bg-orange-100 sm:rounded-xl sm:px-3 sm:py-2 sm:text-sm"
          @click="$emit('add', product)"
        >
          Agregar
        </button>
      </div>

      <p class="text-[10px] font-medium text-slate-500 sm:text-xs">
        Usa Agregar para sumar al pedido y envialo por WhatsApp cuando quieras.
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

defineEmits(['show-detail', 'add'])

// Formatea el precio para que se vea como CLP: $1.290
const formattedPrice = computed(() => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(props.product.price)
})

const discountPercent = computed(() => {
  return props.product.discountPercent || 10
})

const originalPrice = computed(() => {
  const old = props.product.oldPrice || Math.round(props.product.price * 1.15)
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(old)
})

const soldText = computed(() => {
  const sold = props.product.sold || 20
  return `${sold}+ vendidos`
})

</script>
