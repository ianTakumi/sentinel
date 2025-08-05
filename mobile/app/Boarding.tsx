import { useRouter } from "expo-router";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Shield,
  Stethoscope,
} from "lucide-react-native";
import React, { useState, useEffect } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { useAppDispatch } from "./redux/hooks";
import { setUser, setOnboarded } from "./redux/slices/authSlice";
import {
  clearUserData,
  getUserData,
  hasOnboarded,
  saveOnBoarded,
} from "@/utils/authStorage";

export default function Boarding() {
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();
  const dispatch = useAppDispatch();

  const slides = [
    {
      id: 1,
      icon: <MessageCircle size={80} color="#3b82f6" />,
      title: "AI-Powered Healthcare Assistant",
      description:
        "Get instant support with our empathetic AI companion that understands your health concerns and provides personalized guidance 24/7.",
      colorClass: "bg-blue-500",
    },
    {
      id: 2,
      icon: <Stethoscope size={80} color="#10b981" />,
      title: "Smart Doctor Matching",
      description:
        "Find the right medical specialist based on your symptoms. Our intelligent system connects you with available doctors in your area.",
      colorClass: "bg-green-500",
    },
    {
      id: 3,
      icon: <Shield size={80} color="#8b5cf6" />,
      title: "Blockchain-Secured Privacy",
      description:
        "Your health data is protected with cutting-edge blockchain technology, ensuring complete privacy and tamper-proof medical records.",
      colorClass: "bg-purple-500",
    },
    {
      id: 4,
      icon: <Heart size={80} color="#ef4444" />,
      title: "Continuous Care Monitoring",
      description:
        "Stay connected with post-visit follow-ups, medication reminders, and ongoing health monitoring for better outcomes.",
      colorClass: "bg-red-500",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: any) => {
    setCurrentSlide(index);
  };

  const handleGetStarted = async () => {
    if (currentSlide === slides.length - 1) {
      await saveOnBoarded(true);
      dispatch(setOnboarded(true));
      router.replace("/Login");
    }
  };

  const handleSkip = async () => {
    await saveOnBoarded(true);
    dispatch(setOnboarded(true));
    router.replace("/Login");
  };

  useEffect(() => {
    const checkSession = async () => {
      setLoading(true);
      // Check if the user has already onboarded
      const onboarded = await hasOnboarded();
      const user = await getUserData();

      if (user) {
        dispatch(setUser(user));
        console.log("User data:", user);
      }
      if (onboarded) {
        router.replace("/Login");
      } else {
        setLoading(false);
      }

      // if (onboarded ) {
      //   dispatch(setOnboarded(true));
      //   const user = await getUserData();
      //   console.log("User data:", user);
      //   if (user.parsedUser.role === "user") {
      //     dispatch(setUser(user));
      //     router.replace("/users");
      //   } else if (user.parsedUser.role === "doctor") {
      //     dispatch(setUser(user));
      //     router.replace("/doctor");
      //   }
      // } else {
      //   setLoading(false);
      // }
    };

    checkSession();
  }, []);

  return loading ? (
    <View className="flex-1 justify-center items-center bg-slate-50">
      <ActivityIndicator size="large" color="#3b82f6" />
      <Text className="text-lg font-semibold text-gray-600 mt-4">
        Loading...
      </Text>
    </View>
  ) : (
    <View className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="flex-row justify-between items-center px-6 pt-16 pb-5">
        <View className="flex-row items-center">
          <View className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl justify-center items-center mr-3">
            <MessageCircle size={24} color="#ffffff" />
          </View>
          <Text className="text-xl font-semibold text-gray-800">Sentinel</Text>
        </View>
        <TouchableOpacity onPress={handleSkip}>
          <Text className="text-base font-medium text-gray-500">Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View className="flex-1 justify-center items-center px-8">
        {/* Icon with gradient background */}
        <View
          className={`w-32 h-32 rounded-full ${slides[currentSlide].colorClass} opacity-20 justify-center items-center mb-8`}
        >
          <View className="w-28 h-28 bg-white rounded-full justify-center items-center shadow-lg">
            {slides[currentSlide].icon}
          </View>
        </View>

        {/* Title */}
        <Text className="text-3xl font-bold text-gray-800 text-center mb-6 leading-9">
          {slides[currentSlide].title}
        </Text>

        {/* Description */}
        <Text className="text-lg text-gray-600 text-center leading-7 mb-12 max-w-sm">
          {slides[currentSlide].description}
        </Text>

        {/* Slide Indicators */}
        <View className="flex-row mb-8">
          {slides.map((slide, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full mx-1.5 ${
                currentSlide === index ? slide.colorClass : "bg-gray-300"
              }`}
            />
          ))}
        </View>
      </View>

      {/* Bottom Navigation */}
      <View className="px-6 pb-10">
        {currentSlide === slides.length - 1 ? (
          // Get Started button on last slide
          <TouchableOpacity
            onPress={handleGetStarted}
            className={`${slides[currentSlide].colorClass} py-4 px-6 rounded-2xl shadow-lg`}
          >
            <Text className="text-white font-semibold text-lg text-center">
              Get Started with Sentinel
            </Text>
          </TouchableOpacity>
        ) : (
          // Navigation buttons for other slides
          <View className="flex-row justify-between items-center">
            <TouchableOpacity
              onPress={prevSlide}
              disabled={currentSlide === 0}
              className={`flex-row items-center px-6 py-3 rounded-xl ${
                currentSlide === 0 ? "opacity-50" : "opacity-100"
              }`}
            >
              <ChevronLeft
                size={20}
                color={currentSlide === 0 ? "#9ca3af" : "#6b7280"}
              />
              <Text
                className={`ml-2 text-base font-medium ${
                  currentSlide === 0 ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Back
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={nextSlide}
              className={`flex-row items-center ${slides[currentSlide].colorClass} px-8 py-3 rounded-xl shadow-lg`}
            >
              <Text className="text-white font-semibold text-base mr-2">
                Next
              </Text>
              <ChevronRight size={20} color="#ffffff" />
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Bottom safe area */}
      <View className="h-4" />
    </View>
  );
}
