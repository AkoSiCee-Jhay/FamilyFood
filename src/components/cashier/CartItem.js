import React from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';

export const CartItem = ({ item, onQtyChange, onRemove }) => {
  const handleDragEnd = (_, info) => {
    if (info.offset.x < -150) {
      onRemove(item.id);
    }
  };

  return (
    <motion.div
      className="cart-item"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.25}
      onDragEnd={handleDragEnd}
      initial={{ x: 0, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -120, opacity: 0, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
    >
      <div className="qty-row">
        <div className="qty-controls">
          <button className="qty-btn minus" onClick={(e) => { e.stopPropagation(); onQtyChange(item.id, -1); }}>
            <Minus size={16} />
          </button>
          <span className="qty-number">{item.qty}</span>
          <button className="qty-btn plus" onClick={(e) => { e.stopPropagation(); onQtyChange(item.id, 1); }}>
            <Plus size={16} />
          </button>
        </div>
        <div className="item-details">
          <div className="item-name">{item.name}</div>
          <small>{item.id}</small>
        </div>
      </div>
      <div className="item-actions">
        <div className="item-total">₱{(item.price * item.qty).toFixed(2)}</div>
        <button className="icon-btn remove-btn" onClick={(e) => { e.stopPropagation(); onRemove(item.id); }}>
          <Trash2 size={16} />
        </button>
      </div>
    </motion.div>
  );
};