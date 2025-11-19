import React, { createContext, useState, useContext } from "react";

const NotificationsContext = createContext();

export const useNotifications = () => useContext(NotificationsContext);

export const NotificationsProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Payment Processed",
      message: "Your Free Trial Subscription has been activated",
      type: "payment",
      read: false,
      timestamp: new Date().toLocaleString(),
    },
    {
      id: 2,
      title: "Token Updated",
      message: "Your account has been credited with 1000 tokens",
      type: "security",
      read: false,
      timestamp: new Date(Date.now() - 86400000).toLocaleString(), // 1 day ago
    },
    {
      id: 3,
      title: "API Key Generated",
      message: "Your new API key has been successfully generated",
      type: "security",
      read: true,
      timestamp: new Date(Date.now() - 172800000).toLocaleString(), // 2 days ago
    },
  ]);

  const markAllAsRead = () => {
    setNotifications(
      notifications.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const markAsRead = (id) => {
    setNotifications(
      notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications(
      notifications.filter((notification) => notification.id !== id)
    );
  };

  const value = {
    notifications,
    setNotifications,
    markAllAsRead,
    markAsRead,
    deleteNotification,
  };

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
};

export default NotificationsContext;
