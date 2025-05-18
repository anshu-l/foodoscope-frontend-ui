import React, { createContext, useState, useContext } from 'react';

const NotificationsContext = createContext();

export const useNotifications = () => useContext(NotificationsContext);

export const NotificationsProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "API Usage Limit",
      message: "You've reached 80% of your monthly API limit",
      timestamp: "2 hours ago",
      type: "warning",
      read: false
    },
    {
      id: 2,
      title: "Payment Processed",
      message: "Your monthly subscription has been processed",
      timestamp: "1 day ago",
      type: "payment",
      read: false
    },
    {
      id: 3,
      title: "Token Updated",
      message: "Your API token has been refreshed",
      timestamp: "3 days ago", 
      type: "security",
      read: true
    }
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