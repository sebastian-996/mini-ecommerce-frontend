import '../styles/Cart.scss'
import { useState } from 'react'

function Cart({ cart, onRemove, onIncrease, onDecrease, onCheckout }) {
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [showForm, setShowForm] = useState(false)

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleCheckoutClick = () => {
    if (cart.length === 0) {
      alert("El carrito está vacío")
      return
    }
    setShowForm(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!email || !phone) {
      alert("Por favor completa todos los campos")
      return
    }
    
    onCheckout(email, phone)
    setShowForm(false)
    setEmail('')
    setPhone('')
  }

  const sendWhatsApp = () => {
    let message = "🛒 *Nueva Orden*\n\n"
    cart.forEach(item => {
      message += `• ${item.name} x${item.quantity} - $${item.price * item.quantity}\n`
    })
    message += `\n*Total: $${total}*`
    
    // Cambia este número por el tuyo (código país + número, sin espacios ni +)
    const phoneNumber = "573106611615"  // Ejemplo: 57 = Colombia
    
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <div className="cart">
      <h2>Carrito de Compras</h2>
      
      {cart.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>${item.price}</p>
                  
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn"
                      onClick={() => onDecrease(item.id)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => onIncrease(item.id)}
                    >
                      +
                    </button>
                  </div>
                  
                  <p className="subtotal">
                    Subtotal: ${(item.price * item.quantity).toFixed(0)}
                  </p>
                </div>
                
                <button 
                  className="cart-item-button"
                  onClick={() => onRemove(item.id)}
                  title="Eliminar producto"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-total">
            <h3>Total: ${total.toFixed(0)}</h3>
            
            {!showForm ? (
              <>
                <button 
                  className="checkout-btn"
                  onClick={handleCheckoutClick}
                >
                  Finalizar Compra
                </button>
                
                <button 
                  className="whatsapp-btn"
                  onClick={sendWhatsApp}
                >
                  📱 Enviar por WhatsApp
                </button>
              </>
            ) : (
              <form onSubmit={handleSubmit} className="checkout-form">
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="tel"
                  placeholder="Tu teléfono (ej: 3001234567)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
                <button type="submit" className="submit-btn">
                  Confirmar Compra
                </button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancelar
                </button>
              </form>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Cart