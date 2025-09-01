import { Ionicons } from "@expo/vector-icons";
import { router } from 'expo-router';
import React from "react";
import {
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../context/authContext";
import { useOrders } from "../../context/ordersContext";

export default function OrdersScreen() {
  const { getOrdersByUser } = useOrders();
  const { user } = useAuth();
  
  const userOrders = user ? getOrdersByUser(user.id) : [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "#4CAF50";
      case "Processing":
        return "#FF9800";
      case "Pending":
        return "#2196F3";
      case "Cancelled":
        return "#F44336";
      default:
        return "#666";
    }
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      return "Today, " + date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
    } else if (diffDays === 2) {
      return "Yesterday, " + date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
    }
  };

  if (userOrders.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center items-center px-4">
          <View className="w-24 h-24 bg-gray-100 rounded-full items-center justify-center mb-6">
            <Ionicons name="receipt-outline" size={48} color="#999" />
          </View>
          <Text className="text-xl font-semibold text-gray-800 mb-2">No orders yet</Text>
          <Text className="text-gray-500 text-center mb-6">
            Start shopping to see your order history
          </Text>
          <TouchableOpacity 
            className="bg-orange-500 px-8 py-3 rounded-full"
            onPress={() => router.push("/products")}
          >
            <Text className="text-white font-semibold text-lg">Browse Products</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 pt-4 pb-6">
        <Text className="text-2xl font-bold mb-6">My Orders</Text>
      </View>

      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        {userOrders.map((order) => (
          <TouchableOpacity
            key={order.id}
            className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100"
          >
            <View className="flex-row items-center mb-4">
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-800">
                  Order #{order.id}
                </Text>
                <Text className="text-gray-500 text-sm">{formatDate(order.orderDate)}</Text>
              </View>
              <View className="items-end">
                <Text
                  className="text-sm font-medium"
                  style={{ color: getStatusColor(order.status) }}
                >
                  {order.status}
                </Text>
                <Text className="text-orange-500 font-bold text-lg">
                  {order.totalPrice}
                </Text>
              </View>
            </View>

            <View className="border-t border-gray-100 pt-4">
              <Text className="text-gray-600 text-sm mb-2">Order Items:</Text>
              {order.items.map((item, index) => (
                <View key={index} className="flex-row justify-between items-center mb-1">
                  <Text className="text-gray-800 text-sm">
                    • {item.name} x{item.quantity}
                  </Text>
                  <Text className="text-gray-600 text-sm">{item.price}</Text>
                </View>
              ))}
            </View>

            <View className="flex-row mt-4 pt-4 border-t border-gray-100">
              <TouchableOpacity className="flex-1 bg-gray-100 py-3 rounded-xl mr-2">
                <Text className="text-center text-gray-700 font-medium">
                  Track Order
                </Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 bg-orange-500 py-3 rounded-xl ml-2">
                <Text className="text-center text-white font-medium">
                  Rate Order
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

