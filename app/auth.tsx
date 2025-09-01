import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../context/authContext";

type AuthMode = "login" | "signup" | "forgot";

export default function AuthScreen() {
  const { login, signup, forgotPassword, isLoading } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Form states
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: "",
  });

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string) => {
    return password.length >= 6;
  };

  const validateForm = () => {
    if (!formData.email || !validateEmail(formData.email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return false;
    }

    if (mode !== "forgot") {
      if (!formData.password || !validatePassword(formData.password)) {
        Alert.alert("Error", "Password must be at least 6 characters long");
        return false;
      }
    }

    if (mode === "signup") {
      if (!formData.fullName.trim()) {
        Alert.alert("Error", "Please enter your full name");
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        Alert.alert("Error", "Passwords do not match");
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      switch (mode) {
        case "login":
          await login(formData.email, formData.password);
          break;
          
        case "signup":
          await signup({
            email: formData.email,
            password: formData.password,
            fullName: formData.fullName,
            phone: formData.phone,
          });
          break;
          
        case "forgot":
          await forgotPassword(formData.email);
          Alert.alert("Success", "Password reset email sent!", [
            { text: "OK", onPress: () => setMode("login") }
          ]);
          break;
      }
    } catch (error) {
      Alert.alert("Error", error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  const renderHeader = () => (
    <View className="items-center mb-8">
      <View className="w-20 h-20 bg-orange-500 rounded-full items-center justify-center mb-4">
        <Ionicons name="restaurant" size={40} color="white" />
      </View>
      <Text className="text-2xl font-bold text-gray-800 mb-2">
        {mode === "login" && "Welcome Back"}
        {mode === "signup" && "Create Account"}
        {mode === "forgot" && "Reset Password"}
      </Text>
      <Text className="text-gray-500 text-center">
        {mode === "login" && "Sign in to continue to your account"}
        {mode === "signup" && "Sign up to get started with food delivery"}
        {mode === "forgot" && "Enter your email to reset your password"}
      </Text>
    </View>
  );

  const renderInput = (
    label: string,
    field: string,
    placeholder: string,
    icon: string,
    secureTextEntry?: boolean,
    keyboardType?: "default" | "email-address" | "phone-pad"
  ) => (
    <View className="mb-4">
      <Text className="text-gray-700 font-medium mb-2">{label}</Text>
      <View className="flex-row items-center bg-gray-100 rounded-2xl px-4 py-3">
        <Ionicons name={icon} size={20} color="#666" />
        <TextInput
          className="flex-1 ml-3 text-base"
          placeholder={placeholder}
          placeholderTextColor="#666"
          value={formData[field]}
          onChangeText={(value) => updateFormData(field, value)}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={field === "email" ? "none" : "words"}
        />
        {field === "password" && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={20}
              color="#666"
            />
          </TouchableOpacity>
        )}
        {field === "confirmPassword" && (
          <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
            <Ionicons
              name={showConfirmPassword ? "eye-off" : "eye"}
              size={20}
              color="#666"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const renderForm = () => (
    <View className="mb-6">
      {mode === "signup" && renderInput("Full Name", "fullName", "Enter your full name", "person")}
      
      {renderInput(
        "Email",
        "email",
        "Enter your email address",
        "mail",
        false,
        "email-address"
      )}
      
      {mode !== "forgot" && renderInput(
        "Password",
        "password",
        "Enter your password",
        "lock-closed",
        !showPassword
      )}
      
      {mode === "signup" && renderInput(
        "Confirm Password",
        "confirmPassword",
        "Confirm your password",
        "lock-closed",
        !showConfirmPassword
      )}
      
      {mode === "signup" && renderInput(
        "Phone Number",
        "phone",
        "Enter your phone number",
        "call",
        false,
        "phone-pad"
      )}
    </View>
  );

  const renderSubmitButton = () => (
    <TouchableOpacity
      className={`rounded-2xl py-4 mb-4 ${isLoading ? "bg-gray-400" : "bg-orange-500"}`}
      onPress={handleSubmit}
      disabled={isLoading}
    >
      <Text className="text-white text-center font-semibold text-lg">
        {isLoading ? "Loading..." : (
          mode === "login" ? "Sign In" : 
          mode === "signup" ? "Create Account" :
          "Send Reset Email"
        )}
      </Text>
    </TouchableOpacity>
  );

  const renderModeSwitch = () => (
    <View className="items-center">
      <Text className="text-gray-600 mb-2">
        {mode === "login" && "Don't have an account? "}
        {mode === "signup" && "Already have an account? "}
        {mode === "forgot" && "Remember your password? "}
      </Text>
      <TouchableOpacity
        onPress={() => {
          setMode(mode === "login" ? "signup" : "login");
          setFormData({ email: "", password: "", confirmPassword: "", fullName: "", phone: "" });
        }}
      >
        <Text className="text-orange-500 font-semibold">
          {mode === "login" ? "Sign Up" : "Sign In"}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderForgotPassword = () => (
    mode === "login" && (
      <TouchableOpacity
        className="items-center mb-6"
        onPress={() => setMode("forgot")}
      >
        <Text className="text-orange-500 font-medium">Forgot Password?</Text>
      </TouchableOpacity>
    )
  );

  const renderSocialLogin = () => (
    mode === "login" && (
      <View className="mb-6">
        <View className="flex-row items-center mb-4">
          <View className="flex-1 h-px bg-gray-300" />
          <Text className="mx-4 text-gray-500">or continue with</Text>
          <View className="flex-1 h-px bg-gray-300" />
        </View>
        
        <View className="flex-row justify-center space-x-4">
          <TouchableOpacity className="w-12 h-12 bg-white border border-gray-200 rounded-full items-center justify-center">
            <Ionicons name="logo-google" size={24} color="#DB4437" />
          </TouchableOpacity>
          <TouchableOpacity className="w-12 h-12 bg-white border border-gray-200 rounded-full items-center justify-center">
            <Ionicons name="logo-apple" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity className="w-12 h-12 bg-white border border-gray-200 rounded-full items-center justify-center">
            <Ionicons name="logo-facebook" size={24} color="#4267B2" />
          </TouchableOpacity>
        </View>
      </View>
    )
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          className="flex-1 px-6"
          contentContainerStyle={{ paddingVertical: 20 }}
          showsVerticalScrollIndicator={false}
        >
          {renderHeader()}
          {renderForm()}
          {renderForgotPassword()}
          {renderSubmitButton()}
          {renderSocialLogin()}
          {renderModeSwitch()}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}