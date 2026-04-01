<template>
  <div class="min-h-screen bg-gradient-to-b from-slate-50 via-white to-orange-50 pb-8">
    <header class="sticky top-0 z-40 border-b border-orange-100 bg-white/95 backdrop-blur">
      <div class="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
        <RouterLink to="/" class="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
          Volver
        </RouterLink>
        <h1 class="text-base font-extrabold text-slate-900">Tu carrito</h1>
        <button
          type="button"
          class="rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600"
          @click="clearCart"
        >
          Vaciar
        </button>
      </div>
    </header>

    <main class="mx-auto w-full max-w-5xl px-4 py-4">
      <section class="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
        <p v-if="cartItems.length === 0" class="text-sm text-slate-600">
          Aun no tienes productos en el carrito.
        </p>

        <div v-else class="space-y-3">
          <article
            v-for="item in cartItems"
            :key="item.id"
            class="flex gap-3 rounded-xl bg-orange-50 p-3"
          >
            <img :src="item.image" :alt="item.name" class="h-16 w-16 rounded-lg object-cover" />

            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold text-slate-900">{{ item.name }}</p>
              <p class="text-xs text-slate-500">{{ item.category }}</p>
              <p class="mt-1 text-sm font-bold text-red-600">{{ formatCLP(item.price) }}</p>

              <div class="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  class="rounded-md bg-white px-2 py-1 text-sm font-bold text-slate-700"
                  @click="decrease(item.id)"
                >
                  -
                </button>
                <span class="text-sm font-semibold text-slate-800">{{ item.qty }}</span>
                <button
                  type="button"
                  class="rounded-md bg-white px-2 py-1 text-sm font-bold text-slate-700"
                  @click="increase(item.id)"
                >
                  +
                </button>
              </div>
            </div>

            <div class="text-right">
              <p class="text-sm font-extrabold text-slate-900">{{ formatCLP(item.subtotal) }}</p>
            </div>
          </article>
        </div>
      </section>

      <section class="mt-4 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
        <h2 class="text-sm font-bold text-slate-900">Resumen del pedido</h2>
        <p class="mt-2 text-sm text-slate-600">Productos: {{ totalItems }}</p>
        <p class="mt-1 text-base font-extrabold text-red-600">Total: {{ formatCLP(cartTotal) }}</p>

        <a
          :href="orderWhatsappLink"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-4 block rounded-xl bg-emerald-500 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-600"
        >
          Enviar pedido por WhatsApp
        </a>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { RouterLink } from 'vue-router'
import { products } from '../data/products'
import { clearCartStorage, loadCart, saveCart } from '../utils/cartStorage'

const whatsappNumber = '948069597'
const cart = reactive(loadCart())

const formatCLP = (amount) => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(amount)
}

const cartItems = computed(() => {
  return products
    .map((product) => {
      const qty = cart[product.id] || 0
      return {
        ...product,
        qty,
        subtotal: qty * product.price
      }
    })
    .filter((item) => item.qty > 0)
})

const totalItems = computed(() => cartItems.value.reduce((sum, item) => sum + item.qty, 0))
const cartTotal = computed(() => cartItems.value.reduce((sum, item) => sum + item.subtotal, 0))

const increase = (id) => {
  cart[id] = (cart[id] || 0) + 1
  saveCart(cart)
}

const decrease = (id) => {
  const next = (cart[id] || 0) - 1
  if (next <= 0) {
    delete cart[id]
  } else {
    cart[id] = next
  }
  saveCart(cart)
}

const clearCart = () => {
  Object.keys(cart).forEach((key) => {
    delete cart[key]
  })
  clearCartStorage()
}

const normalizedWhatsappNumber = computed(() => {
  const digits = whatsappNumber.replace(/\D/g, '')
  if (digits.length === 9 && digits.startsWith('9')) return `56${digits}`
  return digits
})

const orderWhatsappLink = computed(() => {
  if (cartItems.value.length === 0) {
    return `https://api.whatsapp.com/send?phone=${normalizedWhatsappNumber.value}&text=${encodeURIComponent('Hola, quiero consultar por productos.')}`
  }

  const lines = cartItems.value.map((item, index) => {
    return `${index + 1}. ${item.name} x${item.qty} = ${formatCLP(item.subtotal)}`
  })

  const message = [
    '*PEDIDO - MINIMARKET JACK*',
    ...lines,
    `Total productos: ${totalItems.value}`,
    `Total a pagar: ${formatCLP(cartTotal.value)}`
  ].join('\n')

  return `https://api.whatsapp.com/send?phone=${normalizedWhatsappNumber.value}&text=${encodeURIComponent(message)}`
})
</script>
