import { NavLink } from "react-router-dom"
import "./Navbar.css"

function Navbar(props) {

    const totalQuantity = props.cart.reduce((accumulator, product) => {
        return accumulator + product.quantity
    }, 0)


    return (
            <nav>
                <span>ShopSphere</span>
                <ul>
                    <li>
                        <NavLink to="/">Home</NavLink>
                    </li>    
                    <li>
                        <NavLink to="/products">Products</NavLink>
                    </li>
                    <li>
                        <NavLink to="/cart">
                          Cart ({totalQuantity})
                        </NavLink>
                    </li>    
                </ul>
            </nav>
    )
}

export default Navbar