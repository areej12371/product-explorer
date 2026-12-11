import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="card">
      <Link to={`/product/${product.id}`} className="card-image">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </Link>
      <div className="card-body">
        <p className="muted small">{product.category}</p>
        <h3 className="card-title">
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>
        <div className="card-footer">
          <strong>${product.price.toFixed(2)}</strong>
          <button className="btn" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
