// src/utils/authStorage.ts
import AsyncStorage from "@react-native-async-storage/async-storage";

const AUTH_KEY = "auth_user";

export const saveUserData = async (user: any) => {
  try {
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(user));
  } catch (error) {
    console.error("Failed to save user", error);
  }
};

export const hasOnboarded = async () => {
  try {
    const value = await AsyncStorage.getItem("hasOnboarded");
    return value === "true";
  } catch (error) {
    console.error("Failed to check onboarding status", error);
    return false;
  }
};

export const saveOnBoarded = async (status: boolean) => {
  try {
    await AsyncStorage.setItem("hasOnboarded", String(status));
  } catch (error) {
    console.error("Failed to set onboarding status", error);
  }
};

export const getUserData = async () => {
  try {
    const data = await AsyncStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Failed to load user", error);
    return null;
  }
};

export const clearUserData = async () => {
  try {
    await AsyncStorage.removeItem(AUTH_KEY);
  } catch (error) {
    console.error("Failed to clear user", error);
  }
};
