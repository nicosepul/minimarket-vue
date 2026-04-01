<template>
  <!-- Layout principal moderno y responsive -->
  <div class="min-h-screen bg-gradient-to-b from-orange-50 via-white to-amber-50 text-slate-900">
    <!-- Navbar simple con identidad del minimarket -->
    <nav class="sticky top-0 z-40 border-b border-orange-100 bg-white/95 backdrop-blur">
      <div class="mx-auto w-full max-w-7xl px-3 py-2 sm:px-6 sm:py-3 lg:px-8">
        <div class="flex items-center justify-between">
          <p class="text-base font-extrabold tracking-tight text-red-600 sm:text-lg">Minimarket Jack</p>

          <div class="flex items-center gap-2">
            <a
              :href="directCallLink"
              class="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 sm:px-4 sm:py-2 sm:text-sm"
            >
              Llamar
            </a>
            <a
              :href="directWhatsappLink"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-600 sm:px-4 sm:py-2 sm:text-sm"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <!-- Barra compacta: buscar producto + categoria -->
        <div class="mt-2 grid grid-cols-[1fr_auto] gap-2">
          <input
            v-model="searchCategory"
            type="text"
            placeholder="Buscar producto..."
            class="w-full rounded-full border border-orange-200 bg-orange-50 px-3 py-2 text-sm outline-none ring-orange-300 transition focus:border-orange-300 focus:ring"
          />

          <select
            v-model="selectedCategory"
            class="max-w-[140px] rounded-full border border-orange-200 bg-white px-3 py-2 text-sm font-semibold text-orange-800 outline-none ring-orange-300 transition focus:border-orange-300 focus:ring"
          >
            <option value="Todas">Categorias</option>
            <option
              v-for="category in filteredCategoryNames"
              :key="`top-${category}`"
              :value="category"
            >
              {{ category }}
            </option>
          </select>
        </div>
      </div>
    </nav>

    <main class="mx-auto w-full max-w-7xl px-3 py-4 pb-32 sm:px-6 sm:py-6 sm:pb-10 lg:px-8">
      <!-- Titulo principal solicitado -->
      <header class="mb-4 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:mb-6 sm:rounded-3xl sm:p-7">
        <h1 class="text-xl font-extrabold leading-tight sm:text-3xl">
          Bienvenido a Minimarket Jack
        </h1>
        <p class="mt-2 max-w-3xl text-xs text-slate-600 sm:text-base">
          Bienvenido, estamos para ayudarte de forma cercana y rapida en lo que necesites.
        </p>

        <div class="mt-4 flex flex-wrap gap-2">
          <span class="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Compra facil</span>
          <span class="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">Ofertas diarias</span>
          <span class="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">Atencion por WhatsApp</span>
        </div>

      </header>

      <!-- Grid de productos responsive: 1 movil, 2 tablet, 3-4 desktop -->
      <section>
        <div class="grid grid-cols-2 gap-2 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          <ProductCard
            v-for="product in visibleProducts"
            :key="product.id"
            :product="product"
            @show-detail="openProductModal"
            @add="addToCart"
          />
        </div>
      </section>

      <!-- Resumen de carrito para pedido ordenado por WhatsApp -->
      <section class="mt-5 rounded-2xl border border-orange-100 bg-white p-3 shadow-sm sm:mt-6 sm:p-4" id="cart-section">
        <h2 class="text-lg font-bold text-slate-900">Pedido rapido</h2>
        <p class="mt-1 text-sm text-slate-600">Agrega productos y envia un mensaje ordenado por WhatsApp.</p>

        <ul v-if="orderedCartItems.length > 0" class="mt-4 space-y-2">
          <li
            v-for="item in orderedCartItems"
            :key="`item-${item.id}`"
            class="flex items-center justify-between rounded-xl bg-orange-50 px-3 py-2"
          >
            <span class="text-sm font-medium text-slate-800">{{ item.name }} x{{ item.qty }}</span>
            <span class="text-sm font-bold text-red-600">{{ formatCLP(item.subtotal) }}</span>
          </li>
        </ul>

        <p v-else class="mt-3 text-sm text-slate-500">Aun no has agregado productos al pedido.</p>

        <div class="mt-4 flex items-center justify-between">
          <p class="text-sm font-semibold text-slate-700">Total: {{ formatCLP(cartTotal) }}</p>
          <a
            :href="orderWhatsappLink"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            Enviar pedido
          </a>
        </div>
      </section>
    </main>

    <!-- Barra movil para acceso rapido al carrito -->
    <div class="fixed bottom-3 left-3 right-3 z-40 rounded-2xl border border-orange-100 bg-white/95 p-2 shadow-xl sm:hidden" style="padding-bottom: calc(0.5rem + env(safe-area-inset-bottom));">
      <div class="mb-2 flex items-center justify-between px-1">
        <p class="text-xs font-semibold text-slate-700">{{ totalItems }} productos</p>
        <p class="text-xs font-extrabold text-red-600">{{ formatCLP(cartTotal) }}</p>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <button
          type="button"
          class="rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700"
          @click="goToCartSection"
        >
          Ver carrito
        </button>
        <a
          :href="orderWhatsappLink"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-xl bg-emerald-500 px-3 py-2 text-center text-xs font-semibold text-white"
        >
          Enviar pedido
        </a>
      </div>
    </div>

    <!-- Footer con contacto y acceso directo a WhatsApp -->
    <footer class="border-t border-orange-100 bg-white">
      <div class="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p class="text-sm font-semibold text-slate-900">Contacto Minimarket Jack</p>
          <p class="text-sm text-slate-600">WhatsApp: +56 {{ whatsappNumber }}</p>
        </div>

        <a
          :href="directWhatsappLink"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600"
        >
          Escribir por WhatsApp
        </a>

        <a
          :href="directCallLink"
          class="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
        >
          Llamar ahora
        </a>
      </div>
    </footer>

    <!-- Modal opcional para mostrar descripcion detallada del producto -->
    <div
      v-if="selectedProduct"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      @click.self="closeProductModal"
    >
      <article class="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
        <h3 class="text-lg font-bold text-slate-900">{{ selectedProduct.name }}</h3>
        <p class="mt-1 text-sm font-semibold text-red-600">{{ formatCLP(selectedProduct.price) }}</p>
        <p class="mt-3 text-sm text-slate-600">{{ selectedProduct.description }}</p>

        <div class="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            class="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            @click="closeProductModal"
          >
            Cerrar
          </button>

          <a
            :href="selectedProductWhatsappLink"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-4 py-2 text-center text-sm font-semibold text-white"
          >
            Comprar
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import ProductCard from '../components/ProductCard.vue'

// Numero de WhatsApp del minimarket (sin +56, se normaliza automaticamente).
const whatsappNumber = '948069597'
const searchCategory = ref('')
const selectedCategory = ref('Todas')

// URLs de fotos reales para mejorar la presentacion visual del catalogo.
const realImages = {
  milk: 'https://images.pexels.com/photos/236010/pexels-photo-236010.jpeg?auto=compress&cs=tinysrgb&w=1200',
  yogurt: 'https://images.pexels.com/photos/5946666/pexels-photo-5946666.jpeg?auto=compress&cs=tinysrgb&w=1200',
  cheese: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=1200',
  butter: 'https://images.pexels.com/photos/531334/pexels-photo-531334.jpeg?auto=compress&cs=tinysrgb&w=1200',
  bread: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=1200',
  juice: 'https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=1200',
  cookies: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=1200',
  cereal: 'https://images.pexels.com/photos/2531182/pexels-photo-2531182.jpeg?auto=compress&cs=tinysrgb&w=1200',
  rice: 'https://images.pexels.com/photos/4110259/pexels-photo-4110259.jpeg?auto=compress&cs=tinysrgb&w=1200',
  pasta: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=1200',
  tuna: 'https://images.pexels.com/photos/3296276/pexels-photo-3296276.jpeg?auto=compress&cs=tinysrgb&w=1200',
  appliance: 'https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg?auto=compress&cs=tinysrgb&w=1200',
  kettle: 'https://images.pexels.com/photos/4109736/pexels-photo-4109736.jpeg?auto=compress&cs=tinysrgb&w=1200',
  fruit: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=1200',
  vegetables: 'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=1200',
  bazaar: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=1200',
  dulce: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=1200'
}

// Catalogo variado: Colun, supermercado, frutas/verduras, electro y bazar chino.
const products = [
  {
    id: 1,
    name: 'Leche Entera Colun 1L',
    price: 1490,
    oldPrice: 1790,
    discountPercent: 17,
    sold: 132,
    image: realImages.milk,
    description: 'Leche fresca Colun de larga vida, ideal para desayuno y cocina.',
    category: 'Lacteos'
  },
  {
    id: 2,
    name: 'Yogurt Colun Frutilla 125g',
    price: 790,
    oldPrice: 990,
    discountPercent: 20,
    sold: 97,
    image: realImages.yogurt,
    description: 'Yogurt batido sabor frutilla, porcion individual lista para consumir.',
    category: 'Lacteos'
  },
  {
    id: 3,
    name: 'Queso Gauda Colun Laminado 500g',
    price: 6490,
    oldPrice: 7290,
    discountPercent: 11,
    sold: 75,
    image: realImages.cheese,
    description: 'Queso gauda laminado para sandwiches, tostadas y colaciones.',
    category: 'Lacteos'
  },
  {
    id: 4,
    name: 'Mantequilla Colun Tradicional 250g',
    price: 3590,
    oldPrice: 3990,
    discountPercent: 10,
    sold: 68,
    image: realImages.butter,
    description: 'Mantequilla Colun tradicional, textura suave y sabor clasico.',
    category: 'Lacteos'
  },
  {
    id: 5,
    name: 'Manjar Colun Tradicional 400g',
    price: 2890,
    oldPrice: 3290,
    discountPercent: 12,
    sold: 81,
    image: realImages.dulce,
    description: 'Manjar Colun para postres, pan y colaciones dulces.',
    category: 'Lacteos'
  },
  {
    id: 6,
    name: 'Pan Molde Blanco Familiar',
    price: 2490,
    oldPrice: 2890,
    discountPercent: 14,
    sold: 155,
    image: realImages.bread,
    description: 'Pan de molde suave, ideal para desayuno y sandwich del dia.',
    category: 'Comida'
  },
  {
    id: 7,
    name: 'Jugo Naranja 1.5L',
    price: 1990,
    oldPrice: 2390,
    discountPercent: 17,
    sold: 111,
    image: realImages.juice,
    description: 'Jugo sabor naranja, rendidor para compartir en familia.',
    category: 'Bebidas'
  },
  {
    id: 8,
    name: 'Galletas Chocolate 140g',
    price: 1390,
    oldPrice: 1690,
    discountPercent: 18,
    sold: 196,
    image: realImages.cookies,
    description: 'Galletas dulces para colacion, once o antojo del dia.',
    category: 'Snacks'
  },
  {
    id: 9,
    name: 'Cereal Avena y Miel 500g',
    price: 3790,
    oldPrice: 4290,
    discountPercent: 12,
    sold: 63,
    image: realImages.cereal,
    description: 'Cereal crocante para desayuno rapido y nutritivo.',
    category: 'Comida'
  },
  {
    id: 10,
    name: 'Leche Descremada Colun 1L',
    price: 1590,
    oldPrice: 1890,
    discountPercent: 16,
    sold: 84,
    image: realImages.milk,
    description: 'Version descremada de Colun para consumo diario.',
    category: 'Lacteos'
  },
  {
    id: 11,
    name: 'Arroz Grado 2 1Kg',
    price: 1890,
    oldPrice: 2290,
    discountPercent: 17,
    sold: 124,
    image: realImages.rice,
    description: 'Arroz rendidor de uso diario para almuerzos caseros.',
    category: 'Comida'
  },
  {
    id: 12,
    name: 'Fideos Espagueti 400g',
    price: 1190,
    oldPrice: 1490,
    discountPercent: 20,
    sold: 170,
    image: realImages.pasta,
    description: 'Espagueti tradicional para almuerzo rapido y conveniente.',
    category: 'Comida'
  },
  {
    id: 13,
    name: 'Atun en Agua 170g',
    price: 1890,
    oldPrice: 2290,
    discountPercent: 17,
    sold: 90,
    image: realImages.tuna,
    description: 'Atun en conserva, ideal para ensaladas y sandwich.',
    category: 'Comida'
  },
  {
    id: 14,
    name: 'Tetera Electrica 1.7L',
    price: 22990,
    oldPrice: 27990,
    discountPercent: 18,
    sold: 52,
    image: realImages.kettle,
    description: 'Tetera electrica de acero inoxidable, hervido rapido para casa.',
    category: 'Electrohogar'
  },
  {
    id: 15,
    name: 'Juguera Licuadora 1.5L',
    price: 32990,
    oldPrice: 38990,
    discountPercent: 15,
    sold: 37,
    image: realImages.appliance,
    description: 'Juguera con vaso de gran capacidad para jugos y batidos.',
    category: 'Electrohogar'
  },
  {
    id: 16,
    name: 'Freidora de Aire 4L',
    price: 49990,
    oldPrice: 58990,
    discountPercent: 15,
    sold: 29,
    image: realImages.appliance,
    description: 'Freidora de aire para cocinar con menos aceite y rapido.',
    category: 'Electrohogar'
  },
  {
    id: 17,
    name: 'Platano Premium 1kg',
    price: 1690,
    oldPrice: 1990,
    discountPercent: 15,
    sold: 142,
    image: realImages.fruit,
    description: 'Platanos frescos seleccionados, ideal para colaciones y jugos.',
    category: 'Frutas'
  },
  {
    id: 18,
    name: 'Manzana Roja 1kg',
    price: 1890,
    oldPrice: 2290,
    discountPercent: 17,
    sold: 119,
    image: realImages.fruit,
    description: 'Manzana roja crujiente para consumir fresca o en ensaladas.',
    category: 'Frutas'
  },
  {
    id: 19,
    name: 'Tomate Larga Vida 1kg',
    price: 1490,
    oldPrice: 1790,
    discountPercent: 17,
    sold: 138,
    image: realImages.vegetables,
    description: 'Tomate fresco para ensaladas y preparaciones diarias.',
    category: 'Verduras'
  },
  {
    id: 20,
    name: 'Papa Consumo 2kg',
    price: 2290,
    oldPrice: 2690,
    discountPercent: 15,
    sold: 126,
    image: realImages.vegetables,
    description: 'Papa seleccionada para pure, fritas, horno o guisos.',
    category: 'Verduras'
  },
  {
    id: 21,
    name: 'Pack 5 Bowls de Cocina',
    price: 3990,
    oldPrice: 4990,
    discountPercent: 20,
    sold: 64,
    image: realImages.bazaar,
    description: 'Bowls multiuso tipo bazar para cocina y almacenamiento.',
    category: 'Bazar Chino'
  },
  {
    id: 22,
    name: 'Set 10 Pinzas de Ropa',
    price: 1290,
    oldPrice: 1690,
    discountPercent: 24,
    sold: 173,
    image: realImages.bazaar,
    description: 'Pinzas reforzadas para ropa, practicas y economicas.',
    category: 'Bazar Chino'
  },
  {
    id: 23,
    name: 'Luces LED Tira 5m',
    price: 5990,
    oldPrice: 7990,
    discountPercent: 25,
    sold: 58,
    image: realImages.bazaar,
    description: 'Tira LED decorativa con control para dormitorio o sala.',
    category: 'Bazar Chino'
  },
  {
    id: 24,
    name: 'Ajo Molido 100g',
    price: 990,
    oldPrice: 1290,
    discountPercent: 23,
    sold: 143,
    image: realImages.vegetables,
    description: 'Condimento practico para dar sabor rapido a tus comidas.',
    category: 'Comida'
  },
  {
    id: 25,
    name: 'Quesillo Colun 200g',
    price: 2490,
    oldPrice: 2990,
    discountPercent: 17,
    sold: 74,
    image: realImages.cheese,
    description: 'Quesillo suave ideal para ensaladas y once.',
    category: 'Lacteos'
  },
  {
    id: 26,
    name: 'Yogurt Griego Colun Natural 155g',
    price: 1190,
    oldPrice: 1490,
    discountPercent: 20,
    sold: 82,
    image: realImages.yogurt,
    description: 'Yogurt griego cremoso para desayuno o colacion.',
    category: 'Lacteos'
  },
  {
    id: 27,
    name: 'Bebida Cola Zero 1.5L',
    price: 2190,
    oldPrice: 2490,
    discountPercent: 12,
    sold: 97,
    image: realImages.juice,
    description: 'Bebida sin azucar para compartir en almuerzo o once.',
    category: 'Bebidas'
  },
  {
    id: 28,
    name: 'Te Helado Limon 1.5L',
    price: 1990,
    oldPrice: 2390,
    discountPercent: 17,
    sold: 91,
    image: realImages.juice,
    description: 'Te helado refrescante sabor limon listo para servir.',
    category: 'Bebidas'
  },
  {
    id: 29,
    name: 'Pechuga de Pollo Congelada 1kg',
    price: 6990,
    oldPrice: 7990,
    discountPercent: 13,
    sold: 67,
    image: realImages.appliance,
    description: 'Pollo congelado para preparaciones familiares durante la semana.',
    category: 'Comida'
  },
  {
    id: 30,
    name: 'Salsa de Tomate 400g',
    price: 1290,
    oldPrice: 1590,
    discountPercent: 19,
    sold: 136,
    image: realImages.pasta,
    description: 'Salsa lista para pasta, arroz y guisos caseros.',
    category: 'Comida'
  },
  {
    id: 31,
    name: 'Detergente Liquido 1L',
    price: 4290,
    oldPrice: 4990,
    discountPercent: 14,
    sold: 88,
    image: realImages.bazaar,
    description: 'Detergente de ropa para lavado diario en casa.',
    category: 'Aseo'
  },
  {
    id: 32,
    name: 'Papel Higienico Pack 4',
    price: 2390,
    oldPrice: 2790,
    discountPercent: 14,
    sold: 151,
    image: realImages.bazaar,
    description: 'Pack economico de papel higienico para hogar.',
    category: 'Aseo'
  },
  {
    id: 33,
    name: 'Set de Cables USB 3 en 1',
    price: 2990,
    oldPrice: 3990,
    discountPercent: 25,
    sold: 73,
    image: realImages.bazaar,
    description: 'Cable multiuso para cargar distintos equipos moviles.',
    category: 'Bazar Chino'
  },
  {
    id: 34,
    name: 'Pack Contenedores Hermeticos x3',
    price: 5490,
    oldPrice: 6990,
    discountPercent: 21,
    sold: 64,
    image: realImages.bazaar,
    description: 'Contenedores para guardar alimentos y organizar cocina.',
    category: 'Bazar Chino'
  },
  {
    id: 35,
    name: 'Microondas 20L',
    price: 89990,
    oldPrice: 104990,
    discountPercent: 14,
    sold: 18,
    image: realImages.appliance,
    description: 'Microondas compacto para calentar y descongelar rapido.',
    category: 'Electrohogar'
  },
  {
    id: 36,
    name: 'Ventilador de Mesa 16"',
    price: 24990,
    oldPrice: 29990,
    discountPercent: 17,
    sold: 44,
    image: realImages.appliance,
    description: 'Ventilador de mesa silencioso para dormitorio u oficina.',
    category: 'Electrohogar'
  },
  {
    id: 37,
    name: 'Palta Hass 1kg',
    price: 4990,
    oldPrice: 5990,
    discountPercent: 17,
    sold: 129,
    image: realImages.fruit,
    description: 'Palta hass madura para ensaladas y sandwiches.',
    category: 'Frutas'
  },
  {
    id: 38,
    name: 'Naranja Jugo 1kg',
    price: 1990,
    oldPrice: 2390,
    discountPercent: 17,
    sold: 117,
    image: realImages.fruit,
    description: 'Naranja para jugo natural y colaciones.',
    category: 'Frutas'
  },
  {
    id: 39,
    name: 'Lechuga Costina Unidad',
    price: 1090,
    oldPrice: 1390,
    discountPercent: 22,
    sold: 136,
    image: realImages.vegetables,
    description: 'Lechuga fresca para ensaladas del dia.',
    category: 'Verduras'
  },
  {
    id: 40,
    name: 'Zanahoria 1kg',
    price: 1290,
    oldPrice: 1590,
    discountPercent: 19,
    sold: 108,
    image: realImages.vegetables,
    description: 'Zanahoria para ensaladas, guisos y colaciones.',
    category: 'Verduras'
  }
]

// Estado del carrito simple para combinar lo mejor de la version anterior.
const cart = reactive({})

const addToCart = (product) => {
  cart[product.id] = (cart[product.id] || 0) + 1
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

const orderedCartItems = computed(() => {
  return [...cartItems.value].sort((a, b) => {
    const byCategory = a.category.localeCompare(b.category, 'es')
    if (byCategory !== 0) return byCategory
    return a.name.localeCompare(b.name, 'es')
  })
})

const totalItems = computed(() => {
  return orderedCartItems.value.reduce((sum, item) => sum + item.qty, 0)
})

const cartTotal = computed(() => {
  return orderedCartItems.value.reduce((sum, item) => sum + item.subtotal, 0)
})

// Logica de filtros de categoria recuperada para mantener navegacion comoda.
const categoryNames = computed(() => {
  return [...new Set(products.map((product) => product.category))]
})

const quickCategories = computed(() => {
  return categoryNames.value.slice(0, 6)
})

const categoryIcon = (category) => {
  const icons = {
    Lacteos: '🥛',
    Comida: '🍞',
    Bebidas: '🥤',
    Snacks: '🍪',
    Electrohogar: '🔌',
    Aseo: '🧼',
    Frutas: '🍎',
    Verduras: '🥬',
    'Bazar Chino': '🧧'
  }
  return icons[category] || '🛍️'
}

const filteredCategoryNames = computed(() => {
  const term = searchCategory.value.trim().toLowerCase()
  if (!term) return categoryNames.value
  return categoryNames.value.filter((category) => category.toLowerCase().includes(term))
})

const categoryCounts = computed(() => {
  return products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1
    return acc
  }, {})
})

const activeCategory = computed(() => {
  if (selectedCategory.value === 'Todas') return 'Todas'
  if (filteredCategoryNames.value.includes(selectedCategory.value)) return selectedCategory.value
  return 'Todas'
})

const visibleProducts = computed(() => {
  const baseList = products.filter((product) => filteredCategoryNames.value.includes(product.category))
  if (activeCategory.value === 'Todas') return baseList
  return baseList.filter((product) => product.category === activeCategory.value)
})

const categoryButtonClass = (category) => {
  const isActive = activeCategory.value === category
  return [
    'whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition',
    isActive
      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow'
      : 'bg-orange-100 text-orange-800 hover:bg-orange-200'
  ]
}

// Utilidad para formatear precio en pesos chilenos.
const formatCLP = (amount) => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(amount)
}

// Normaliza telefono para usar formato internacional en WhatsApp.
const normalizedWhatsappNumber = computed(() => {
  const digits = whatsappNumber.replace(/\D/g, '')
  if (digits.length === 9 && digits.startsWith('9')) return `56${digits}`
  return digits
})

// Enlace directo para consultas generales por WhatsApp.
const directWhatsappLink = computed(() => {
  const text = 'Hola, quiero consultar por los productos del minimarket.'
  return `https://api.whatsapp.com/send?phone=${normalizedWhatsappNumber.value}&text=${encodeURIComponent(text)}`
})

const directCallLink = computed(() => {
  return `tel:+${normalizedWhatsappNumber.value}`
})

// Enlace con pedido ordenado para que llegue claro por WhatsApp.
const orderWhatsappLink = computed(() => {
  if (orderedCartItems.value.length === 0) return directWhatsappLink.value

  const lines = orderedCartItems.value.map((item, index) => {
    return `${index + 1}. [${item.category}] ${item.name} x${item.qty} = ${formatCLP(item.subtotal)}`
  })

  const message = [
    '*PEDIDO - MINIMARKET JACK*',
    ...lines,
    `Total productos: ${totalItems.value}`,
    `Total a pagar: ${formatCLP(cartTotal.value)}`
  ].join('\n')

  return `https://api.whatsapp.com/send?phone=${normalizedWhatsappNumber.value}&text=${encodeURIComponent(message)}`
})

// Estado del modal opcional para mostrar detalle del producto.
const selectedProduct = ref(null)

const openProductModal = (product) => {
  selectedProduct.value = product
}

const closeProductModal = () => {
  selectedProduct.value = null
}

const goToCartSection = () => {
  const section = document.getElementById('cart-section')
  if (!section) return
  section.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const selectedProductWhatsappLink = computed(() => {
  if (!selectedProduct.value) return directWhatsappLink.value
  const msg = `Hola, quiero comprar ${selectedProduct.value.name} a ${formatCLP(selectedProduct.value.price)}.`
  return `https://api.whatsapp.com/send?phone=${normalizedWhatsappNumber.value}&text=${encodeURIComponent(msg)}`
})
</script>
