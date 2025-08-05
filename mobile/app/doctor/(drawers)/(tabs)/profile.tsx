import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Feather, Entypo } from "@expo/vector-icons";
import { ScrollView } from "react-native-gesture-handler";
import { useAppSelector } from "@/app/redux/hooks";

export default function ProfileScreen() {
  const user = useAppSelector((state) => state.auth.user);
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
        <Text className="mt-3 font-semibold text-lg">
          {user.parsedUser.firstname + " " + user.parsedUser.lastname}
        </Text>
        <Text className="text-gray-500">{user.parsedUser.email}</Text>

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
          <Text className="ml-auto font-semibold text-gray-800">
            {user.parsedUser.firstname + " " + user.parsedUser.lastname}
          </Text>
        </View>

        <View className="mb-3 flex-row items-center">
          <Feather name="mail" size={16} color="gray" />
          <Text className="ml-2 text-gray-700">Email Address</Text>
          <Text className="ml-auto font-semibold text-gray-800">
            {user.parsedUser.email}
          </Text>
        </View>

        <View className="mb-3 flex-row items-center">
          <Feather name="user-check" size={16} color="gray" />
          <Text className="ml-2 text-gray-700">Gender</Text>
          <Text className="ml-auto font-semibold text-gray-800">
            {user.parsedUser.gender}
          </Text>
        </View>

        <View className="flex-row items-center">
          <Feather name="calendar" size={16} color="gray" />
          <Text className="ml-2 text-gray-700">Date of Birth</Text>
          <Text className="ml-auto font-semibold text-gray-800">
            {user.parsedUser.dob
              ? new Date(user.parsedUser.dob).toLocaleDateString()
              : "N/A"}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
