import React from "react";
import { View, Text, Switch, TouchableOpacity, Image } from "react-native";
import {
  FontAwesome,
  MaterialIcons,
  Feather,
  Entypo,
} from "@expo/vector-icons";
import { ScrollView } from "react-native-gesture-handler";

export default function ProfileScreen() {
  const [pushNotifs, setPushNotifs] = React.useState(true);
  const [privacyMode, setPrivacyMode] = React.useState(false);
  const [emailUpdates, setEmailUpdates] = React.useState(true);

  return (
    <ScrollView className="flex-1 bg-gray-50 px-4 py-6">
      {/* Profile Card */}
      <View className="bg-white rounded-2xl shadow p-5 items-center mb-6">
        <View className="w-20 h-20 rounded-full bg-blue-500 justify-center items-center relative">
          <Text className="text-white text-3xl font-bold">I</Text>
          <View className="absolute bottom-0 right-0 bg-white rounded-full p-1">
            <Entypo name="camera" size={16} color="gray" />
          </View>
        </View>
        <Text className="mt-3 font-semibold text-lg">ian ian</Text>
        <Text className="text-gray-500">iangabrielcalica@gmail.com</Text>

        <TouchableOpacity className="mt-4 bg-blue-500 px-6 py-2 rounded-xl flex-row items-center">
          <Feather name="edit" size={18} color="white" />
          <Text className="text-white ml-2 font-semibold">Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Profile Information */}
      <View className="bg-white rounded-2xl shadow p-5 mb-6">
        <Text className="font-bold text-lg mb-4">Profile Information</Text>

        <View className="mb-3 flex-row items-center">
          <Feather name="user" size={16} color="gray" />
          <Text className="ml-2 text-gray-700">Full Name</Text>
          <Text className="ml-auto font-semibold text-gray-800">ian ian</Text>
        </View>

        <View className="mb-3 flex-row items-center">
          <Feather name="mail" size={16} color="gray" />
          <Text className="ml-2 text-gray-700">Email Address</Text>
          <Text className="ml-auto font-semibold text-gray-800">
            iangabrielcalica@gmail.com
          </Text>
        </View>

        <View className="mb-3 flex-row items-center">
          <Feather name="user-check" size={16} color="gray" />
          <Text className="ml-2 text-gray-700">Gender</Text>
          <Text className="ml-auto font-semibold text-gray-800">Male</Text>
        </View>

        <View className="flex-row items-center">
          <Feather name="calendar" size={16} color="gray" />
          <Text className="ml-2 text-gray-700">Date of Birth</Text>
          <Text className="ml-auto font-semibold text-gray-800">
            January 1, 2000
          </Text>
        </View>
      </View>

      {/* Progress */}
      <View className="bg-white rounded-2xl shadow p-5 mb-6">
        <Text className="font-bold text-lg mb-4">Your Progress</Text>
        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-600">Sessions Completed</Text>
          <Text className="font-semibold text-gray-800">24</Text>
        </View>
        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-600">Total Minutes</Text>
          <Text className="font-semibold text-gray-800">480</Text>
        </View>
        <View className="flex-row justify-between">
          <Text className="text-gray-600">Current Streak</Text>
          <Text className="font-semibold text-green-600">7 days</Text>
        </View>
      </View>

      {/* Preferences */}
      <View className="bg-white rounded-2xl shadow p-5">
        <Text className="font-bold text-lg mb-4">Preferences</Text>

        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-row items-center">
            <Feather name="bell" size={16} color="gray" />
            <Text className="ml-2 text-gray-700">Push Notifications</Text>
          </View>
          <Switch
            value={pushNotifs}
            onValueChange={setPushNotifs}
            trackColor={{ true: "#007bff" }}
          />
        </View>

        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-row items-center">
            <MaterialIcons name="privacy-tip" size={16} color="gray" />
            <Text className="ml-2 text-gray-700">Privacy Mode</Text>
          </View>
          <Switch
            value={privacyMode}
            onValueChange={setPrivacyMode}
            trackColor={{ true: "#007bff" }}
          />
        </View>

        <View className="flex-row justify-between items-center">
          <View className="flex-row items-center">
            <Feather name="mail" size={16} color="gray" />
            <Text className="ml-2 text-gray-700">Email Updates</Text>
          </View>
          <Switch
            value={emailUpdates}
            onValueChange={setEmailUpdates}
            trackColor={{ true: "#007bff" }}
          />
        </View>
      </View>
    </ScrollView>
  );
}
