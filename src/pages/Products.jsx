import ProductCard from "../components/ProductCard"
import "./Products.css"

function Products(props) {

  const products = [
  {
    id: 1,
    name: "Laptops",
    price: 59.99,
    category: "Electronics"
  },
  {
    id: 2,
    name: "Shoes",
    price: 74.99,
    category: "Fashion"
  },
  {
    id: 3,
    name: "Watch",
    price: 89.99,
    category: "Accessories"
  }
]



    return (
        <>
          <h1>Product Section</h1>
          <div className="products-grid">
              {products.map(product => {
                return (
                    <ProductCard 
                      key={product.id}
                      name={product.name}
                      price={product.price}
                      category={product.category}
                      addToCart={props.addToCart}
                      product={product}
                    />
                )
              })}
          </div>
        </>



    )
}
export default Products