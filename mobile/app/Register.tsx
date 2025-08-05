import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import {
  Alert,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import axiosInstance from "@/utils/axios";

interface GenderOption {
  label: string;
  value: string;
}

export default function RegisterScreen() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState(new Date());
  const [gender, setGender] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGenderModal, setShowGenderModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Temporary variables
  let tempFirstName = "";
  let tempLastName = "";
  let tempEmail = "";
  let tempPassword = "";
  let tempConfirmPassword = "";

  const genderOptions: GenderOption[] = [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
    { label: "Other", value: "other" },
    { label: "Prefer not to say", value: "prefer-not-to-say" },
  ];

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleRegister = async (): Promise<void> => {
    console.log("Registering user with data:", {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
      dateOfBirth: formatDate(dateOfBirth),
    });

    if (
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !confirmPassword ||
      !gender
    ) {
      Alert.alert("Missing Information", "Please fill in all required fields");
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert("Invalid Email", "Please enter a valid email address");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password Mismatch", "Your passwords do not match");
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        "Weak Password",
        "Password must be at least 6 characters long"
      );
      return;
    }

    setIsLoading(true);

    const res = await axiosInstance.post("/auth/register", {
      firstName,
      lastName,
      email,
      password,
      dateOfBirth: dateOfBirth.toISOString().split("T")[0], // Format date to YYYY
    });

    if (res.status === 200) {
      setIsLoading(false);
      Alert.alert("Success", "Account created successfully");
      router.push("/Login");
    } else if (res.status === 500) {
      setIsLoading(false);
      Alert.alert("Server Error", "Please try again later");
    }
  };

  const onDateChange = (
    event: DateTimePickerEvent,
    selectedDate?: Date
  ): void => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDateOfBirth(selectedDate);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />

      <ScrollView
        className="flex-1 px-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View className="items-center mt-12 mb-8">
          <View className="w-16 h-16 bg-blue-500 rounded-2xl items-center justify-center mb-4">
            <Ionicons name="medical" size={32} color="white" />
          </View>
          <Text className="text-2xl font-bold text-gray-800 mb-2">
            Create Account
          </Text>
          <Text className="text-gray-500 text-center">
            Join Sentinel and start your health journey
          </Text>
        </View>

        {/* Form */}
        <View>
          {/* Name Row */}
          <View className="flex-row space-x-3 mb-4">
            <View className="flex-1">
              <Text className="text-gray-600 text-sm font-medium mb-2">
                First Name
              </Text>
              <TextInput
                defaultValue={firstName}
                onChangeText={(text) => (tempFirstName = text)}
                onEndEditing={() => setFirstName(tempFirstName)}
                placeholder="First name"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-800"
              />
            </View>
            <View className="flex-1">
              <Text className="text-gray-600 text-sm font-medium mb-2">
                Last Name
              </Text>
              <TextInput
                defaultValue={lastName}
                onChangeText={(text) => (tempLastName = text)}
                onEndEditing={() => setLastName(tempLastName)}
                placeholder="Last name"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-800"
              />
            </View>
          </View>

          <Text className="text-gray-600 text-sm font-medium mb-2">Email</Text>
          <TextInput
            defaultValue={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            keyboardType="email-address"
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-800 mb-4"
          />

          {/* Date of Birth */}
          <View className="mb-4">
            <Text className="text-gray-600 text-sm font-medium mb-2">
              Date of Birth
            </Text>
            <TouchableOpacity
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg flex-row items-center justify-between"
              onPress={() => setShowDatePicker(true)}
            >
              <Text className="text-gray-800">{formatDate(dateOfBirth)}</Text>
              <Ionicons name="calendar-outline" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Gender */}
          <View className="mb-4">
            <Text className="text-gray-600 text-sm font-medium mb-2">
              Gender
            </Text>
            <TouchableOpacity
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg flex-row items-center justify-between"
              onPress={() => setShowGenderModal(true)}
            >
              <Text className={gender ? "text-gray-800" : "text-gray-400"}>
                {gender
                  ? genderOptions.find((g) => g.value === gender)?.label
                  : "Select gender"}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Password */}
          <Text className="text-gray-600 text-sm font-medium mb-2">
            Password
          </Text>
          <View className="relative mb-4">
            <TextInput
              defaultValue={password}
              onChangeText={(text) => (tempPassword = text)}
              onEndEditing={() => setPassword(tempPassword)}
              placeholder="Create password"
              secureTextEntry={!showPassword}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-800"
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3"
            >
              <Ionicons
                name={showPassword ? "eye-off" : "eye"}
                size={20}
                color="#6B7280"
              />
            </TouchableOpacity>
          </View>

          {/* Confirm Password */}
          <Text className="text-gray-600 text-sm font-medium mb-2">
            Confirm Password
          </Text>
          <View className="relative mb-4">
            <TextInput
              defaultValue={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm password"
              secureTextEntry={!showConfirmPassword}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-800"
            />
            <TouchableOpacity
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-3"
            >
              <Ionicons
                name={showConfirmPassword ? "eye-off" : "eye"}
                size={20}
                color="#6B7280"
              />
            </TouchableOpacity>
          </View>

          {/* Register Button */}
          <TouchableOpacity
            className={`w-full py-4 rounded-lg items-center justify-center mt-6 ${
              isLoading ? "bg-blue-300" : "bg-blue-500"
            }`}
            onPress={handleRegister}
            disabled={isLoading}
          >
            <Text className="text-white text-lg font-semibold">
              {isLoading ? "Creating Account..." : "Create Account"}
            </Text>
          </TouchableOpacity>

          {/* Sign In Link */}
          <View className="flex-row justify-center items-center mt-6">
            <Text className="text-gray-600">Already have an account? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="text-blue-500 font-semibold">Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={dateOfBirth}
          mode="date"
          display="default"
          onChange={onDateChange}
          maximumDate={new Date()}
          minimumDate={new Date(1900, 0, 1)}
        />
      )}

      {/* Gender Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showGenderModal}
        onRequestClose={() => setShowGenderModal(false)}
      >
        <View
          className="flex-1 justify-end"
          style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
        >
          <View className="bg-white rounded-t-2xl p-6">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-bold text-gray-800">
                Select Gender
              </Text>
              <TouchableOpacity onPress={() => setShowGenderModal(false)}>
                <Ionicons name="close" size={24} color="#6B7280" />
              </TouchableOpacity>
            </View>

            {genderOptions.map((option: GenderOption) => (
              <TouchableOpacity
                key={option.value}
                className={`py-3 px-4 rounded-lg mb-2 ${
                  gender === option.value ? "bg-blue-50" : "bg-gray-50"
                }`}
                onPress={() => {
                  setGender(option.value);
                  setShowGenderModal(false);
                }}
              >
                <Text
                  className={`font-medium ${
                    gender === option.value ? "text-blue-600" : "text-gray-800"
                  }`}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
