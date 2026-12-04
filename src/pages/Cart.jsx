import "./Cart.css"

function Cart(props) {

    const totalPrice = props.cart.reduce((accumalator, product) => {
        return accumalator + product.price * product.quantity
    }, 0)



    return (
        <div className="cart-container">
           <h1>Your shopping cart</h1>
           {props.cart.length === 0 ? (
            <p>Your cart is empty</p>
           ) : (
            <>
                {props.cart.map(product => {
                    return (
                            <div key={product.id} className="cart-item">
                                <h3>{product.name}</h3>
                                <p>{product.price}</p>
                                <p>{product.category}</p>

                                <div className="quantity-controls">
                                    <button 
                                     onClick={() => props.quantityUpdate(product.id, -1)}
                                     disabled={product.quantity <= 1}
                                    >
                                        -
                                    </button>

                                    <p>Quantity: {product.quantity}</p>

                                    <button 
                                     onClick={() => props.quantityUpdate(product.id, 1)}
                                    >
                                        +
                                    </button>
                                </div>

                                <button 
                                 onClick= {() => props.removeFromCart(product.id)} 
                                 className="remove-btn"
                                >
                                  Remove
                                </button>
                            </div>
                    )
                })}
                <h2 className="cart-total">
                    Total: ${totalPrice.toFixed(2)}
                </h2>
           </>
           )}
        </div>
    )
}
    
    export default Cart