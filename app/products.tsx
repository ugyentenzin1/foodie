import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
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
import { useCart } from "../context/cartContext";

const categories = [
  { id: 1, name: "All", active: true },
  { id: 2, name: "Pizza", active: false },
  { id: 3, name: "Burger", active: false },
  { id: 4, name: "Sushi", active: false },
  { id: 5, name: "Dessert", active: false },
  { id: 6, name: "Drinks", active: false },
];

const products = [
  {
    id: 1,
    name: "Margherita Pizza",
    price: "$12.99",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400",
    category: "Pizza",
    description: "Classic tomato sauce with mozzarella cheese",
  },
  {
    id: 2,
    name: "Pepperoni Pizza",
    price: "$14.99",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
    category: "Pizza",
    description: "Spicy pepperoni with melted cheese",
  },
  {
    id: 3,
    name: "Classic Burger",
    price: "$9.99",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    category: "Burger",
    description: "Juicy beef patty with fresh vegetables",
  },
  {
    id: 4,
    name: "California Roll",
    price: "$15.99",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
    category: "Sushi",
    description: "Fresh avocado and cucumber roll",
  },
  {
    id: 5,
    name: "Chocolate Cake",
    price: "$8.99",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    category: "Dessert",
    description: "Rich chocolate cake with cream filling",
  },
  {
    id: 6,
    name: "Iced Latte",
    price: "$4.99",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400",
    category: "Drinks",
    description: "Smooth espresso with cold milk",
  },
];

export default function ProductsScreen() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart, isInCart, totalItems } = useCart();

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      description: product.description,
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 pt-4 pb-6">
        <View className="flex-row items-center justify-between mb-6">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-800">Products</Text>
          <TouchableOpacity>
            <Ionicons name="filter" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-100 rounded-2xl px-4 py-3 mb-6">
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            placeholder="Search products..."
            className="flex-1 ml-3 text-base"
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Categories */}
      <View className="px-4 mb-6">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              onPress={() => setSelectedCategory(category.name)}
              className={`px-4 py-2 rounded-full mr-3 ${
                selectedCategory === category.name
                  ? "bg-orange-500"
                  : "bg-gray-100"
              }`}
            >
              <Text
                className={`font-medium ${
                  selectedCategory === category.name
                    ? "text-white"
                    : "text-gray-700"
                }`}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Products Grid */}
      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row flex-wrap justify-between">
          {filteredProducts.map((product) => (
            <TouchableOpacity
              key={product.id}
              className="w-[48%] bg-white rounded-2xl mb-4 shadow-sm border border-gray-100 overflow-hidden"
            >
              <Image
                source={{ uri: product.image }}
                className="w-full h-32"
                resizeMode="cover"
              />
              <View className="p-3">
                <Text className="text-lg font-semibold text-gray-800 mb-1">
                  {product.name}
                </Text>
                <Text className="text-gray-500 text-sm mb-2" numberOfLines={2}>
                  {product.description}
                </Text>
                <View className="flex-row items-center justify-between">
                  <Text className="text-orange-500 font-bold text-lg">
                    {product.price}
                  </Text>
                  <View className="flex-row items-center">
                    <Ionicons name="star" size={14} color="#FFD700" />
                    <Text className="text-sm text-gray-600 ml-1">
                      {product.rating}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity 
                  className={`rounded-xl py-2 mt-3 ${
                    isInCart(product.id) 
                      ? 'bg-green-500' 
                      : 'bg-orange-500'
                  }`}
                  onPress={() => handleAddToCart(product)}
                >
                  <Text className="text-white text-center font-semibold">
                    {isInCart(product.id) ? 'Added to Cart' : 'Add to Cart'}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      
      {/* Floating Cart Button */}
      {totalItems > 0 && (
        <TouchableOpacity
          onPress={() => router.push('/(tabs)/cart')}
          className="absolute bottom-6 right-6 bg-orange-500 rounded-full w-16 h-16 items-center justify-center shadow-lg"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
          }}
        >
          <Ionicons name="cart" size={24} color="white" />
          <View className="absolute -top-2 -right-2 bg-red-500 rounded-full w-6 h-6 items-center justify-center">
            <Text className="text-white text-xs font-bold">
              {totalItems > 99 ? '99+' : totalItems}
            </Text>
          </View>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}
