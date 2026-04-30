import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CustomerServedGraphic } from './components/customer/CustomerServedGraphic';
import { STORAGE_KEY } from './constants/storageKeys';
import './styles/CustomerView.css';

const CustomerView = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const updateOrders = () => {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        try {
          setOrders(JSON.parse(data));
        } catch (e) {
          console.error("Error parsing orders", e);
        }
      }
    };

    updateOrders();
    window.addEventListener('storage', updateOrders);
    const interval = setInterval(updateOrders, 1000);

    return () => {
      window.removeEventListener('storage', updateOrders);
      clearInterval(interval);
    };
  }, []);

  const preparing = orders.filter(o =>
    o.status === 'pending' || o.status === 'preparing' || o.status === 'ready'
  );
  const serving = orders.filter(o => o.status === 'serve');

  const renderOrderItem = (o, isServingColumn) => {
    const orderTypeStr = (o.type || o.orderType || "").toUpperCase();
    const typeLabel = orderTypeStr.includes("TAKE") ? "T" : "D";
    const isPriority = o.isPriority === true || o.discount === true;

    return (
      <motion.li
        key={o.orderId}
        initial={isServingColumn ? { scale: 0.5, opacity: 0 } : { opacity: 0 }}
        animate={isServingColumn ? { scale: 1.2, opacity: 1 } : { opacity: 1 }}
        exit={{ opacity: 0, scale: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className={`order-number-item ${isServingColumn ? 'serving-item highlight-serving' : 'preparing-item'} ${isPriority ? 'priority-order' : ''}`}
      >
        <span className="order-id-text">{o.orderId}</span>
        <div className="indicator-stack">
          {isPriority && <span className="order-type-indicator priority-badge">P</span>}
          <span className="order-type-indicator">{typeLabel}</span>
        </div>
      </motion.li>
    );
  };

  return (
    <div className="customer-view-container">
      <header className="customer-header-row">
        <div className="status-label preparing-label">Now Preparing...</div>
        <div className="status-label serving-label">Now Serving...</div>
      </header>
      <main className="customer-main-content">
        <section className="column-section preparing-column">
          <ul className="order-number-list">
            <AnimatePresence>
              {preparing.map(o => renderOrderItem(o, false))}
            </AnimatePresence>
          </ul>
        </section>
        <section className="column-section serving-column">
          <div className="serving-content-wrapper">
            <ul className="order-number-list">
              <AnimatePresence>
                {serving.map(o => renderOrderItem(o, true))}
              </AnimatePresence>
            </ul>
            <div className="served-graphic-area">
              <CustomerServedGraphic />
              <p className="coming-to-you-text">coming to you</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="customer-footer">
        THANK YOU FOR DINING WITH US!
      </footer>
    </div>
  );
};

export default CustomerView;