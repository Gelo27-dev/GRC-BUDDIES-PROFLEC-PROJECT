import { useState } from "react";

function SidebarMenu({ orderHistory, handleDeleteOrder, handleViewOrder }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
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
                            Total: <strong>₱{order.total}</strong>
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
    </>
  );
}

export default SidebarMenu;