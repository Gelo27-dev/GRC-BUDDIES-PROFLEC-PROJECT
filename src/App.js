import "./styles/App.css";
import { useState, useMemo, useEffect } from "react";
import Shop from "./components/Shop";
import Navbar from "./components/header";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Load order history from localStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem("orderHistory");
    if (savedOrders) {
      setOrderHistory(JSON.parse(savedOrders));
    }
  }, []);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const increaseQuantity = (product) => {
    if (product) {
      setCart((prevCart) => [...prevCart, product]);
    }
  };

  const decreaseQuantity = (productId) => {
    setCart((prevCart) => {
      const removeIndex = prevCart.findIndex((item) => item.id === productId);
      if (removeIndex === -1) return prevCart;
      const nextCart = [...prevCart];
      nextCart.splice(removeIndex, 1);
      return nextCart;
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const handleOrderConfirm = (orderData) => {
    const orderWithStatus = {
      ...orderData,
      id: Date.now(),
      status: "Confirmed", // Initial status
    };
    const updatedHistory = [orderWithStatus, ...orderHistory];
    setOrderHistory(updatedHistory);
    localStorage.setItem("orderHistory", JSON.stringify(updatedHistory));
    setCart([]); // Clear cart after order
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
  };

  const closeOrderDetails = () => {
    setSelectedOrder(null);
  };

  const handleDeleteOrder = (orderId) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      const updatedHistory = orderHistory.filter(
        (order) => order.id !== orderId,
      );
      setOrderHistory(updatedHistory);
      localStorage.setItem("orderHistory", JSON.stringify(updatedHistory));

      // Close order details modal if the deleted order was being viewed
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(null);
      }
    }
  };

  const groupedCart = useMemo(() => {
    return cart.reduce((acc, item) => {
      const existing = acc[item.id];
      if (existing) {
        existing.quantity += 1;
      } else {
        acc[item.id] = { product: item, quantity: 1 };
      }
      return acc;
    }, {});
  }, [cart]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
  const cartCount = cart.length;

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main id="main-content">
        {/* Hamburger Menu Button */}
        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Sidebar Menu */}
        {menuOpen && (
          <div className="sidebar-overlay" onClick={() => setMenuOpen(false)}>
            <div className="sidebar-menu" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setMenuOpen(false)}>
                ✕
              </button>
              <div className="sidebar-content">
                <div className="sidebar-section order-history-sidebar">
                  <h3>Recent Orders</h3>
                  {orderHistory.length > 0 ? (
                    <div className="order-history-list">
                      {orderHistory.slice(0, 5).map((order, idx) => (
                        <div key={idx} className="sidebar-order-card">
                          <div className="order-header">
                            <span className="order-status-badge">
                              {order.status || "Processing"}
                            </span>
                            <div className="order-header-right">
                              <p className="order-date">{order.date}</p>
                              <button
                                className="delete-order-btn"
                                onClick={() => handleDeleteOrder(order.id)}
                                title="Delete order"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>

                          <div className="order-images-preview">
                            {order.items.slice(0, 3).map((item, i) => (
                              <div key={i} className="mini-product-thumb">
                                <img
                                  src={item.product.image}
                                  alt={item.product.name}
                                />
                                {item.quantity > 1 && (
                                  <span className="thumb-qty">
                                    {item.quantity}
                                  </span>
                                )}
                              </div>
                            ))}
                            {order.items.length > 3 && (
                              <div className="mini-product-thumb more">
                                +{order.items.length - 3}
                              </div>
                            )}
                          </div>

                          <div className="order-footer">
                            <p className="order-total">
                              Total: <strong>${order.total}</strong>
                            </p>
                            <button
                              className="view-order-btn"
                              onClick={() => handleViewOrder(order)}
                            >
                              View Result
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="no-orders">No orders yet</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Order Details Modal */}
        {selectedOrder && (
          <div className="order-details-overlay" onClick={closeOrderDetails}>
            <div
              className="order-details-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="order-details-header">
                <h2>Order Details</h2>
                <button
                  className="order-details-close"
                  onClick={closeOrderDetails}
                >
                  ✕
                </button>
              </div>

              <div className="order-details-content">
                <div className="order-info-section">
                  <div className="order-info-row">
                    <span className="order-info-label">Order ID:</span>
                    <span className="order-info-value">
                      #{selectedOrder.id}
                    </span>
                  </div>
                  <div className="order-info-row">
                    <span className="order-info-label">Date:</span>
                    <span className="order-info-value">
                      {selectedOrder.date}
                    </span>
                  </div>
                  <div className="order-info-row">
                    <span className="order-info-label">Status:</span>
                    <span className="order-status-badge">
                      {selectedOrder.status || "Processing"}
                    </span>
                  </div>
                </div>

                <div className="order-items-section">
                  <h3>Items Ordered</h3>
                  <div className="order-items-list">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="order-item-detail">
                        <div className="order-item-image">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                          />
                        </div>
                        <div className="order-item-info">
                          <h4>{item.product.name}</h4>
                          <p>{item.product.description}</p>
                          <div className="order-item-meta">
                            <span>Quantity: {item.quantity}</span>
                            <span>${item.product.price} each</span>
                          </div>
                        </div>
                        <div className="order-item-total">
                          <strong>${item.product.price * item.quantity}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="order-summary-section">
                  <div className="order-total-row">
                    <span>Total Amount:</span>
                    <span className="order-grand-total">
                      ${selectedOrder.total}
                    </span>
                  </div>
                </div>

                <div className="customer-info-section">
                  <h3>Customer Information</h3>
                  <div className="customer-info-grid">
                    <div className="customer-info-item">
                      <span className="customer-info-label">Name:</span>
                      <span className="customer-info-value">
                        {selectedOrder.customer.fullName}
                      </span>
                    </div>
                    <div className="customer-info-item">
                      <span className="customer-info-label">Email:</span>
                      <span className="customer-info-value">
                        {selectedOrder.customer.email}
                      </span>
                    </div>
                    <div className="customer-info-item">
                      <span className="customer-info-label">Phone:</span>
                      <span className="customer-info-value">
                        {selectedOrder.customer.phone}
                      </span>
                    </div>
                    <div className="customer-info-item">
                      <span className="customer-info-label">Address:</span>
                      <span className="customer-info-value">
                        {selectedOrder.customer.address}
                      </span>
                    </div>
                    <div className="customer-info-item">
                      <span className="customer-info-label">City:</span>
                      <span className="customer-info-value">
                        {selectedOrder.customer.city}
                      </span>
                    </div>
                    <div className="customer-info-item">
                      <span className="customer-info-label">Zip Code:</span>
                      <span className="customer-info-value">
                        {selectedOrder.customer.zipCode}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <section id="home" className="hero">
          <div className="hero-content">
            <p className="hero-tag">YOUR PERFECT SETUP STARTS HERE</p>
            <h2 className="hero-title">
              Build. Buy. <br /> Game. <span>Repeat.</span>
            </h2>
            <p className="hero-desc">
              Top quality PC parts, powerful laptops and cool gadgets,
              everything you need in one place.
            </p>
            <div className="hero-buttons">
              <a className="btn secondary" href="#shop">
                SHOP NOW
              </a>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://backend.pcd.com.sa/uploads/Gemini_Generated_Image_uvkmcsuvkmcsuvkm_a945361b97.jpeg"
              alt="pc"
            />
          </div>
        </section>

        <Shop
          cart={cart}
          cartCount={cartCount}
          cartTotal={cartTotal}
          groupedCart={groupedCart}
          addToCart={addToCart}
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
          onOrderConfirm={handleOrderConfirm}
        />

        <section id="about" className="promo">
          <div className="promo-content">
            <p>ABOUT PC BUDDY</p>
            <h2>Build your dream setup with confidence</h2>
            <p>
              We help gamers and creators find the right components, bundles,
              and support for every budget.
            </p>
          </div>
          <div className="promo-image"></div>
        </section>

        <section id="services" className="categories">
          <p className="section-tag">OUR SERVICES</p>
          <h2 className="section-title">What we offer</h2>
          <div className="category-grid">
            <div className="category-card">
              <h3>Custom Builds</h3>
              <p>Tailored PC setups optimized for performance and value.</p>
            </div>
            <div className="category-card">
              <h3>Fast Shipping</h3>
              <p>
                Reliable delivery so your hardware arrives when you need it.
              </p>
            </div>
            <div className="category-card">
              <h3>Support</h3>
              <p>Expert help with setup, upgrades, and troubleshooting.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="categories">
          <p className="section-tag">GET IN TOUCH</p>
          <h2 className="section-title">Ready to start shopping?</h2>
          <p>
            Contact our team to build your perfect PC or learn about the latest
            deals.
          </p>
        </section>
      </main>
    </>
  );
}

export default App;
