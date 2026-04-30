import React from 'react';
import { Trash2, Check } from 'lucide-react';

export const KitchenStatusColumn = ({ 
  status, 
  orders, 
  onDragOver, 
  onDrop, 
  onDragStart,
  toggleItemCheck,
  setOrderToDelete,
  setOrderToComplete,
  handleServe
}) => {
  const statusLabels = {
    queue: 'QUEUE',
    pending: 'PENDING',
    preparing: 'PREPARING',
    ready: 'READY',
    serve: 'SERVE'
  };

  return (
    <div
      className="status-column"
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, status)}
    >
      <div className="status-header">{statusLabels[status] || status.toUpperCase()}</div>
      <div className="card-container">
        {orders.filter(o => o.status === status).map(o => {
          // Check if all items are checked - used for locking in PREPARING column
          const allChecked = o.items.every(item => item.checked);
          // Lock the card in PREPARING column if not all items are checked
          const isLocked = status === 'preparing' && !allChecked;

          return (
            <div
              key={o.orderId}
              className={`order-card ${isLocked ? 'is-locked' : 'is-ready'} ${status === 'serve' ? 'served-ticket' : ''}`}
              draggable={!isLocked && status !== 'serve'}
              onDragStart={(e) => onDragStart(e, o.orderId)}
            >
              {o.discount && <div className="priority-banner">PRIORITY</div>}

              <div className="card-top" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                  <strong style={{ fontSize: '1.1rem' }}>
                    #{o.type?.includes('Take') ? `T-${o.orderId}` : `D-${o.orderId}`}
                  </strong>
                  {status === 'serve' ? (
                    <button className="delete-btn complete-btn" onClick={() => setOrderToComplete(o.orderId)}>
                      <Check size={18} />
                    </button>
                  ) : (
                    <button className="delete-btn" onClick={() => setOrderToDelete(o.orderId)}>
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
                <span className={`type-tag ${(o.type || '').toLowerCase().replace(/\s+/g, '-')}`}>
                  {(o.type || 'DINE IN').toUpperCase()}
                </span>
              </div>

              <div className="order-meta">
                <span>{o.date || 'DATE N/A'}</span>
                <span>{o.time || 'TIME N/A'}</span>
              </div>

              {status !== 'serve' && (
                <div className="order-total-row">
                  <span>Order Total</span>
                  <strong>₱{((o.totalAmount != null ? o.totalAmount : o.items.reduce((sum, item) => sum + (item.price ?? 0) * (item.qty ?? 1), 0))).toFixed(2)}</strong>
                </div>
              )}

              {/* CHECKLIST MOVED TO PREPARING COLUMN */}
              {status === 'preparing' ? (
                <div className="checklist">
                  {o.items.map((item, idx) => (
                    <label key={idx} className="check-item">
                      <input
                        type="checkbox"
                        checked={!!item.checked}
                        onChange={() => toggleItemCheck(o.orderId, item.name)}
                      />
                      <span className={item.checked ? 'strikethrough' : ''}>{item.name}</span>
                    </label>
                  ))}
                </div>
              ) : status === 'serve' ? (
                <div className="now-serving-box">
                  <h2 className="order-number-display">#ORD-{o.orderId}</h2>
                  <p className="pickup-text">PICKUP AT COUNTER</p>
                </div>
              ) : (
                <ul className="items-static">
                  {o.items.map((item, i) => (
                    <li
                      key={i}
                      className={item.checked ? 'item-done' : ''}
                      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                    >
                      <span>{item.name}</span>
                      {item.checked && (
                        <Check size={14} className="item-check-indicator" style={{ color: '#2ecc71' }} />
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {status === 'ready' && (
                <button className="serve-btn" onClick={() => handleServe(o.orderId)}>
                  SERVE ORDER
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};