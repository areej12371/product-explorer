import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">Product Explorer</Link>
        <nav>
          <NavLink to="/" end>Products</NavLink>
          <NavLink to="/cart" className="cart-link">
            Cart
            <span className="badge" aria-label={`${totalItems} items in cart`}>
              {totalItems}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
