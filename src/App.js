import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Kitchen from './Kitchen';
import CustomerView from './CustomerView';
import Cashier from './Cashier';
import LoginAccess from './LoginAccess';
import { ProtectedLayout } from './components/common/ProtectedLayout';
import { pageVariants, pageTransition } from './components/common/PageTransitions';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate to="/cashier" replace />
              ) : (
                <motion.div
                  key="login"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={pageVariants}
                  transition={pageTransition}
                >
                  <LoginAccess onLogin={() => setIsAuthenticated(true)} />
                </motion.div>
              )
            }
          />
          <Route path="/cashier" element={
            <ProtectedLayout isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated}>
              <Cashier />
            </ProtectedLayout>
          } />
          <Route path="/kitchen" element={
            <ProtectedLayout isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated}>
              <Kitchen />
            </ProtectedLayout>
          } />
          <Route path="/customer" element={
            <ProtectedLayout isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated}>
              <CustomerView />
            </ProtectedLayout>
          } />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}

export default App;