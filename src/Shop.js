import { useMemo, useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Intel Core i9-13900K Processor",
    price: 589,
    description: "24-core ultra-fast CPU for gaming and content creation.",
    category: "CPU",
    image:
      "https://images.unsplash.com/photo-1591290619647-a1fa0c8d5b5f?w=420&h=240&fit=crop",
  },
  {
    id: 2,
    name: "AMD Ryzen 9 7950X3D",
    price: 549,
    description: "16-core processor with 3D V-Cache for extreme gaming.",
    category: "CPU",
    image:
      "https://images.unsplash.com/photo-1591290619647-a1fa0c8d5b5f?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 3,
    name: "NVIDIA RTX 4090 Graphics Card",
    price: 1999,
    description: "Ultimate gaming GPU with 24GB VRAM and full ray tracing.",
    category: "GPU",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop",
  },
  {
    id: 4,
    name: "NVIDIA RTX 4080 Graphics Card",
    price: 1199,
    description: "High-end gaming GPU for 4K and ray tracing at high FPS.",
    category: "GPU",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 5,
    name: "NVIDIA RTX 4070 Graphics Card",
    price: 599,
    description: "Excellent 1440p and 4K gaming performance with ray tracing.",
    category: "GPU",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=70",
  },
  {
    id: 6,
    name: "ASUS ROG STRIX Z790-E Motherboard",
    price: 349,
    description: "Premium Intel LGA1700 socket with PCIe 5.0 support.",
    category: "Motherboard",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=60",
  },
  {
    id: 7,
    name: "MSI MPG B850 Gaming Edge Motherboard",
    price: 299,
    description: "AMD AM5 socket motherboard with WiFi 6E and PCIe 5.0.",
    category: "Motherboard",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=50",
  },
  {
    id: 8,
    name: "64GB DDR5 Memory Kit (2x32GB)",
    price: 299,
    description: "Ultra-fast DDR5 memory for gaming and productivity.",
    category: "Memory",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=40",
  },
  {
    id: 9,
    name: "32GB DDR5 Memory Kit (2x16GB)",
    price: 149,
    description: "Fast DDR5 RAM for gaming and content creation.",
    category: "Memory",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=30",
  },
  {
    id: 10,
    name: "16GB DDR5 Memory Kit",
    price: 79,
    description: "Reliable DDR5 memory for everyday computing.",
    category: "Memory",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=20",
  },
  {
    id: 11,
    name: "Samsung 990 Pro NVMe SSD 4TB",
    price: 399,
    description: "Ultra-fast PCIe 4.0 NVMe with blazing speeds.",
    category: "Storage",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=10",
  },
  {
    id: 12,
    name: "WD Black SN850X NVMe SSD 2TB",
    price: 189,
    description: "High-performance PCIe 4.0 SSD for gaming.",
    category: "Storage",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop",
  },
  {
    id: 13,
    name: "NZXT Kraken Z73 AIO Cooler",
    price: 299,
    description: "360mm all-in-one liquid cooler with LCD display.",
    category: "Cooling",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=90",
  },
  {
    id: 14,
    name: "Corsair H150i Elite Capellix AIO",
    price: 249,
    description: "360mm liquid cooler with RGB lighting.",
    category: "Cooling",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=85",
  },
  {
    id: 15,
    name: "Noctua NH-D15 Air Cooler",
    price: 99,
    description: "Quiet and efficient dual-tower CPU cooler.",
    category: "Cooling",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=75",
  },
  {
    id: 16,
    name: "Corsair RM1000x 1000W Power Supply",
    price: 199,
    description: "80+ Gold certified fully modular PSU.",
    category: "Power",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=65",
  },
  {
    id: 17,
    name: "EVGA SuperNOVA 850W Gold PSU",
    price: 129,
    description: "Reliable 80+ Gold power supply for high-end builds.",
    category: "Power",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=55",
  },
  {
    id: 18,
    name: "Lian Li O11 Dynamic EVO Case",
    price: 189,
    description: "Dual-chamber ATX case with tempered glass and great airflow.",
    category: "Case",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=45",
  },
  {
    id: 19,
    name: "Corsair Crystal 460X RGB Case",
    price: 149,
    description: "Compact ATX case with tempered glass and RGB lighting.",
    category: "Case",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=35",
  },
  {
    id: 20,
    name: "NZXT H710i Smart Case",
    price: 169,
    description: "Modern ATX case with smart device integration.",
    category: "Case",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=25",
  },
  {
    id: 21,
    name: "Corsair ML120 RGB Fans (3 Pack)",
    price: 99,
    description: "Premium 120mm RGB fans for silent cooling.",
    category: "Fans",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=15",
  },
  {
    id: 22,
    name: "Noctua NF-A12x25 Fans (3 Pack)",
    price: 79,
    description: "Ultra-quiet 120mm premium cooling fans.",
    category: "Fans",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=5",
  },
  {
    id: 23,
    name: "LG 27GP850 Gaming Monitor 1440p 165Hz",
    price: 349,
    description: "High-refresh gaming monitor with Nano IPS panel.",
    category: "Monitors",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop",
  },
  {
    id: 24,
    name: "ASUS VP28UQG 4K Gaming Monitor",
    price: 499,
    description: "28-inch 4K UHD display with FreeSync Premium.",
    category: "Monitors",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 25,
    name: "Corsair K95 Platinum Mechanical Keyboard",
    price: 229,
    description: "Premium RGB mechanical keyboard with macro keys.",
    category: "Peripherals",
    image:
      "https://images.unsplash.com/photo-1587829191301-399ff619dd2c?w=420&h=240&fit=crop",
  },
  {
    id: 26,
    name: "Logitech MX Master 3S Mouse",
    price: 99,
    description: "Advanced wireless mouse for productivity and gaming.",
    category: "Peripherals",
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=420&h=240&fit=crop",
  },
  {
    id: 27,
    name: "SteelSeries QcK XXL Mousepad",
    price: 29,
    description: "Extra-large gaming mousepad for precision.",
    category: "Peripherals",
    image:
      "https://images.unsplash.com/photo-1587829191301-399ff619dd2c?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 28,
    name: "HyperX Cloud Stinger 2 Headset",
    price: 79,
    description: "Comfortable gaming headset with surround sound.",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=420&h=240&fit=crop",
  },
  {
    id: 29,
    name: "Corsair Virtuoso RGB Wireless Headset",
    price: 149,
    description: "Premium wireless gaming headset with premium audio.",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 30,
    name: "Ultimate Gaming PC Bundle",
    price: 3499,
    description: "Complete premium gaming setup with all components.",
    category: "Bundles",
    image:
      "https://images.unsplash.com/photo-1587829191301-399ff619dd2c?w=420&h=240&fit=crop",
  },
];

function Shop() {
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
  });
  const [formErrors, setFormErrors] = useState({});

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const getProductById = (productId) =>
    products.find((product) => product.id === productId);

  const increaseQuantity = (productId) => {
    const product = getProductById(productId);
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = "Full name is required";
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    )
      errors.email = "Valid email is required";
    if (
      !formData.phone.trim() ||
      !/^[0-9\-\+\s\(\)]{10,}$/.test(formData.phone)
    )
      errors.phone = "Valid phone number is required";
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

    window.alert(
      `Order confirmed!\n\nName: ${formData.fullName}\nEmail: ${formData.email}\nAddress: ${formData.address}, ${formData.city} ${formData.zipCode}\n\nItems: ${cartCount}\nTotal: $${cartTotal}\n\nThank you for your order!`,
    );
    setCart([]);
    setShowCheckout(false);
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
          <div className="shop-actions">
            <button className="btn primary">View All Deals</button>
            <button className="btn secondary">Build Your PC</button>
          </div>
        </div>

        <div className="category-row">
          <div className="category-pill">
            <span>CPUs</span>
          </div>
          <div className="category-pill">
            <span>GPUs</span>
          </div>
          <div className="category-pill">
            <span>Storage</span>
          </div>
          <div className="category-pill">
            <span>Cooling</span>
          </div>
          <div className="category-pill">
            <span>Cases</span>
          </div>
          <div className="category-pill">
            <span>Peripherals</span>
          </div>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card shop-card">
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
                        onClick={() => increaseQuantity(product.id)}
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
    </>
  );
}

export default Shop;
