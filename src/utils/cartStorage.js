const CART_KEY = 'minimarket_jack_cart'

export const loadCart = () => {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

export const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
}

export const clearCartStorage = () => {
  localStorage.removeItem(CART_KEY)
}
