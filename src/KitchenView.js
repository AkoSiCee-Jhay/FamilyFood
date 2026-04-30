import React, { useState } from 'react';
import { useOrders } from './hooks/useOrders';
import { KitchenStatusColumn } from './components/kitchen/KitchenStatusColumn';
import { KitchenModals } from './components/kitchen/KitchenModals';

const statusList = ['queue', 'pending', 'preparing', 'ready', 'serve'];

const KitchenView = () => {
  const [orders, setOrders] = useOrders();
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [completedOrderId, setCompletedOrderId] = useState('');
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [orderToComplete, setOrderToComplete] = useState(null);

  const toggleItemCheck = (orderId, itemName) => {
    setOrders(prev => prev.map(order => {
      if (order.orderId === orderId) {
        const updatedItems = order.items.map(item =>
          item.name === itemName ? { ...item, checked: !item.checked } : item
        );
        return { ...order, items: updatedItems };
      }
      return order;
    }));
  };

  const onDragStart = (e, id) => {
    e.dataTransfer.setData("orderId", id);
  };

  const onDragOver = (e) => e.preventDefault();

  const onDrop = (e, targetStatus) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("orderId");
    const order = orders.find(o => String(o.orderId) === String(id));

    if (!order) return;

    const currentIndex = statusList.indexOf(order.status);
    const targetIndex = statusList.indexOf(targetStatus);

    if (targetIndex === currentIndex + 1) {
      // Validation moved to PREPARING column instead of PENDING
      if (order.status === 'preparing' && targetStatus === 'ready') {
        const allChecked = order.items.every(item => item.checked);
        if (!allChecked) {
          setShowValidationModal(true);
          return;
        }
      }
      setOrders(prev => prev.map(o =>
        String(o.orderId) === String(id) ? { ...o, status: targetStatus } : o
      ));
    }
  };

  const handleServe = (id) => {
    setOrders(prev => prev.map(o =>
      String(o.orderId) === String(id) ? { ...o, status: 'serve' } : o
    ));
  };

  const executeDelete = () => {
    setOrders(prev => prev.filter(o => o.orderId !== orderToDelete));
    setOrderToDelete(null);
  };

  const executeComplete = () => {
    if (orderToComplete) {
      setCompletedOrderId(orderToComplete);
      setOrders((prev) =>
        prev.map((order) => {
          if (order.orderId === orderToComplete) {
            return {
              ...order,
              status: 'completed',
              completedAt: new Date().toISOString(),
            };
          }
          return order;
        })
      );
      setOrderToComplete(null);
      setShowSuccessModal(true);
    }
  };

  return (
    <div className="kitchen-wrapper">
      <div id="dashboard">
        {statusList.map((status) => (
          <KitchenStatusColumn
            key={status}
            status={status}
            orders={orders}
            onDragOver={onDragOver}
            onDrop={onDrop}
            onDragStart={onDragStart}
            toggleItemCheck={toggleItemCheck}
            setOrderToDelete={setOrderToDelete}
            setOrderToComplete={setOrderToComplete}
            handleServe={handleServe}
          />
        ))}
      </div>

      <KitchenModals
        orderToDelete={orderToDelete}
        setOrderToDelete={setOrderToDelete}
        executeDelete={executeDelete}
        orderToComplete={orderToComplete}
        setOrderToComplete={setOrderToComplete}
        executeComplete={executeComplete}
        showValidationModal={showValidationModal}
        setShowValidationModal={setShowValidationModal}
        showSuccessModal={showSuccessModal}
        setShowSuccessModal={setShowSuccessModal}
        completedOrderId={completedOrderId}
      />
    </div>
  );
};

export default KitchenView;