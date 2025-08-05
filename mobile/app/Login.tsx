import axiosInstance from "@/utils/axios";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAppDispatch, useAppSelector } from "./redux/hooks";
import { setUser } from "./redux/slices/authSlice";
import { saveUserData } from "@/utils/authStorage";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);
  const loggedIn = useAppSelector((state) => state.auth.loggedIn);
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    try {
      setIsLoading(true);
      const res = await axiosInstance.post("/auth/login", { email, password });

      const user = res.data;
      dispatch(setUser(user));
      await saveUserData(user);

      Alert.alert("Success", "Login successful!");
      let role = (user as any)?.parsedUser.role;
      console.log("User role:", role);
      if (role === "doctor") {
        console.log("Doctor user detected, navigating to doctor dashboard");
        router.replace("/doctor");
      } else {
        console.log("Regular user detected, navigating to user dashboard");
        router.replace("/users");
      }
    } catch (error: any) {
      console.error("Login error:", {
        message: error.message,
        name: error.name,
        code: error.code,
        config: error.config,
        isAxiosError: error.isAxiosError,
        toJSON: error.toJSON?.(),
      });
      Alert.alert(
        "Login Failed",
        error?.response?.data?.message || "An error occurred"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const isLoggedIn = async () => {
      if (!user) {
        console.log("No user data found, checking login status");
      } else {
        console.log("User data found, checking login status");
      }
      if (loggedIn || user) {
        console.log("User is already logged in, redirecting to dashboard");
        let role = (user as any)?.parsedUser.role;
        console.log("User role:", role);
        if (role === "doctor") {
          router.replace("/doctor");
        } else {
          router.replace("/users");
        }
      }
    };

    isLoggedIn();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-blue-50">
      <StatusBar barStyle="dark-content" backgroundColor="#eff6ff" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <View className="flex-1 px-6 justify-center">
          {/* Header Section */}
          <View className="items-center mb-12">
            {/* Logo/Icon */}
            <View className="w-20 h-20 bg-blue-500 rounded-full items-center justify-center mb-6 shadow-lg">
              <Ionicons name="medical" size={40} color="white" />
            </View>

            <Text className="text-3xl font-bold text-gray-800 mb-2">
              Sentinel
            </Text>
            <Text className="text-gray-600 text-center text-base">
              Your trusted mental health buddy
            </Text>
          </View>

          {/* Login Form */}
          <View className="space-y-6">
            {/* Email Input */}
            <View>
              <Text className="text-gray-700 text-sm font-medium mb-2">
                Email Address
              </Text>
              <View className="relative">
                <TextInput
                  className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl text-gray-800 text-base shadow-sm"
                  placeholder="Enter your email"
                  placeholderTextColor="#9CA3AF"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                />
                <View className="absolute right-4 top-4">
                  <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
                </View>
              </View>
            </View>

            {/* Password Input */}
            <View>
              <Text className="text-gray-700 text-sm font-medium mb-2">
                Password
              </Text>
              <View className="relative">
                <TextInput
                  className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl text-gray-800 text-base shadow-sm pr-12"
                  placeholder="Enter your password"
                  placeholderTextColor="#9CA3AF"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoComplete="password"
                />
                <TouchableOpacity
                  className="absolute right-4 top-4"
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color="#9CA3AF"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Forgot Password */}
            <TouchableOpacity className="self-end">
              <Text className="text-blue-500 text-sm font-medium">
                Forgot Password?
              </Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity
              className={`w-full py-4 rounded-xl items-center justify-center shadow-lg ${
                isLoading ? "bg-blue-300" : "bg-blue-500 active:bg-blue-600"
              }`}
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <View className="flex-row items-center">
                  <Text className="text-white text-base font-semibold mr-2">
                    Signing In...
                  </Text>
                  {/* You can add a loading spinner here if needed */}
                </View>
              ) : (
                <Text className="text-white text-base font-semibold">
                  Sign In
                </Text>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center my-6">
              <View className="flex-1 h-px bg-gray-300" />
              <Text className="mx-4 text-gray-500 text-sm">
                Or continue with
              </Text>
              <View className="flex-1 h-px bg-gray-300" />
            </View>

            {/* Social Login Buttons */}
            <View className="flex-row space-x-4">
              <TouchableOpacity className="flex-1 py-3 bg-white border border-gray-200 rounded-xl items-center justify-center shadow-sm">
                <Ionicons name="logo-google" size={24} color="#4285F4" />
              </TouchableOpacity>

              <TouchableOpacity className="flex-1 py-3 bg-white border border-gray-200 rounded-xl items-center justify-center shadow-sm">
                <Ionicons name="logo-apple" size={24} color="#000000" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Sign Up Link */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-gray-600 text-base">
              Don&apos;t have an account?
            </Text>
            <TouchableOpacity
              className="ml-1"
              onPress={() => {
                router.push("/Register");
              }}
            >
              <Text className="text-blue-500 font-medium text-base">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View className="items-center mt-8 mb-4">
            <Text className="text-gray-500 text-xs text-center">
              By signing in, you agree to our Terms of Service and Privacy
              Policy
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
