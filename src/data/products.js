import leche1Img from '../assets/leche1.jpg'
import yogurtImg from '../assets/yogurt.jpg'
import quesoImg from '../assets/queso.jpg'
import mantequillaImg from '../assets/mantequilla.jpg'
import manjarImg from '../assets/manjar.jpg'

// Catalogo compartido entre Home y Carrito.
export const products = [
  {
    id: 1,
    name: 'Leche Entera Colun 1L',
    price: 1490,
    oldPrice: 1790,
    discountPercent: 17,
    sold: 128,
    image: leche1Img,
    description: 'Leche fresca Colun de larga vida, ideal para desayuno y cocina.',
    category: 'Lacteos'
  },
  {
    id: 2,
    name: 'Yogurt Colun Frutilla 125g',
    price: 790,
    oldPrice: 990,
    discountPercent: 20,
    sold: 92,
    image: yogurtImg,
    description: 'Yogurt batido sabor frutilla, porcion individual lista para consumir.',
    category: 'Lacteos'
  },
  {
    id: 3,
    name: 'Queso Gauda Colun Laminado 500g',
    price: 6490,
    oldPrice: 7290,
    discountPercent: 11,
    sold: 71,
    image: quesoImg,
    description: 'Queso gauda laminado para sandwiches, tostadas y colaciones.',
    category: 'Lacteos'
  },
  {
    id: 4,
    name: 'Mantequilla Colun Tradicional 250g',
    price: 3590,
    oldPrice: 3990,
    discountPercent: 10,
    sold: 66,
    image: mantequillaImg,
    description: 'Mantequilla Colun tradicional, textura suave y sabor clasico.',
    category: 'Lacteos'
  },
  {
    id: 5,
    name: 'Pan Molde Blanco Familiar',
    price: 2490,
    oldPrice: 2890,
    discountPercent: 14,
    sold: 148,
    image: manjarImg,
    description: 'Pan de molde suave, ideal para desayuno y sandwich del dia.',
    category: 'Comida'
  },
  {
    id: 6,
    name: 'Jugo Naranja 1.5L',
    price: 1990,
    oldPrice: 2390,
    discountPercent: 17,
    sold: 103,
    image: leche1Img,
    description: 'Jugo sabor naranja, rendidor para compartir en familia.',
    category: 'Bebidas'
  },
  {
    id: 7,
    name: 'Galletas Chocolate 140g',
    price: 1390,
    oldPrice: 1690,
    discountPercent: 18,
    sold: 189,
    image: yogurtImg,
    description: 'Galletas dulces para colacion, once o antojo del dia.',
    category: 'Snacks'
  },
  {
    id: 8,
    name: 'Cereal Avena y Miel 500g',
    price: 3790,
    oldPrice: 4290,
    discountPercent: 12,
    sold: 59,
    image: quesoImg,
    description: 'Cereal crocante para desayuno rapido y nutritivo.',
    category: 'Comida'
  },
  {
    id: 9,
    name: 'Leche Descremada Colun 1L',
    price: 1590,
    oldPrice: 1890,
    discountPercent: 16,
    sold: 77,
    image: mantequillaImg,
    description: 'Version descremada de Colun para consumo diario.',
    category: 'Lacteos'
  },
  {
    id: 10,
    name: 'Arroz Grado 2 1Kg',
    price: 1890,
    oldPrice: 2290,
    discountPercent: 17,
    sold: 120,
    image: manjarImg,
    description: 'Arroz rendidor de uso diario para almuerzos caseros.',
    category: 'Comida'
  },
  {
    id: 11,
    name: 'Fideos Espagueti 400g',
    price: 1190,
    oldPrice: 1490,
    discountPercent: 20,
    sold: 164,
    image: yogurtImg,
    description: 'Espagueti tradicional para almuerzo rapido y conveniente.',
    category: 'Comida'
  },
  {
    id: 12,
    name: 'Atun en Agua 170g',
    price: 1890,
    oldPrice: 2290,
    discountPercent: 17,
    sold: 88,
    image: quesoImg,
    description: 'Atun en conserva, ideal para ensaladas y sandwich.',
    category: 'Comida'
  }
]
