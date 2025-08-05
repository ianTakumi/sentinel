import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  Animated,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { LineChart } from "react-native-chart-kit";
import { LinearGradient } from "expo-linear-gradient";

const { width: screenWidth } = Dimensions.get("window");

interface StatCardProps {
  title: string;
  subtitle: string;
  mainValue: string;
  secondaryValue?: string;
  gradientColors: string[];
  iconName: keyof typeof Ionicons.glyphMap;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  subItems?: {
    label: string;
    value: string;
    icon: keyof typeof Ionicons.glyphMap;
  }[];
  progressData?: {
    label: string;
    percentage: number;
    color: string;
  }[];
}

interface SessionItemProps {
  type: "chat" | "call";
  title: string;
  time: string;
  duration: string;
  severity: "mild" | "moderate" | "severe";
  patient: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  subtitle,
  mainValue,
  secondaryValue,
  gradientColors,
  iconName,
  change,
  changeType,
  subItems,
  progressData,
}) => (
  <TouchableOpacity activeOpacity={0.95} className="flex-1 mx-2 mb-4">
    <LinearGradient
      colors={gradientColors}
      className="p-6 rounded-3xl relative overflow-hidden"
      style={{ minHeight: 200 }}
    >
      {/* Background decorative circles */}
      <View className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white opacity-10" />
      <View className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-white opacity-5" />

      <View className="flex-row justify-between items-start mb-6">
        <View className="flex-1">
          <View className="flex-row items-center mb-3">
            <View className="bg-white bg-opacity-20 rounded-xl p-2.5 mr-3">
              <Ionicons name={iconName} size={24} color="blue" />
            </View>
            <View>
              <Text className="text-white text-lg font-bold">{title}</Text>
              <Text className="text-white text-sm opacity-80">{subtitle}</Text>
            </View>
          </View>
        </View>

        <View
          className={`flex-row items-center px-3 py-1 rounded-full ${
            changeType === "positive"
              ? "bg-green-500 bg-opacity-20"
              : changeType === "negative"
                ? "bg-red-500 bg-opacity-20"
                : "bg-gray-500 bg-opacity-20"
          }`}
        >
          <Ionicons
            name={
              changeType === "positive"
                ? "trending-up"
                : changeType === "negative"
                  ? "trending-down"
                  : "trending-neutral"
            }
            size={12}
            color="white"
          />
          <Text className="text-white text-xs font-semibold ml-1">
            {change}
          </Text>
        </View>
      </View>

      <View className="flex-row items-center justify-between mb-6">
        <Text className="text-white text-4xl font-black">{mainValue}</Text>
        {secondaryValue && (
          <Text className="text-white text-4xl font-black opacity-90">
            {secondaryValue}
          </Text>
        )}
      </View>

      {subItems && (
        <View className="flex-row justify-between">
          {subItems.map((item, index) => (
            <View key={index} className="items-center">
              <View className="flex-row items-center mb-2">
                <Ionicons
                  name={item.icon}
                  size={16}
                  color="rgba(255,255,255,0.8)"
                  style={{ marginRight: 8 }}
                />
                <Text className="text-white text-xs font-medium opacity-80">
                  {item.label}
                </Text>
              </View>
              <Text className="text-white text-xl font-bold">{item.value}</Text>
            </View>
          ))}
        </View>
      )}

      {progressData && (
        <View className="mt-6">
          <Text className="text-white text-sm font-semibold mb-3">
            Session Distribution
          </Text>
          <View className="space-y-3">
            {progressData.map((item, index) => (
              <View
                key={index}
                className="flex-row items-center justify-between"
              >
                <Text className="text-white text-sm opacity-90">
                  {item.label}
                </Text>
                <View className="flex-1 mx-3 h-2 bg-white bg-opacity-20 rounded-full">
                  <View
                    className="h-full rounded-full bg-white opacity-90"
                    style={{ width: `${item.percentage}%` }}
                  />
                </View>
                <Text className="text-white text-sm font-semibold">
                  {item.percentage}%
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </LinearGradient>
  </TouchableOpacity>
);

const SessionItem: React.FC<SessionItemProps> = ({
  type,
  title,
  time,
  duration,
  severity,
  patient,
}) => {
  const severityStyles = {
    mild: { bg: "#F0FDF4", text: "#166534", border: "#BBF7D0" },
    moderate: { bg: "#FFFBEB", text: "#92400E", border: "#FDE68A" },
    severe: { bg: "#FEF2F2", text: "#991B1B", border: "#FECACA" },
  };

  const currentStyle = severityStyles[severity];

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      className="bg-white rounded-2xl p-5 mb-3 border border-gray-100"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
      }}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-row items-start flex-1 mr-3">
          <View
            className={`w-12 h-12 rounded-xl items-center justify-center mr-4 ${
              type === "chat" ? "bg-blue-100" : "bg-green-100"
            }`}
          >
            <Ionicons
              name={type === "chat" ? "chatbubble" : "call"}
              size={20}
              color={type === "chat" ? "#2563EB" : "#059669"}
            />
          </View>

          <View className="flex-1">
            <View className="flex-row items-center mb-2">
              <Text className="text-gray-500 text-xs font-semibold uppercase tracking-wide mr-3">
                {type}
              </Text>
              <View
                className="px-2 py-1 rounded-full border"
                style={{
                  backgroundColor: currentStyle.bg,
                  borderColor: currentStyle.border,
                }}
              >
                <Text
                  className="text-xs font-medium"
                  style={{ color: currentStyle.text }}
                >
                  {severity.toUpperCase()}
                </Text>
              </View>
            </View>

            <Text
              className="text-gray-800 text-sm font-semibold leading-tight mb-2"
              numberOfLines={2}
            >
              {title}
            </Text>

            <Text className="text-gray-600 text-xs mb-2">
              Patient: {patient}
            </Text>

            <View className="flex-row items-center">
              <Ionicons name="time-outline" size={12} color="#9CA3AF" />
              <Text className="text-gray-500 text-xs ml-1 mr-4">{time}</Text>

              <Ionicons name="pulse-outline" size={12} color="#9CA3AF" />
              <Text className="text-gray-500 text-xs ml-1">{duration}</Text>
            </View>
          </View>
        </View>

        <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
      </View>
    </TouchableOpacity>
  );
};

// Mock data for different time periods
const mockData = {
  Today: {
    activeUsers: "1,247",
    activeUsersChange: "+12%",
    activeUsersChangeType: "positive",
    dailyActivity: "358",
    dailyActivityChange: "+8%",
    dailyActivityChangeType: "positive",
    caseSeverity: "112",
    caseSeverityChange: "+5%",
    caseSeverityChangeType: "positive",
    chartData: {
      labels: ["6AM", "9AM", "12PM", "3PM", "6PM", "9PM"],
      datasets: [
        {
          data: [40, 30, 95, 40, 50, 35],
          color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
          strokeWidth: 3,
        },
        {
          data: [20, 15, 80, 35, 45, 30],
          color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
          strokeWidth: 3,
        },
        {
          data: [15, 10, 30, 20, 25, 20],
          color: (opacity = 1) => `rgba(239, 68, 68, ${opacity})`,
          strokeWidth: 3,
        },
      ],
    },
    sessions: [
      {
        type: "chat",
        title: "Seasonal allergies consultation with breathing difficulties",
        time: "2 hours ago",
        duration: "15 min",
        severity: "moderate",
        patient: "Sarah Johnson",
      },
      {
        type: "call",
        title: "Emergency consultation for severe chest pain symptoms",
        time: "3 hours ago",
        duration: "22 min",
        severity: "severe",
        patient: "Michael Chen",
      },
      {
        type: "chat",
        title: "Follow-up on medication effectiveness for anxiety",
        time: "5 hours ago",
        duration: "8 min",
        severity: "mild",
        patient: "Emma Davis",
      },
      {
        type: "call",
        title: "Diabetes management and dietary consultation",
        time: "6 hours ago",
        duration: "18 min",
        severity: "moderate",
        patient: "Robert Wilson",
      },
    ],
  },
  Week: {
    activeUsers: "3,892",
    activeUsersChange: "+7%",
    activeUsersChangeType: "positive",
    dailyActivity: "1,245",
    dailyActivityChange: "+3%",
    dailyActivityChangeType: "positive",
    caseSeverity: "342",
    caseSeverityChange: "-2%",
    caseSeverityChangeType: "negative",
    chartData: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      datasets: [
        {
          data: [140, 130, 195, 140, 150, 135],
          color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
          strokeWidth: 3,
        },
        {
          data: [120, 115, 180, 135, 145, 130],
          color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
          strokeWidth: 3,
        },
        {
          data: [115, 110, 130, 120, 125, 120],
          color: (opacity = 1) => `rgba(239, 68, 68, ${opacity})`,
          strokeWidth: 3,
        },
      ],
    },
    sessions: [
      {
        type: "call",
        title: "Post-surgery follow-up and recovery check",
        time: "Yesterday",
        duration: "25 min",
        severity: "moderate",
        patient: "James Rodriguez",
      },
      {
        type: "chat",
        title: "Chronic back pain management consultation",
        time: "2 days ago",
        duration: "12 min",
        severity: "moderate",
        patient: "Lisa Thompson",
      },
      {
        type: "call",
        title: "High fever and persistent cough evaluation",
        time: "3 days ago",
        duration: "18 min",
        severity: "severe",
        patient: "David Kim",
      },
      {
        type: "chat",
        title: "Routine medication adjustment for hypertension",
        time: "4 days ago",
        duration: "10 min",
        severity: "mild",
        patient: "Olivia Martinez",
      },
    ],
  },
  Month: {
    activeUsers: "14,567",
    activeUsersChange: "-3%",
    activeUsersChangeType: "negative",
    dailyActivity: "4,892",
    dailyActivityChange: "+1%",
    dailyActivityChangeType: "positive",
    caseSeverity: "1,245",
    caseSeverityChange: "+12%",
    caseSeverityChangeType: "positive",
    chartData: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
      datasets: [
        {
          data: [440, 530, 495, 540, 350],
          color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
          strokeWidth: 3,
        },
        {
          data: [320, 415, 380, 435, 245],
          color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
          strokeWidth: 3,
        },
        {
          data: [215, 310, 230, 320, 125],
          color: (opacity = 1) => `rgba(239, 68, 68, ${opacity})`,
          strokeWidth: 3,
        },
      ],
    },
    sessions: [
      {
        type: "chat",
        title: "Annual physical examination results review",
        time: "2 weeks ago",
        duration: "20 min",
        severity: "mild",
        patient: "Jennifer Lee",
      },
      {
        type: "call",
        title: "Emergency asthma attack management",
        time: "3 weeks ago",
        duration: "30 min",
        severity: "severe",
        patient: "Thomas Baker",
      },
      {
        type: "chat",
        title: "Mental health counseling session",
        time: "3 weeks ago",
        duration: "45 min",
        severity: "moderate",
        patient: "Sophia Garcia",
      },
      {
        type: "call",
        title: "Pediatric fever and rash consultation",
        time: "4 weeks ago",
        duration: "15 min",
        severity: "moderate",
        patient: "Ethan Wilson",
      },
    ],
  },
  Year: {
    activeUsers: "182,459",
    activeUsersChange: "+15%",
    activeUsersChangeType: "positive",
    dailyActivity: "58,742",
    dailyActivityChange: "+9%",
    dailyActivityChangeType: "positive",
    caseSeverity: "14,892",
    caseSeverityChange: "+22%",
    caseSeverityChangeType: "positive",
    chartData: {
      labels: ["Q1", "Q2", "Q3", "Q4"],
      datasets: [
        {
          data: [1440, 2530, 3495, 4540],
          color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
          strokeWidth: 3,
        },
        {
          data: [1320, 2415, 3380, 4435],
          color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
          strokeWidth: 3,
        },
        {
          data: [1215, 2310, 3230, 4320],
          color: (opacity = 1) => `rgba(239, 68, 68, ${opacity})`,
          strokeWidth: 3,
        },
      ],
    },
    sessions: [
      {
        type: "call",
        title: "Annual chronic condition review",
        time: "3 months ago",
        duration: "25 min",
        severity: "moderate",
        patient: "Margaret Brown",
      },
      {
        type: "chat",
        title: "Pandemic-related anxiety consultation",
        time: "6 months ago",
        duration: "40 min",
        severity: "severe",
        patient: "Daniel Miller",
      },
      {
        type: "call",
        title: "Post-vaccination side effects discussion",
        time: "9 months ago",
        duration: "15 min",
        severity: "mild",
        patient: "Patricia Johnson",
      },
      {
        type: "chat",
        title: "Nutrition and weight management plan",
        time: "11 months ago",
        duration: "30 min",
        severity: "moderate",
        patient: "Christopher Davis",
      },
    ],
  },
};

export default function ImprovedDoctorDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("Today");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const periods = ["Today", "Week", "Month", "Year"];
  const filters = ["all", "severe", "moderate", "mild"];

  const currentData = mockData[selectedPeriod as keyof typeof mockData];

  const chartConfig = {
    backgroundColor: "#ffffff",
    backgroundGradientFrom: "#ffffff",
    backgroundGradientTo: "#f8fafc",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: "5",
      strokeWidth: "3",
      fill: "#ffffff",
    },
    propsForBackgroundLines: {
      strokeDasharray: "",
      stroke: "#E2E8F0",
      strokeWidth: 1,
    },
  };

  const filteredSessions = currentData.sessions.filter(
    (session) => selectedFilter === "all" || session.severity === selectedFilter
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <ScrollView
        className="flex-1 px-4 py-6"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="mb-8">
          <Text className="text-gray-900 text-3xl font-black mb-2">
            Medical Dashboard
          </Text>
          <Text className="text-gray-600 text-base">
            Monitor patient interactions and health metrics
          </Text>

          {/* Period Selection */}
          <View className="mt-6 flex-row bg-white rounded-xl p-1 border border-gray-200">
            {periods.map((period) => (
              <TouchableOpacity
                key={period}
                onPress={() => setSelectedPeriod(period)}
                className={`flex-1 items-center py-2 px-3 rounded-lg ${
                  selectedPeriod === period ? "bg-blue-600" : "bg-transparent"
                }`}
              >
                <Text
                  className={`text-sm font-semibold ${
                    selectedPeriod === period ? "text-white" : "text-gray-600"
                  }`}
                >
                  {period}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Stats Cards Row 1 */}
        <View className="mb-4">
          <StatCard
            title="Active Users"
            subtitle="Total users & sessions"
            mainValue={currentData.activeUsers}
            gradientColors={["#2563EB", "#1E40AF"]}
            iconName="people"
            change={currentData.activeUsersChange}
            changeType={currentData.activeUsersChangeType}
            subItems={[
              { label: "Chat Sessions", value: "89", icon: "chatbubble" },
              { label: "Video Calls", value: "23", icon: "call" },
            ]}
          />
        </View>

        {/* Stats Cards Row 2 */}
        <View className="flex-row mb-6">
          <StatCard
            title="Daily Activity"
            subtitle={`${selectedPeriod}'s interactions`}
            mainValue={currentData.dailyActivity}
            gradientColors={["#059669", "#047857"]}
            iconName="trending-up"
            change={currentData.dailyActivityChange}
            changeType={currentData.dailyActivityChangeType}
            progressData={[
              { label: "Chat", percentage: 72, color: "bg-white" },
              { label: "Calls", percentage: 28, color: "bg-white" },
            ]}
          />

          <StatCard
            title="Case Severity"
            subtitle="Distribution"
            mainValue={currentData.caseSeverity}
            gradientColors={["#7C3AED", "#6D28D9"]}
            iconName="analytics"
            change={currentData.caseSeverityChange}
            changeType={currentData.caseSeverityChangeType}
            progressData={[
              { label: "Severe", percentage: 15, color: "bg-red-400" },
              { label: "Moderate", percentage: 45, color: "bg-yellow-400" },
              { label: "Mild", percentage: 40, color: "bg-green-400" },
            ]}
          />
        </View>

        {/* Chart Section */}
        <View className="bg-white rounded-3xl p-6 mb-6 border border-gray-100">
          <View className="mb-6">
            <Text className="text-gray-800 text-xl font-bold mb-2">
              Case Analytics
            </Text>
            <Text className="text-gray-600 text-sm mb-4">
              {selectedPeriod} case distribution and trends
            </Text>

            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <View className="flex-row items-center mr-4">
                  <View className="w-3 h-3 bg-green-500 rounded-full mr-2" />
                  <Text className="text-gray-600 text-sm">Mild</Text>
                </View>
                <View className="flex-row items-center mr-4">
                  <View className="w-3 h-3 bg-blue-500 rounded-full mr-2" />
                  <Text className="text-gray-600 text-sm">Moderate</Text>
                </View>
                <View className="flex-row items-center">
                  <View className="w-3 h-3 bg-red-500 rounded-full mr-2" />
                  <Text className="text-gray-600 text-sm">Severe</Text>
                </View>
              </View>
            </View>
          </View>

          <LineChart
            data={currentData.chartData}
            width={screenWidth - 80}
            height={240}
            chartConfig={chartConfig}
            bezier
            style={{
              marginVertical: 8,
              borderRadius: 16,
            }}
            withInnerLines={true}
            withOuterLines={false}
            withDots={true}
            withShadow={false}
          />
        </View>

        {/* Recent Sessions Section */}
        <View className="bg-white rounded-3xl border border-gray-100 mb-6">
          <View className="p-6 border-b border-gray-100">
            <Text className="text-gray-800 text-xl font-bold mb-2">
              Recent Sessions
            </Text>
            <Text className="text-gray-600 text-sm mb-4">
              Latest patient interactions requiring attention
            </Text>

            {/* Filter Pills */}
            <View className="flex-row bg-gray-100 rounded-xl p-1">
              {filters.map((filter) => (
                <TouchableOpacity
                  key={filter}
                  onPress={() => setSelectedFilter(filter)}
                  className={`flex-1 items-center py-2 px-3 rounded-lg ${
                    selectedFilter === filter
                      ? "bg-white shadow-sm"
                      : "bg-transparent"
                  }`}
                >
                  <Text
                    className={`text-sm font-medium ${
                      selectedFilter === filter
                        ? "text-gray-900"
                        : "text-gray-600"
                    }`}
                  >
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View className="p-6">
            {filteredSessions.map((session, index) => (
              <SessionItem
                key={index}
                type={session.type}
                title={session.title}
                time={session.time}
                duration={session.duration}
                severity={session.severity}
                patient={session.patient}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
