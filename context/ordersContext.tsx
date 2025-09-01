import React, { createContext, useContext, useState } from 'react';

// Define the order item interface locally to avoid circular dependency
export interface OrderItem {
  id: number;
  name: string;
  price: string;
  image: string;
  quantity: number;
  category: string;
  description: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalPrice: string;
  status: 'Pending' | 'Processing' | 'Delivered' | 'Cancelled';
  orderDate: Date;
  deliveryDate?: Date;
}

interface OrdersContextType {
  orders: Order[];
  addOrder: (items: OrderItem[], totalPrice: string, userId: string) => string;
  getOrdersByUser: (userId: string) => Order[];
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

export const useOrders = () => {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrdersProvider');
  }
  return context;
};

export const OrdersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  // Generate a random 6-digit order ID
  const generateOrderId = (): string => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const addOrder = (items: OrderItem[], totalPrice: string, userId: string): string => {
    const orderId = generateOrderId();
    const newOrder: Order = {
      id: orderId,
      userId,
      items: [...items], // Create a copy of items
      totalPrice,
      status: 'Pending',
      orderDate: new Date(),
    };

    setOrders(prevOrders => [...prevOrders, newOrder]);
    return orderId;
  };

  const getOrdersByUser = (userId: string): Order[] => {
    return orders.filter(order => order.userId === userId);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const value: OrdersContextType = {
    orders,
    addOrder,
    getOrdersByUser,
    updateOrderStatus,
  };

  return (
    <OrdersContext.Provider value={value}>
      {children}
    </OrdersContext.Provider>
  );
};