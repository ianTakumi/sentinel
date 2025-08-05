import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { useAppDispatch } from "../redux/hooks";
import { logout } from "../redux/slices/authSlice";

export default function UsersIndex() {
  const router = useRouter();

  const handleVoiceChat = () => {
    // router.push("/voice-chat");
    alert("Starting Voice Chat...");
  };

  const handleTextChat = () => {
    // router.push("/text-chat");
    alert("Starting Text Chat...");
  };

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <ScrollView className="flex-1 bg-gray-50">
        {/* Clean Header */}
        <View className="bg-white px-6 pt-16 pb-8">
          <View className="flex-row justify-between items-start mb-2">
            <View>
              <Text className="text-3xl font-light text-slate-900 tracking-tight">
                Sentinel
              </Text>
              <Text className="text-blue-600 text-sm mt-1 font-medium">
                AI Wellness Companion
              </Text>
            </View>
            <View className="items-end">
              <Text className="text-slate-700 text-sm font-medium mb-2">
                iangabrielcalica
              </Text>
              <TouchableOpacity
                onPress={() => {
                  logout();
                  router.replace("/Login");
                }}
              >
                <Text className="text-slate-400 text-sm">Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Minimal Tabs */}
        <View className="bg-white px-6 mb-6">
          <View className="flex-row border-b border-slate-100">
            <TouchableOpacity className="mr-8 pb-3">
              <Text className="text-slate-900 font-medium text-base">
                Dashboard
              </Text>
              <View className="h-0.5 bg-blue-600 mt-3 rounded-full" />
            </TouchableOpacity>
            <TouchableOpacity className="pb-3">
              <Text className="text-slate-400 font-medium text-base">
                Messages
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Mood Section */}
        <View className="bg-white mx-6 rounded-2xl p-6 mb-6 shadow-sm">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-amber-50 rounded-full items-center justify-center mr-4">
                <Text className="text-xl">😊</Text>
              </View>
              <View>
                <Text className="text-slate-900 font-semibold text-lg">
                  Feeling Happy
                </Text>
                <Text className="text-slate-500 text-sm">Current mood</Text>
              </View>
            </View>
            <TouchableOpacity className="bg-blue-50 px-3 py-2 rounded-lg">
              <Text className="text-blue-600 text-sm font-medium">Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Chat Options */}
        <View className="px-6 mb-8">
          <Text className="text-slate-900 font-semibold text-xl mb-6">
            Start Session
          </Text>

          <View className="space-y-4">
            {/* Voice Chat */}
            <TouchableOpacity
              className="bg-white border border-slate-200 rounded-2xl p-6 active:bg-slate-50 shadow-sm"
              onPress={handleVoiceChat}
            >
              <View className="flex-row items-center">
                <View className="w-14 h-14 bg-green-50 rounded-xl items-center justify-center mr-4">
                  <Text className="text-2xl">📞</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-slate-900 font-semibold text-lg mb-1">
                    Voice Session
                  </Text>
                  <Text className="text-slate-500 text-sm leading-5">
                    Connect through natural conversation
                  </Text>
                </View>
                <View className="w-8 h-8 bg-green-100 rounded-full items-center justify-center">
                  <Text className="text-green-600 text-sm font-bold">→</Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* Text Chat */}
            <TouchableOpacity
              className="bg-white border border-slate-200 rounded-2xl p-6 active:bg-slate-50 shadow-sm"
              onPress={handleTextChat}
            >
              <View className="flex-row items-center">
                <View className="w-14 h-14 bg-blue-50 rounded-xl items-center justify-center mr-4">
                  <Text className="text-2xl">💬</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-slate-900 font-semibold text-lg mb-1">
                    Text Chat
                  </Text>
                  <Text className="text-slate-500 text-sm leading-5">
                    Express yourself through messages
                  </Text>
                </View>
                <View className="w-8 h-8 bg-blue-100 rounded-full items-center justify-center">
                  <Text className="text-blue-600 text-sm font-bold">→</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View className="px-6 pb-8">
          <Text className="text-slate-900 font-semibold text-xl mb-6">
            Recent Activity
          </Text>

          <View className="space-y-3">
            <View className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
              <View className="flex-row items-start">
                <View className="w-10 h-10 bg-blue-50 rounded-lg items-center justify-center mr-3 mt-0.5">
                  <Text className="text-lg">🖥️</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-slate-900 font-medium text-sm mb-1">
                    New message from AI Assistant
                  </Text>
                  <Text className="text-slate-400 text-xs">2 hours ago</Text>
                </View>
                <View className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
              </View>
            </View>

            <View className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
              <View className="flex-row items-start">
                <View className="w-10 h-10 bg-green-50 rounded-lg items-center justify-center mr-3 mt-0.5">
                  <Text className="text-lg">📞</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-slate-900 font-medium text-sm mb-1">
                    Completed voice session
                  </Text>
                  <Text className="text-slate-500 text-xs mb-1">
                    AI Wellness Coach
                  </Text>
                  <Text className="text-slate-400 text-xs">
                    Yesterday at 2:00 PM
                  </Text>
                </View>
                <View className="bg-green-100 px-2 py-1 rounded-full">
                  <Text className="text-green-700 text-xs font-medium">
                    Done
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
