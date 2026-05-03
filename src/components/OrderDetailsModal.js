function OrderDetailsModal({ selectedOrder, closeOrderDetails }) {
  if (!selectedOrder) return null;

  return (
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
                      <span>₱{item.product.price} each</span>
                    </div>
                  </div>
                  <div className="order-item-total">
                    <strong>₱{item.product.price * item.quantity}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-summary-section">
            <div className="order-total-row">
              <span>Total Amount:</span>
              <span className="order-grand-total">
                ₱{selectedOrder.total}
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
  );
}

export default OrderDetailsModal;