import { useState, useEffect } from "react";

export function useOrderHistory() {
  const [orderHistory, setOrderHistory] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Load order history from localStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem("orderHistory");
    if (savedOrders) {
      setOrderHistory(JSON.parse(savedOrders));
    }
  }, []);

  const handleOrderConfirm = (orderData) => {
    const orderWithStatus = {
      ...orderData,
      id: Date.now(),
      status: "Confirmed", // Initial status
    };
    const updatedHistory = [orderWithStatus, ...orderHistory];
    setOrderHistory(updatedHistory);
    localStorage.setItem("orderHistory", JSON.stringify(updatedHistory));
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

  return {
    orderHistory,
    selectedOrder,
    handleOrderConfirm,
    handleViewOrder,
    closeOrderDetails,
    handleDeleteOrder,
  };
}