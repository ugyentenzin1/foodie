import { Redirect } from "expo-router";
import { useAuth } from "../context/authContext";

export default function Index() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    // You can show a loading screen here
    return null;
  }

  // Redirect based on authentication status
  if (user) {
    return <Redirect href="/(tabs)" />;
  } else {
    return <Redirect href="/auth" />;
  }
}
