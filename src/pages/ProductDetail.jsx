import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import { useCart } from "../context/CartContext.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function ProductDetail() {
  const { id } = useParams(); // value of :id from the URL /product/:id
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const { data: product, loading, error } = useFetch(
    `https://dummyjson.com/products/${id}`
  );

  if (loading) return <Loader text="Loading product..." />;
  if (error) {
    return (
      <>
        <ErrorMessage message={error} />
        <Link to="/" className="btn-link">← Back to products</Link>
      </>
    );
  }
  if (!product) return null;

  const images = product.images?.length ? product.images : [product.thumbnail];

  return (
    <section>
      <button className="btn-link" onClick={() => navigate(-1)}>← Back</button>

      <div className="detail">
        <div className="gallery">
          <img className="main-image" src={images[activeImage]} alt={product.title} />
          {images.length > 1 && (
            <div className="thumbs">
              {images.map((src, i) => (
                <button
                  key={src}
                  className={i === activeImage ? "thumb active" : "thumb"}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <p className="muted small">{product.category}{product.brand ? ` · ${product.brand}` : ""}</p>
          <h1>{product.title}</h1>
          <p className="price">${product.price.toFixed(2)}</p>
          <p className="muted">
            Rating {product.rating} / 5 · {product.stock} in stock
          </p>
          <p>{product.description}</p>

          <div className="qty">
            <button
              className="btn-icon"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span>{quantity}</span>
            <button
              className="btn-icon"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button className="btn btn-large" onClick={() => addToCart(product, quantity)}>
            Add {quantity} to cart
          </button>
        </div>
      </div>
    </section>
  );
}
