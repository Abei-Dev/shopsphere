import Navbar from "./components/Navbar"
import { useEffect, useState } from "react"
import { Routes, Route} from "react-router-dom"
import Home from "./pages/Home"
import Products from "./pages/Products"
import Cart from "./pages/Cart"

function App() {

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart")

    if (savedCart) {
      return JSON.parse(savedCart)
    }

    return []
  })


  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])


  function addToCart(product) {

    setCart(prevCart => {
      const existingProduct = prevCart.find(item => {
        return item.id === product.id
      })

      if (existingProduct) {
        return prevCart.map(item => {
          if (item.id === product.id) {
            return {
              ...item,
              quantity: item.quantity + 1
            }
          }

          return item
        })

      } else {

      return [{...product, quantity: 1}, ...prevCart]
      }
    })
  }


  function quantityUpdate(id, change) {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === id) {

          const newQuantity = item.quantity + change
          if (newQuantity < 1) {
            return item
          }

          return {
            ...item,
            quantity: newQuantity
          }
        }
        
          return item
        
      })
    })
  }



  function removeFromCart(id) {
    setCart(prevCart => {
      return prevCart.filter(product => product.id !== id)
    })
  }






  return(
    <>
      <Navbar cart={cart}/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route 
          path="/products" 
          element={<Products addToCart={addToCart}/>} 
        />
        <Route path="/cart" 
          element={
            <Cart 
              cart={cart} 
              removeFromCart={removeFromCart}
              quantityUpdate={quantityUpdate}
            />
          } 
        />
      </Routes>
    </>
  )
}

export default App