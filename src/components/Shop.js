import { useMemo, useState, useEffect } from "react";
import "../styles/App.css";
import products from "../utils/products";
import CheckoutForm from "./CheckoutForm";
import SuccessModal from "./SuccessModal";

function Shop({
  cart,
  cartCount,
  cartTotal,
  groupedCart,
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  onOrderConfirm,
}) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [showScrollLabel, setShowScrollLabel] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    [],
  );

  const categoryGroups = useMemo(
    () =>
      categories.slice(1).map((category) => ({
        category,
        products: products.filter((product) => product.category === category),
      })),
    [categories],
  );

  const getCategoryId = (category) =>
    `category-${category.toLowerCase().replace(/\s+/g, "-")}`;

  const scrollToCategory = (category) => {
    setSelectedCategory(category);
    const targetId = category === "All" ? "shop" : getCategoryId(category);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const handleScroll = () => setShowScrollLabel(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section id="shop" className="shop-section">
        <div className="shop-header">
          <div>
            <p className="section-tag">HOT DEALS</p>
            <h2 className="section-title">Shop premium PC hardware</h2>
            <p className="shop-description">
              Explore the latest components, curated bundles, and hot offers for
              your next build.
            </p>
          </div>
        </div>

        <div className="category-row">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`category-button ${selectedCategory === category ? "active" : ""}`}
              onClick={() => scrollToCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="shop-products">
          {categoryGroups.map(({ category, products: groupProducts }) => (
            <div
              key={category}
              id={getCategoryId(category)}
              className="category-section"
            >
              <h3 className="category-title">{category}</h3>
              <div className="product-grid">
                {groupProducts.map((product) => (
                  <div key={product.id} className="product-card">
                    <div className="product-media">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-image"
                      />
                      <span className="product-tag">Featured</span>
                    </div>
                    <div className="product-body">
                      <div className="product-meta">
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                      </div>
                      <div className="product-footer">
                        <p className="product-price">₱{product.price}</p>
                        <button
                          className="btn primary"
                          onClick={() => addToCart(product)}
                        >
                          Add to cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="cart" className="categories cart-section">
        <p className="section-tag">YOUR CART</p>
        <h2 className="section-title">Products in your cart</h2>
        {cartCount ? (
          <>
            <div className="cart-list">
              {Object.values(groupedCart).map(({ product, quantity }) => (
                <div key={product.id} className="cart-item">
                  <div>
                    <h3>{product.name}</h3>
                    <p>Quantity: {quantity}</p>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(product.id)}
                      >
                        -
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        onClick={() => increaseQuantity(product)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="cart-remove"
                      onClick={() => removeFromCart(product.id)}
                    >
                      Remove
                    </button>
                    <p className="product-price">₱{product.price * quantity}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <p>
                Total: <strong>₱{cartTotal}</strong>
              </p>
              <button className="btn secondary" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </>
        ) : (
          <p className="cart-empty">
            Your cart is empty. Add products to see them here.
          </p>
        )}
        <CheckoutForm
          groupedCart={groupedCart}
          cartTotal={cartTotal}
          onOrderConfirm={onOrderConfirm}
          onSuccess={() => setShowSuccessModal(true)}
        />
      </section>

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
      />


    </>
  );
}

export default Shop;
