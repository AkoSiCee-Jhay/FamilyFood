import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MenuSection } from './components/cashier/MenuSection';
import { OrderSidebar } from './components/cashier/OrderSidebar';
import { Modals } from './components/cashier/Modals';
import { useClock } from './hooks/useClock';
import { addOrderToKitchenQueue } from './utils/orderHelpers';
import { products } from './constants/products';

function Cashier() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [orderType, setOrderType] = useState('Dine In');
  const [discountEnabled, setDiscountEnabled] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [noticeMessage, setNoticeMessage] = useState('');
  const [pendingOrderId, setPendingOrderId] = useState(null);
  const { clock, date } = useClock();

  const handleAddItem = (productId) => {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === productId);
      if (existing) {
        return currentCart.map((item) =>
          item.id === productId ? { ...item, qty: item.qty + 1 } : item
        );
      }
      const product = products.find((product) => product.id === productId);
      return [...currentCart, { ...product, qty: 1 }];
    });
  };

  const handleQtyChange = (productId, adjustment) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId ? { ...item, qty: item.qty + adjustment } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
  };

  const subtotal = cart.reduce((total, item) => total + item.price * item.qty, 0);
  const vat = subtotal * 0.12;
  const grandTotal = discountEnabled ? (subtotal + vat) * 0.8 : subtotal + vat;

  const handleClearClick = () => {
    if (cart.length === 0) return;
    setActiveModal('clear');
  };

  const handleSubmit = () => {
    if (cart.length === 0) {
      setNoticeMessage('Please add items to the order first.');
      setActiveModal('notice');
      return;
    }
    setPendingOrderId(Math.floor(1000 + Math.random() * 9000));
    setActiveModal('complete');
  };

  const handleModalClose = (type, confirmed) => {
    if (type === 'clear') {
      setActiveModal(null);
      if (confirmed) {
        setCart([]);
        setDiscountEnabled(false);
        setNoticeMessage('The tray has been cleared successfully.');
        setActiveModal('notice');
      }
      return;
    }

    if (type === 'discount') {
      setActiveModal(null);
      if (!confirmed) {
        setDiscountEnabled(false);
      }
      return;
    }

    if (type === 'complete') {
      setActiveModal(null);
      if (confirmed) {
        const newOrder = {
          orderId: pendingOrderId,
          table: 'TBD',
          items: cart.map(item => ({
            name: `${item.qty}x ${item.name}`,
            qty: item.qty,
            price: item.price,
            checked: false,
          })),
          status: 'queue',
          type: orderType,
          date: date || new Date().toLocaleDateString([], { year: 'numeric', month: '2-digit', day: '2-digit' }),
          time: clock || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
          totalAmount: grandTotal,
          discount: discountEnabled,
        };

        try {
          addOrderToKitchenQueue(newOrder);
        } catch (error) {
          console.error('Failed to save kitchen queue order:', error);
        }

        setCart([]);
        setDiscountEnabled(false);
        setNoticeMessage(`Order #${pendingOrderId} has been queued. Please advise the customer to wait for preparation.`);
        setActiveModal('notice');
      }
      return;
    }

    if (type === 'notice') {
      setActiveModal(null);
      return;
    }
  };

  const handleDiscountToggle = (checked) => {
    setDiscountEnabled(checked);
    if (checked) {
      setActiveModal('discount');
    }
  };

  return (
    <div className="app-shell">
      <MenuSection
        category={category}
        setCategory={setCategory}
        query={query}
        setQuery={setQuery}
        onAdd={handleAddItem}
      />
      <OrderSidebar
        cart={cart}
        orderType={orderType}
        setOrderType={setOrderType}
        discountEnabled={discountEnabled}
        handleDiscountToggle={handleDiscountToggle}
        handleQtyChange={handleQtyChange}
        handleRemoveItem={handleRemoveItem}
        handleClearClick={handleClearClick}
        handleSubmit={handleSubmit}
        clock={clock}
        date={date}
      />
      <AnimatePresence>
        {activeModal && (
          <Modals
            activeModal={activeModal}
            message={noticeMessage}
            orderId={pendingOrderId}
            onClose={handleModalClose}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default Cashier;