import { useMemo, useState, useEffect } from "react";
import "../styles/App.css";
import products from "../utils/products";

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
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
  });
  const [formErrors, setFormErrors] = useState({});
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

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = "Full name is required";
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      errors.email = "Valid email is required";
    }
    if (
      !formData.phone.trim() ||
      !/^[0-9\-\+\s\(\)]{10,}$/.test(formData.phone)
    ) {
      errors.phone = "Valid phone number is required";
    }
    if (!formData.address.trim()) errors.address = "Address is required";
    if (!formData.city.trim()) errors.city = "City is required";
    if (!formData.zipCode.trim()) errors.zipCode = "Zip code is required";
    return errors;
  };

  const handleCheckout = () => {
    if (!cartCount) {
      window.alert("Your cart is empty. Add a product first.");
      return;
    }
    setShowCheckout(true);
  };

  const handleOrderSubmit = () => {
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    onOrderConfirm({
      items: Object.values(groupedCart),
      total: cartTotal,
      customer: formData,
      date: new Date().toLocaleString(),
    });

    setShowCheckout(false);
    setShowSuccessModal(true);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      zipCode: "",
    });
  };

  const handleCloseCheckout = () => {
    setShowCheckout(false);
    setFormErrors({});
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
  };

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
                        <p className="product-price">${product.price}</p>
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
                    <p className="product-price">${product.price * quantity}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <p>
                Total: <strong>${cartTotal}</strong>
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
        <div className="order-summary">
          <p>
            Cart items: <strong>{cartCount}</strong>
          </p>
          <button className="btn secondary" onClick={handleCheckout}>
            Order Now
          </button>
        </div>
      </section>

      {showCheckout && (
        <div className="checkout-overlay" onClick={handleCloseCheckout}>
          <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="checkout-header">
              <h2>Verify Your Order</h2>
              <button className="checkout-close" onClick={handleCloseCheckout}>
                ×
              </button>
            </div>

            <div className="checkout-content">
              <div className="checkout-summary">
                <p className="checkout-label">Order Summary</p>
                {Object.values(groupedCart).map(({ product, quantity }) => (
                  <div key={product.id} className="checkout-item">
                    <span>
                      {product.name} × {quantity}
                    </span>
                    <span>${product.price * quantity}</span>
                  </div>
                ))}
                <div className="checkout-total">
                  <span>Total:</span>
                  <span>${cartTotal}</span>
                </div>
              </div>

              <form className="checkout-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                  />
                  {formErrors.fullName && (
                    <span className="error">{formErrors.fullName}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                  />
                  {formErrors.email && (
                    <span className="error">{formErrors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                  />
                  {formErrors.phone && (
                    <span className="error">{formErrors.phone}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="123 Main Street"
                  />
                  {formErrors.address && (
                    <span className="error">{formErrors.address}</span>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="New York"
                    />
                    {formErrors.city && (
                      <span className="error">{formErrors.city}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Zip Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      placeholder="10001"
                    />
                    {formErrors.zipCode && (
                      <span className="error">{formErrors.zipCode}</span>
                    )}
                  </div>
                </div>
              </form>
            </div>

            <div className="checkout-actions">
              <button className="btn secondary" onClick={handleCloseCheckout}>
                Cancel
              </button>
              <button className="btn primary" onClick={handleOrderSubmit}>
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="success-overlay" onClick={handleCloseSuccessModal}>
          <div className="success-modal" onClick={(e) => e.stopPropagation()}>
            <div className="success-content">
              <div className="success-icon">
                <span className="checkmark">✓</span>
              </div>
              <h2 className="success-title">Order Confirmed!</h2>
              <p className="success-message">
                Thank you for your purchase! Your order has been successfully
                processed and will be delivered soon.
              </p>
              <div className="success-details">
                <p>You can view your order details in the sidebar menu.</p>
              </div>
              <button
                className="btn primary success-btn"
                onClick={handleCloseSuccessModal}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      {showScrollLabel && (
        <div
          className="scroll-label"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span>↑ Back to top</span>
        </div>
      )}
    </>
  );
}

export default Shop;
