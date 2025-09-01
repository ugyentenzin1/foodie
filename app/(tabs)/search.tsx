import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Image,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const searchResults = [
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
    name: "Pepperoni Pizza",
    restaurant: "Pizza Palace",
    price: "$14.99",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
    deliveryTime: "25-35 min",
  },
  {
    id: 3,
    name: "Classic Burger",
    restaurant: "Burger House",
    price: "$9.99",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    deliveryTime: "20-30 min",
  },
];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 pt-4 pb-6">
        <Text className="text-2xl font-bold mb-6">Search</Text>
        
        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-100 rounded-2xl px-4 py-3 mb-6">
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            placeholder="Search for food, restaurants..."
            className="flex-1 ml-3 text-base"
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>

        {/* Popular Searches */}
        <View className="mb-6">
          <Text className="text-lg font-semibold mb-3">Popular Searches</Text>
          <View className="flex-row flex-wrap">
            {["Pizza", "Burger", "Sushi", "Pasta", "Salad", "Dessert"].map((item) => (
              <TouchableOpacity
                key={item}
                className="bg-gray-100 px-4 py-2 rounded-full mr-3 mb-3"
              >
                <Text className="text-gray-700">{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* Search Results */}
      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        {searchQuery.length > 0 && (
          <View>
            <Text className="text-lg font-semibold mb-4">Search Results</Text>
            {searchResults.map((item) => (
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
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

