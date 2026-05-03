function SuccessModal({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div className="success-overlay" onClick={onClose}>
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
                onClick={onClose}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default SuccessModal;