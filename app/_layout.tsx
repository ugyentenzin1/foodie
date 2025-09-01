import { Stack } from "expo-router";
import { AuthProvider } from "../context/authContext";
import { CartProvider } from "../context/cartContext";
import { OrdersProvider } from "../context/ordersContext";
import "../global.scss";

export default function RootLayout() {
  return (
    <AuthProvider>
      <OrdersProvider>
        <CartProvider>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="auth" options={{ headerShown: false }} />
            <Stack.Screen name="products" options={{ headerShown: false }} />
          </Stack>
        </CartProvider>
      </OrdersProvider>
    </AuthProvider>
  );
}
