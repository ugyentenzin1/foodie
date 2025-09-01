import React from "react";
import {
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const orders = [
  {
    id: 1,
    restaurant: "Pizza Palace",
    items: ["Margherita Pizza", "Coke"],
    total: "$15.99",
    status: "Delivered",
    date: "Today, 2:30 PM",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400",
  },
  {
    id: 2,
    restaurant: "Burger House",
    items: ["Classic Burger", "Fries"],
    total: "$12.99",
    status: "On the way",
    date: "Yesterday, 7:15 PM",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
  },
  {
    id: 3,
    restaurant: "Sushi Master",
    items: ["California Roll", "Miso Soup"],
    total: "$18.99",
    status: "Delivered",
    date: "Dec 15, 1:45 PM",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
  },
];

export default function OrdersScreen() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "#4CAF50";
      case "On the way":
        return "#FF9800";
      default:
        return "#666";
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 pt-4 pb-6">
        <Text className="text-2xl font-bold mb-6">My Orders</Text>
      </View>

      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        {orders.map((order) => (
          <TouchableOpacity
            key={order.id}
            className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100"
          >
            <View className="flex-row items-center mb-4">
              <Image
                source={{ uri: order.image }}
                className="w-16 h-16 rounded-xl"
              />
              <View className="flex-1 ml-4">
                <Text className="text-lg font-semibold text-gray-800">
                  {order.restaurant}
                </Text>
                <Text className="text-gray-500 text-sm">{order.date}</Text>
              </View>
              <View className="items-end">
                <Text
                  className="text-sm font-medium"
                  style={{ color: getStatusColor(order.status) }}
                >
                  {order.status}
                </Text>
                <Text className="text-orange-500 font-bold text-lg">
                  {order.total}
                </Text>
              </View>
            </View>

            <View className="border-t border-gray-100 pt-4">
              <Text className="text-gray-600 text-sm mb-2">Order Items:</Text>
              {order.items.map((item, index) => (
                <Text key={index} className="text-gray-800 text-sm">
                  • {item}
                </Text>
              ))}
            </View>

            <View className="flex-row mt-4 pt-4 border-t border-gray-100">
              <TouchableOpacity className="flex-1 bg-gray-100 py-3 rounded-xl mr-2">
                <Text className="text-center text-gray-700 font-medium">
                  Reorder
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

