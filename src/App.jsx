import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProductList from "./pages/ProductList.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<ProductList />} />
          {/* Dynamic route: ":id" becomes available through useParams() */}
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="*"
            element={
              <div className="state">
                <h2>Page not found</h2>
                <Link to="/" className="btn">Back to products</Link>
              </div>
            }
          />
        </Routes>
      </main>
    </>
  );
}
