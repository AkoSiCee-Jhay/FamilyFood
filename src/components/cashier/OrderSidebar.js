import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { CartItem } from './CartItem';
import { calculateSubtotal, calculateVAT, calculateGrandTotal } from '../../utils/priceHelpers';

export const OrderSidebar = ({
  cart,
  orderType,
  setOrderType,
  discountEnabled,
  handleDiscountToggle,
  handleQtyChange,
  handleRemoveItem,
  handleClearClick,
  handleSubmit,
  clock,
  date
}) => {
  const subtotal = calculateSubtotal(cart);
  const vat = calculateVAT(subtotal);
  const grandTotal = calculateGrandTotal(subtotal, vat, discountEnabled);

  return (
    <aside className="order-sidebar">
      <div className="order-header">
        <div>
          <span className="order-title">CURRENT ORDER</span>
        </div>
        <div className="terminal-clock-group">
          <div className="terminal-date">{date || '--/--/----'}</div>
          <span id="terminal-clock">{clock || '--:--:-- --'}</span>
        </div>
      </div>

      <div className="cart-container">
        {cart.length === 0 ? (
          <div className="empty-cart">No items selected</div>
        ) : (
          <AnimatePresence initial={false}>
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onQtyChange={handleQtyChange}
                onRemove={handleRemoveItem}
              />
            ))}
          </AnimatePresence>
        )}
      </div>

      <div className="order-footer">
        <div className="order-type-selection">
          <label className="type-option">
            <input
              type="radio"
              name="order-type"
              value="Dine In"
              checked={orderType === 'Dine In'}
              onChange={() => setOrderType('Dine In')}
            />
            DINE IN
          </label>
          <label className="type-option">
            <input
              type="radio"
              name="order-type"
              value="Take Out"
              checked={orderType === 'Take Out'}
              onChange={() => setOrderType('Take Out')}
            />
            TAKE OUT
          </label>
        </div>

        <div className="summary-line">
          <span>Subtotal</span>
          <span>₱{subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-line secondary">
          <span>VAT (12%)</span>
          <span>₱{vat.toFixed(2)}</span>
        </div>
        <div className="summary-line discount-check">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={discountEnabled}
              onChange={(event) => handleDiscountToggle(event.target.checked)}
            />
            Senior/PWD Discount
          </label>
        </div>
        <div className="summary-line grand-total">
          <span>TOTAL</span>
          <span>₱{grandTotal.toFixed(2)}</span>
        </div>

        <div className="button-row">
          <button className="checkout-btn clear-btn" onClick={handleClearClick}>
            CLEAR ALL
          </button>
          <button className="checkout-btn submit-btn" onClick={handleSubmit}>
            SUBMIT ORDER
          </button>
        </div>
      </div>
    </aside>
  );
};