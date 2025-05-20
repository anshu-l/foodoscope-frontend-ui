import React, { createContext, useState, useContext } from 'react';

const NotificationsContext = createContext();

export const useNotifications = () => useContext(NotificationsContext);

export const NotificationsProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    // {
    //   id: 1,
    //   title: "Payment Processed",
    //   message: "Your Free Trial Subscription has been activated",
    //   type: "payment",
    //   read: false
    // },
    // {
    //   id: 2,
    //   title: "Token Updated",
    //   message: "Your account has been credited with 1000 tokens",
    //   type: "security",
    //   read: false
    // }
  ]);

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({
      ...notification,
      read: true
    })));
  };
  
  const markAsRead = (id) => {
    setNotifications(
      notifications.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };
  
  const deleteNotification = (id) => {
    setNotifications(
      notifications.filter(notification => notification.id !== id)
    );
  };

  const value = {
    notifications,
    setNotifications,
    markAllAsRead,
    markAsRead,
    deleteNotification
  };

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
};

export default NotificationsContext; 