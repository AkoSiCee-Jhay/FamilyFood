import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { pageVariants, pageTransition } from './PageTransitions';

const navStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  background: '#3d2b1f',
  padding: '10px 20px',
  borderBottom: 'none',
  zIndex: 10
};

const tabLinkStyle = (isActive) => ({
  display: 'inline-block',
  textAlign: 'center'
});

export const ProtectedLayout = ({ isAuthenticated, setIsAuthenticated, children }) => {
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return (
    <div className="system-wrapper" style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      width: '100vw',
      overflow: 'hidden'
    }}>
      <nav className="tab-navigation" style={navStyle}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <Link 
            to="/cashier" 
            className={`nav-tab-item ${location.pathname === '/cashier' ? 'active' : ''}`}
            style={tabLinkStyle(location.pathname === '/cashier')}
          >
            CASHIER SYSTEM
          </Link>
          <Link 
            to="/kitchen" 
            className={`nav-tab-item ${location.pathname === '/kitchen' ? 'active' : ''}`}
            style={tabLinkStyle(location.pathname === '/kitchen')}
          >
            KITCHEN SYSTEM
          </Link>
          <Link 
            to="/customer" 
            className={`nav-tab-item ${location.pathname === '/customer' ? 'active' : ''}`}
            style={tabLinkStyle(location.pathname === '/customer')}
          >
            CUSTOMER VIEW
          </Link>
        </div>
        <button 
          onClick={() => setIsAuthenticated(false)} 
          className="logout-btn"
        >
          LOGOUT
        </button>
      </nav>
      <main className="tab-content" style={{
        flex: 1,
        position: 'relative',
        overflowY: 'auto',
        overflowX: 'hidden'
      }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
            style={{
              height: '100%',
              width: '100%'
            }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};