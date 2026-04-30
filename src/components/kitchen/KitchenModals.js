import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const KitchenModals = ({
  orderToDelete,
  setOrderToDelete,
  executeDelete,
  orderToComplete,
  setOrderToComplete,
  executeComplete,
  showValidationModal,
  setShowValidationModal,
  showSuccessModal,
  setShowSuccessModal,
  completedOrderId
}) => {
  return (
    <AnimatePresence>
      {orderToDelete && (
        <div className="modal-overlay" key="delete-modal">
          <motion.div
            className="modal-box"
            initial={{ y: -20, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0, scale: 0.96 }}
          >
            <h2 className="modal-title">CANCEL ORDER</h2>
            <div className="modal-body">
              <p style={{ textAlign: 'center' }}>
                Are you sure you want to remove <strong>Order #{orderToDelete}</strong> from the kitchen queue?
                This action cannot be undone.
              </p>
            </div>
            <div className="modal-actions">
              <button className="modal-btn no" onClick={() => setOrderToDelete(null)}>NO, KEEP IT</button>
              <button className="modal-btn yes" onClick={executeDelete}>YES, CANCEL</button>
            </div>
          </motion.div>
        </div>
      )}

      {orderToComplete && (
        <div className="modal-overlay" key="complete-modal">
          <motion.div
            className="modal-box complete-modal"
            initial={{ y: -20, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <h2 className="modal-title success-title">READY TO SERVE?</h2>
            <div className="modal-body">
              <p style={{ textAlign: 'center' }}>
                Is <strong>Order #{orderToComplete}</strong> finished? <br />
                This will notify the customer in the <strong>Customer View</strong>.
              </p>
            </div>
            <div className="modal-actions">
              <button className="modal-btn no" onClick={() => setOrderToComplete(null)}>
                NO, NOT YET
              </button>
              <button className="modal-btn yes-complete" onClick={executeComplete}>
                YES, DONE!
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {showValidationModal && (
        <div className="modal-overlay" key="validation-modal">
          <motion.div
            className="modal-box validation-modal"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <h2 className="modal-title alert-title">ATTENTION</h2>
            <div className="modal-body">
              <p style={{ textAlign: 'center' }}>
                Please check <strong>all items</strong> in the list before moving this order to <strong>Preparing</strong>.
              </p>
            </div>
            <div className="modal-actions">
              <button className="modal-btn yes-complete" onClick={() => setShowValidationModal(false)}>
                OK, GOT IT
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {showSuccessModal && (
        <div className="modal-overlay" key="success-modal">
          <motion.div
            className="modal-box success-notice-box"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <h2 className="modal-title success-title">NOTICE</h2>
            <div className="modal-body">
              <p style={{ textAlign: 'center' }}>
                Order <strong>#{completedOrderId}</strong> has been cleared. <br />
                Please advise the customer to wait for their order.
              </p>
            </div>
            <div className="modal-actions">
              <button className="modal-btn yes-complete" onClick={() => setShowSuccessModal(false)}>
                CONTINUE
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};