import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    Alert,
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../context/authContext";

const menuItems = [
  {
    id: 1,
    title: "Personal Information",
    icon: "person-outline",
    color: "#FF6B35",
  },
  {
    id: 2,
    title: "Addresses",
    icon: "location-outline",
    color: "#4ECDC4",
  },
  {
    id: 3,
    title: "Payment Methods",
    icon: "card-outline",
    color: "#45B7D1",
  },
  {
    id: 4,
    title: "Notifications",
    icon: "notifications-outline",
    color: "#96CEB4",
  },
  {
    id: 5,
    title: "Help & Support",
    icon: "help-circle-outline",
    color: "#FFEAA7",
  },
  {
    id: 6,
    title: "About Us",
    icon: "information-circle-outline",
    color: "#DDA0DD",
  },
];

export default function ProfileScreen() {
  const { user, logout, isLoading } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              await logout();
            } catch (error) {
              Alert.alert("Error", "Failed to logout. Please try again.");
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 pt-4 pb-6">
          <Text className="text-2xl font-bold mb-6">Profile</Text>
        </View>

        {/* User Info */}
        <View className="px-4 mb-6">
          <View className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <View className="flex-row items-center mb-4">
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
                }}
                className="w-20 h-20 rounded-full"
              />
              <View className="flex-1 ml-4">
                <Text className="text-xl font-bold text-gray-800">
                  {user?.fullName || "User"}
                </Text>
                <Text className="text-gray-500">{user?.email || "user@example.com"}</Text>
                <Text className="text-gray-500">{user?.phone || "+1 (555) 123-4567"}</Text>
              </View>
              <TouchableOpacity>
                <Ionicons name="pencil" size={20} color="#666" />
              </TouchableOpacity>
            </View>

            <View className="flex-row justify-around border-t border-gray-100 pt-4">
              <View className="items-center">
                <Text className="text-2xl font-bold text-gray-800">12</Text>
                <Text className="text-gray-500 text-sm">Orders</Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-bold text-gray-800">4.8</Text>
                <Text className="text-gray-500 text-sm">Rating</Text>
              </View>
              <View className="items-center">
                <Text className="text-2xl font-bold text-gray-800">$156</Text>
                <Text className="text-gray-500 text-sm">Spent</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View className="px-4 mb-6">
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              className="flex-row items-center bg-white rounded-2xl p-4 mb-3 shadow-sm border border-gray-100"
            >
              <View
                className="w-10 h-10 rounded-full items-center justify-center mr-4"
                style={{ backgroundColor: item.color + "20" }}
              >
                <Ionicons name={item.icon} size={20} color={item.color} />
              </View>
              <Text className="flex-1 text-lg text-gray-800">{item.title}</Text>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <View className="px-4 pb-8">
          <TouchableOpacity 
            className={`rounded-2xl p-4 ${isLoading ? "bg-gray-400" : "bg-red-500"}`}
            onPress={handleLogout}
            disabled={isLoading}
          >
            <Text className="text-center text-white font-semibold text-lg">
              {isLoading ? "Logging out..." : "Log Out"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}