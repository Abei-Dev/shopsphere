import "./ProductCard.css"

function ProductCard(props) {
    return (
        <div className="product-card">
            <h3>{props.name}</h3>
            <p>${props.price}</p>
            <p>{props.category}</p>
            <button onClick={() => props.addToCart(props.product)}>
                  Add to Cart
            </button>
        </div>
    )
}

export default ProductCard