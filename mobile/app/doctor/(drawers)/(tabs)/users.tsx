import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from "react-native";
import axiosInstance from "@/utils/axios";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [searchQuery, users]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/users");
      if (res.status === 200) {
        setUsers(res?.data.data || []);
        console.log("Fetched users:", res.data.data);
      }
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchUsers();
    setRefreshing(false);
  };

  const filterUsers = () => {
    if (!searchQuery.trim()) {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter((user) => {
      const fullName = `${user.firstname} ${user.lastname}`.toLowerCase();
      const email = user.email.toLowerCase();
      const username = user.username.toLowerCase();
      const query = searchQuery.toLowerCase();

      return (
        fullName.includes(query) ||
        email.includes(query) ||
        username.includes(query)
      );
    });

    setFilteredUsers(filtered);
  };

  const handleUserPress = (user) => {
    console.log("User pressed:", user.firstname, user.lastname);
  };

  const getStatusInfo = (status) => {
    switch (status?.toLowerCase()) {
      case "active":
        return {
          color: "bg-green-500",
          text: "Active",
          textColor: "text-green-600",
        };
      case "inactive":
        return {
          color: "bg-red-500",
          text: "Inactive",
          textColor: "text-red-600",
        };
      case "pending":
        return {
          color: "bg-yellow-500",
          text: "Pending",
          textColor: "text-yellow-600",
        };
      default:
        return {
          color: "bg-gray-400",
          text: "Unknown",
          textColor: "text-gray-600",
        };
    }
  };

  const getAvatarColor = (id) => {
    const colors = [
      "bg-blue-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-indigo-500",
      "bg-cyan-500",
      "bg-emerald-500",
      "bg-orange-500",
      "bg-rose-500",
    ];
    return colors[id % colors.length];
  };

  const getInitials = (firstname, lastname) => {
    return `${firstname?.[0] || ""}${lastname?.[0] || ""}`.toUpperCase();
  };

  const formatLastSignIn = (lastSignIn) => {
    if (!lastSignIn || lastSignIn === "Never signed in") {
      return "Never signed in";
    }
    return lastSignIn;
  };

  const getRoleColor = (role) => {
    switch (role?.toLowerCase()) {
      case "admin":
        return "bg-red-100 text-red-800";
      case "moderator":
        return "bg-yellow-100 text-yellow-800";
      case "user":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <View className="flex-1 bg-gray-50 justify-center items-center">
        <Text className="text-gray-500">Loading users...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 pt-12 pb-6 shadow-sm border-b border-gray-100">
        <View className="flex-row items-center justify-between mb-4">
          <View>
            <Text className="text-2xl font-bold text-gray-900 mb-1">Users</Text>
            <Text className="text-sm text-gray-500">
              {filteredUsers.length} of {users.length} members
              {searchQuery ? ` matching "${searchQuery}"` : ""}
            </Text>
          </View>
          <View className="bg-blue-500 px-3 py-1 rounded-full">
            <Text className="text-white text-xs font-medium">
              {users.length}
            </Text>
          </View>
        </View>

        {/* Search Bar */}
        <View className="bg-gray-100 rounded-xl px-4 py-3 flex-row items-center">
          <Text className="text-gray-400 mr-3">🔍</Text>
          <TextInput
            placeholder="Search users..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 text-gray-900"
            placeholderTextColor="#9CA3AF"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Text className="text-gray-400 ml-2">✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* User List */}
      <ScrollView
        className="flex-1 px-4 pt-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {filteredUsers.length === 0 ? (
          <View className="flex-1 justify-center items-center py-20">
            <Text className="text-6xl mb-4">👥</Text>
            <Text className="text-gray-500 text-lg font-medium mb-2">
              {searchQuery ? "No users found" : "No users yet"}
            </Text>
            <Text className="text-gray-400 text-sm text-center">
              {searchQuery
                ? "Try adjusting your search terms"
                : "Users will appear here once they join"}
            </Text>
          </View>
        ) : (
          filteredUsers.map((user, index) => {
            const statusInfo = getStatusInfo(user.status);

            return (
              <TouchableOpacity
                key={user.auth_id}
                onPress={() => handleUserPress(user)}
                activeOpacity={0.7}
                className={`
                  mb-3 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm
                  ${index === 0 ? "mt-0" : ""}
                `}
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.08,
                  shadowRadius: 4,
                  elevation: 3,
                }}
              >
                <View className="flex-row items-center">
                  {/* Avatar */}
                  <View
                    className={`
                      w-14 h-14 rounded-2xl ${getAvatarColor(index)} 
                      items-center justify-center mr-4 relative
                    `}
                  >
                    <Text className="text-white font-bold text-lg">
                      {getInitials(user.firstname, user.lastname)}
                    </Text>
                    <View
                      className={`
                        absolute -bottom-1 -right-1 w-5 h-5 rounded-full 
                        ${statusInfo.color} border-2 border-white
                      `}
                    />
                  </View>

                  {/* User Info */}
                  <View className="flex-1">
                    <View className="flex-row items-center mb-1">
                      <Text className="text-base font-semibold text-gray-900 mr-2">
                        {user.firstname} {user.lastname}
                      </Text>
                      <View
                        className={`px-2 py-0.5 rounded-full ${getRoleColor(user.role)}`}
                      >
                        <Text className="text-xs font-medium capitalize">
                          {user.role}
                        </Text>
                      </View>
                    </View>

                    <Text className="text-sm text-gray-500 mb-1">
                      {user.email}
                    </Text>

                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center">
                        <View
                          className={`w-2 h-2 rounded-full ${statusInfo.color} mr-2`}
                        />
                        <Text
                          className={`text-xs font-medium ${statusInfo.textColor}`}
                        >
                          {statusInfo.text}
                        </Text>
                      </View>

                      <Text className="text-xs text-gray-400">
                        {formatLastSignIn(user.auth_identity?.last_sign_in)}
                      </Text>
                    </View>
                  </View>

                  {/* Action Indicator */}
                  <View className="w-8 h-8 rounded-full bg-gray-50 items-center justify-center ml-2">
                    <Text className="text-gray-400 text-sm font-medium">›</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}

        {/* Footer */}
        {filteredUsers.length > 0 && (
          <View className="mt-6 p-6 items-center">
            <Text className="text-gray-400 text-sm">
              {filteredUsers.length === 1
                ? "1 user"
                : `${filteredUsers.length} users`}{" "}
              shown
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
