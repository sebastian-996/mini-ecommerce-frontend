import { useEffect, useState } from "react"
import ProductList from "./components/productList"
import Cart from "./components/Cart"

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])

  // Cargar productos del backend
  useEffect(() => {
    fetch("https://mini-ecommerce-backend-844x.onrender.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  // Cargar carrito desde localStorage al iniciar
  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  // Guardar carrito en localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  // Agregar producto al carrito (con manejo de cantidades)
  const addToCart = product => {
    const existingIndex = cart.findIndex(item => item.id === product.id)
    
    if (existingIndex !== -1) {
      // Si ya existe, aumentar cantidad
      const newCart = [...cart]
      newCart[existingIndex].quantity += 1
      setCart(newCart)
    } else {
      // Si no existe, agregarlo con cantidad 1
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  // Remover producto del carrito completamente
  const removeFromCart = productId => {
    setCart(cart.filter(item => item.id !== productId))
  }

  // Aumentar cantidad
  const increaseQuantity = productId => {
    const newCart = cart.map(item =>
      item.id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
    setCart(newCart)
  }

  // Disminuir cantidad
  const decreaseQuantity = productId => {
    const newCart = cart.map(item =>
      item.id === productId
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    )
    setCart(newCart)
  }

  // Finalizar compra (guardar en backend)
  const handleCheckout = async (email, phone) => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    
    try {
      const response = await fetch("https://mini-ecommerce-backend-844x.onrender.com/save-cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: cart,
          total: total,
          email: email,
          phone: phone
        })
      })

      const data = await response.json()
      
      if (data.success) {
        alert(`✅ ${data.message}\nTotal: $${data.total}\nSe envió confirmación a: ${email}`)
        // Limpiar carrito después de la compra
        setCart([])
        localStorage.removeItem('cart')
      }
    } catch (error) {
      alert("❌ Error al procesar la compra. Intenta de nuevo.")
      console.error("Error:", error)
    }
  }

  return (
    <div className="container">
      <h1>Mini Ecommerce</h1>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "30px" }}>
        <ProductList products={products} onAdd={addToCart} />
        <Cart 
          cart={cart} 
          onRemove={removeFromCart}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onCheckout={handleCheckout}
        />
      </div>
    </div>
  )
}

export default App