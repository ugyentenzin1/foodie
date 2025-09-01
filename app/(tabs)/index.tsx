import { Ionicons } from "@expo/vector-icons";
import { Link } from 'expo-router';
import React from "react";
import {
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const categories = [
  { id: 1, name: "Pizza", icon: "🍕", color: "#FF6B35" },
  { id: 2, name: "Burger", icon: "🍔", color: "#FFD93D" },
  { id: 3, name: "Sushi", icon: "🍣", color: "#6BCF7F" },
  { id: 4, name: "Dessert", icon: "🍰", color: "#FF8E9E" },
  { id: 5, name: "Drinks", icon: "🍺", color: "#4ECDC4" },
  { id: 6, name: "Salad", icon: "🥗", color: "#A8E6CF" },
];

const featuredItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    restaurant: "Pizza Palace",
    price: "$12.99",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400",
    deliveryTime: "25-35 min",
  },
  {
    id: 2,
    name: "Classic Burger",
    restaurant: "Burger House",
    price: "$9.99",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    deliveryTime: "20-30 min",
  },
  {
    id: 3,
    name: "California Roll",
    restaurant: "Sushi Master",
    price: "$15.99",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
    deliveryTime: "30-40 min",
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 pt-4 pb-6">
          <View className="flex-row items-center justify-between mb-6">
            <View>
              <Text className="text-gray-500 text-sm">Deliver to</Text>
              <View className="flex-row items-center">
                <Ionicons name="location" size={16} color="#FF6B35" />
                <Text className="text-lg font-semibold ml-1">San Francisco, CA</Text>
                <Ionicons name="chevron-down" size={16} color="#666" />
              </View>
            </View>
            <TouchableOpacity className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
              <Link asChild href="/profile">
                <Ionicons name="person" size={20} color="#333" />
              </Link>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories */}
        <View className="px-4 mb-6">
          <Text className="text-xl font-bold mb-4">Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                className="items-center mr-6"
              >
                <View
                  className="w-16 h-16 rounded-2xl items-center justify-center mb-2"
                  style={{ backgroundColor: category.color + "20" }}
                >
                  <Text className="text-2xl">{category.icon}</Text>
                </View>
                <Text className="text-sm font-medium text-gray-700">
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured Items */}
        <View className="px-4 mb-6">
          <Text className="text-xl font-bold mb-4">Featured Items</Text>
          {featuredItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              className="flex-row bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100"
            >
              <Image
                source={{ uri: item.image }}
                className="w-20 h-20 rounded-xl"
              />
              <View className="flex-1 ml-4 justify-between">
                <View>
                  <Text className="text-lg font-semibold text-gray-800">
                    {item.name}
                  </Text>
                  <Text className="text-gray-500 text-sm">{item.restaurant}</Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-orange-500 font-bold text-lg">
                    {item.price}
                  </Text>
                  <View className="flex-row items-center">
                    <Ionicons name="star" size={14} color="#FFD700" />
                    <Text className="text-sm text-gray-600 ml-1">
                      {item.rating}
                    </Text>
                  </View>
                </View>
                <Text className="text-xs text-gray-400 mt-1">
                  {item.deliveryTime}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Popular Restaurants */}
        <View className="px-4 pb-8">
          <Text className="text-xl font-bold mb-4">Popular Restaurants</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {[1, 2, 3].map((restaurant) => (
              <TouchableOpacity
                key={restaurant}
                className="mr-4 w-64"
              >
                <Image
                  source={{
                    uri: `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=200&fit=crop`,
                  }}
                  className="w-full h-32 rounded-2xl mb-3"
                />
                <Text className="text-lg font-semibold text-gray-800 mb-1">
                  Restaurant {restaurant}
                </Text>
                <Text className="text-gray-500 text-sm mb-2">
                  Italian • Pizza • Pasta
                </Text>
                <View className="flex-row items-center">
                  <Ionicons name="star" size={14} color="#FFD700" />
                  <Text className="text-sm text-gray-600 ml-1">4.5</Text>
                  <Text className="text-sm text-gray-400 ml-2">• 20-30 min</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

