import { Ionicons } from "@expo/vector-icons";
import { router } from 'expo-router';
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
import { useCart } from "../../context/cartContext";
import { useOrders } from "../../context/ordersContext";

export default function CartScreen() {
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { user } = useAuth();

  const handleRemoveItem = (itemId: number, itemName: string) => {
    Alert.alert(
      "Remove Item",
      `Are you sure you want to remove ${itemName} from your cart?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Remove", style: "destructive", onPress: () => removeFromCart(itemId) }
      ]
    );
  };

  const handleClearCart = () => {
    if (items.length === 0) return;
    
    Alert.alert(
      "Clear Cart",
      "Are you sure you want to remove all items from your cart?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Clear All", style: "destructive", onPress: clearCart }
      ]
    );
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    
    if (!user) {
      Alert.alert("Error", "Please login to place an order");
      return;
    }
    
    Alert.alert(
      "Checkout",
      `Total: ${totalPrice}\nProceed to checkout?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Checkout", onPress: () => {
          try {
            const orderItems = items.map(item => ({
              id: item.id,
              name: item.name,
              price: item.price,
              image: item.image,
              quantity: item.quantity,
              category: item.category,
              description: item.description,
            }));
            
            // Generate order with random ID
            const orderId = addOrder(orderItems, totalPrice, user.id);
            
            Alert.alert(
              "Order Successful!", 
              `Your order #${orderId} has been placed successfully!
              \nTotal: ${totalPrice}\n
              You can track your order in the Orders tab.`,
              [
                { 
                  text: "View Orders", 
                  onPress: () => {
                    clearCart();
                    router.push('/(tabs)/orders');
                  }
                },
                { 
                  text: "Continue Shopping", 
                  onPress: () => {
                    clearCart();
                    router.push('/products');
                  }
                }
              ]
            );
          } catch (error) {
            Alert.alert("Error", "Failed to place order. Please try again.");
          }
        }}
      ]
    );
  };

  if (items.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center items-center px-4">
          <View className="w-24 h-24 bg-gray-100 rounded-full items-center justify-center mb-6">
            <Ionicons name="cart-outline" size={48} color="#999" />
          </View>
          <Text className="text-xl font-semibold text-gray-800 mb-2">Your cart is empty</Text>
          <Text className="text-gray-500 text-center mb-6">
            Add some delicious items to get started
          </Text>
          <TouchableOpacity 
            className="bg-orange-500 px-8 py-3 rounded-full"
            onPress={() => {router.push("/products")}}
          >
            <Text className="text-white font-semibold text-lg">Browse Products</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 pt-4 pb-6 border-b border-gray-100">
        <View className="flex-row items-center justify-between">
          <Text className="text-2xl font-bold">Cart</Text>
          <TouchableOpacity 
            onPress={handleClearCart}
            className="px-3 py-2"
          >
            <Text className="text-red-500 font-medium">Clear All</Text>
          </TouchableOpacity>
        </View>
        <Text className="text-gray-500 mt-1">{totalItems} items</Text>
      </View>

      {/* Cart Items */}
      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        {items.map((item) => (
          <View key={item.id} className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100">
            <View className="flex-row">
              <Image
                source={{ uri: item.image }}
                className="w-20 h-20 rounded-xl"
              />
              <View className="flex-1 ml-4 justify-between">
                <View>
                  <Text className="text-lg font-semibold text-gray-800">
                    {item.name}
                  </Text>
                  <Text className="text-gray-500 text-sm">{item.category}</Text>
                  <Text className="text-orange-500 font-bold text-lg mt-1">
                    {item.price}
                  </Text>
                </View>
                
                {/* Quantity Controls */}
                <View className="flex-row items-center justify-between mt-3">
                  <View className="flex-row items-center bg-gray-100 rounded-full">
                    <TouchableOpacity
                      onPress={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 items-center justify-center"
                    >
                      <Ionicons name="remove" size={20} color="#666" />
                    </TouchableOpacity>
                    <Text className="px-4 font-semibold text-gray-800">
                      {item.quantity}
                    </Text>
                    <TouchableOpacity
                      onPress={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 items-center justify-center"
                    >
                      <Ionicons name="add" size={20} color="#666" />
                    </TouchableOpacity>
                  </View>
                  
                  <TouchableOpacity
                    onPress={() => handleRemoveItem(item.id, item.name)}
                    className="p-2"
                  >
                    <Ionicons name="trash-outline" size={20} color="#FF4444" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Checkout Section */}
      <View className="px-4 py-6 border-t border-gray-100 bg-white">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-lg font-semibold text-gray-800">Total</Text>
          <Text className="text-2xl font-bold text-orange-500">{totalPrice}</Text>
        </View>
        
        <TouchableOpacity
          onPress={handleCheckout}
          className="bg-orange-500 py-4 rounded-2xl"
        >
          <Text className="text-white text-center font-bold text-lg">
            Proceed to Checkout
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

