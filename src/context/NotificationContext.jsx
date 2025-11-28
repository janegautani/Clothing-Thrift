import React, { createContext, useContext, useState, useCallback } from "react";
import Toast from "../components/Toast";

const NotificationContext = createContext();
export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const notify = useCallback((message, type = "success", ttl = 3000) => {
    const id = Date.now() + Math.random();
    const toast = { id, message, type };
    setToasts((s) => [...s, toast]);
    if (ttl > 0) {
      setTimeout(() => {
        setToasts((s) => s.filter((t) => t.id !== id));
      }, ttl);
    }
  }, []);

  const remove = useCallback((id) => {
    setToasts((s) => s.filter((t) => t.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <Toast toasts={toasts} remove={remove} />
    </NotificationContext.Provider>
  );
};

export default NotificationContext;
