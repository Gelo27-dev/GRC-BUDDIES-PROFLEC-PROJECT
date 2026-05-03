import { useState } from "react";

function CheckoutForm({ groupedCart, cartTotal, onOrderConfirm, onSuccess }) {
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
    if (!Object.keys(groupedCart).length) {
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
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      zipCode: "",
    });
    onSuccess();
  };

  const handleCloseCheckout = () => {
    setShowCheckout(false);
    setFormErrors({});
  };

  return (
    <>
      <div className="order-summary">
        <p>
          Cart items: <strong>{Object.keys(groupedCart).length}</strong>
        </p>
        <button className="btn secondary" onClick={handleCheckout}>
          Order Now
        </button>
      </div>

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
                    <span>₱{product.price * quantity}</span>
                  </div>
                ))}
                <div className="checkout-total">
                  <span>Total:</span>
                  <span>₱{cartTotal}</span>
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
                    placeholder="Enter Name"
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
                    placeholder="Angelo@example.com"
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
                    placeholder="+63 (555) 123-4567"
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
                    placeholder="Address"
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
                      placeholder="Manila City"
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
                      placeholder="1000"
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

export default CheckoutForm;