import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ModalPortal } from '../common/ModalPortal';

const modalContentMap = {
  notice: ({ message }) => ({
    title: 'NOTICE',
    body: <p>{message}</p>,
    actions: [{ label: 'OKAY', action: 'close' }],
  }),
  clear: () => ({
    title: 'CONFIRMATION',
    body: <p>Are you sure you want to CLEAR ALL items from the tray?</p>,
    actions: [
      { label: 'NO, KEEP ITEMS', action: false },
      { label: 'YES, CLEAR ALL', action: true },
    ],
  }),
  discount: () => ({
    title: 'DISCOUNT',
    body: (
      <div className="modal-copy">
        <p>
          <strong>R.A. No. 9994 :</strong> If the group of diners is composed entirely of senior citizens,
          all of whom present valid senior citizens IDs, each shall be entitled to a 20% discount and
          exemption from Value Added Tax.
        </p>
        <p>
          <strong>R.A. No. 10754 :</strong> At least twenty percent (20%) discount and exemption from the
          value-added tax (VAT), if applicable, on the following sale of goods and services for the
          exclusive use and enjoyment or availment of the PWD.
        </p>
        <h3>ADD DISCOUNT THIS TIME FOR CUSTOMER?</h3>
      </div>
    ),
    actions: [
      { label: 'NO, SKIP IT', action: false },
      { label: 'YES, APPLY', action: true },
    ],
  }),
  complete: ({ orderId }) => ({
    title: `SUBMIT ORDER ${orderId ? `#${orderId}` : '#----'}?`,
    body: (
      <div className="modal-copy">
        <p>This will send the order details directly to the <strong>Kitchen</strong> for preparation.</p>
        <p>The customer will be notified to wait until the kitchen staff has finished preparing the meal.</p>
        <p className="strong">PROCEED WITH THIS ORDER?</p>
      </div>
    ),
    actions: [
      { label: 'NO, GO BACK', action: false },
      { label: 'YES, SUBMIT', action: true },
    ],
  }),
};

export const Modals = ({ activeModal, message, orderId, onClose }) => {
  if (!activeModal) return null;

  const content = modalContentMap[activeModal]({ message, orderId });
  if (!content) return null;

  const handleAction = (action) => {
    if (action === 'close') {
      onClose(activeModal);
    } else {
      onClose(activeModal, action);
    }
  };

  return (
    <ModalPortal>
      <motion.div
        className="modal-overlay"
        onClick={() => onClose(activeModal, false)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="modal-box"
          onClick={(event) => event.stopPropagation()}
          initial={{ y: -20, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -20, opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <h2 className="modal-title">{content.title}</h2>
          <div className="modal-body">{content.body}</div>
          <div className="modal-actions">
            {content.actions.map((action) => (
              <button
                key={action.label}
                type="button"
                className={`modal-btn ${action.label.startsWith('YES') ? 'yes' : 'no'}`}
                onClick={() => handleAction(action.action)}
              >
                {action.label}
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </ModalPortal>
  );
};