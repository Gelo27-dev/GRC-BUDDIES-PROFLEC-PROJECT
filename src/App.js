import "./styles/App.css";
import { useState } from "react";
import Shop from "./components/Shop";
import Navbar from "./components/header";
import SidebarMenu from "./components/SidebarMenu";
import OrderDetailsModal from "./components/OrderDetailsModal";
import Hero from "./components/Hero";
import Services from "./components/Services";
import { useCart } from "./hooks/useCart";
import { useOrderHistory } from "./hooks/useOrderHistory";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartHook = useCart();
  const orderHistoryHook = useOrderHistory();

  return (
    <>
      <Navbar cartCount={cartHook.cartCount} />
      <main id="main-content">
        <SidebarMenu
          orderHistory={orderHistoryHook.orderHistory}
          handleDeleteOrder={orderHistoryHook.handleDeleteOrder}
          handleViewOrder={orderHistoryHook.handleViewOrder}
        />

        <OrderDetailsModal
          selectedOrder={orderHistoryHook.selectedOrder}
          closeOrderDetails={orderHistoryHook.closeOrderDetails}
        />

        <Hero />

        <Shop
          cart={cartHook.cart}
          cartCount={cartHook.cartCount}
          cartTotal={cartHook.cartTotal}
          groupedCart={cartHook.groupedCart}
          addToCart={cartHook.addToCart}
          increaseQuantity={cartHook.increaseQuantity}
          decreaseQuantity={cartHook.decreaseQuantity}
          removeFromCart={cartHook.removeFromCart}
          clearCart={cartHook.clearCart}
          onOrderConfirm={orderHistoryHook.handleOrderConfirm}
        />

        <Services />
      </main>
    </>
  );
}

export default App;
