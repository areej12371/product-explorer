import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <li className="cart-item">
      <img src={item.thumbnail} alt={item.title} />
      <div className="cart-item-info">
        <Link to={`/product/${item.id}`}>{item.title}</Link>
        <span className="muted">${item.price.toFixed(2)} each</span>
      </div>

      <div className="qty">
        <button
          className="btn-icon"
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span>{item.quantity}</span>
        <button
          className="btn-icon"
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <strong className="line-total">
        ${(item.price * item.quantity).toFixed(2)}
      </strong>
      <button className="btn-link" onClick={() => removeFromCart(item.id)}>
        Remove
      </button>
    </li>
  );
}
