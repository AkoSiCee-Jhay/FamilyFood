import { STORAGE_KEY } from '../constants/storageKeys';

export const addOrderToKitchenQueue = (newOrder) => {
  const existingOrders = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const updatedOrders = [...existingOrders, newOrder];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedOrders));
  window.dispatchEvent(new Event('storage'));
};

export const getOrdersFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved || saved === "undefined") return [];
    return JSON.parse(saved);
  } catch (err) {
    console.error("Failed to parse local storage:", err);
    return [];
  }
};

export const saveOrdersToStorage = (orders) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
};