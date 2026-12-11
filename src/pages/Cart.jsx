import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import CartItem from "../components/CartItem.jsx";

export default function Cart() {
  const { cart, totalItems, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="state">
        <h2>Your cart is empty</h2>
        <p>Add something from the product list to see it here.</p>
        <Link to="/" className="btn">Browse products</Link>
      </div>
    );
  }

  return (
    <section>
      <h1>Cart</h1>
      <ul className="cart-list">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>

      <div className="summary">
        <button className="btn-link" onClick={clearCart}>Clear cart</button>
        <div>
          <span className="muted">{totalItems} items</span>
          <p className="total">Total: ${totalPrice.toFixed(2)}</p>
        </div>
      </div>
    </section>
  );
}
