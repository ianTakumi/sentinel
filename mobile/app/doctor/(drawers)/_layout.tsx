import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Drawer } from "expo-router/drawer";
import { MaterialIcons, Entypo, Feather, AntDesign } from "@expo/vector-icons";
import { Link, usePathname, useRouter, router } from "expo-router";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useAppDispatch, useAppSelector } from "@/app/redux/hooks";
import { logout } from "@/app/redux/slices/authSlice";

const getHeaderTitle = (pathTitle: string) => {
  switch (pathTitle) {
    case "":
      return "Dashboard";
    case "users":
      return "Users";
    case "profile":
      return "My Profile";
  }
};

const CustomHeader = ({
  navigation,
}: {
  navigation: DrawerNavigationProp<any>;
}) => {
  const user = useAppSelector((state: any) => state.auth.user);
  const firstInitial =
    user?.parsedUser?.firstname?.charAt(0)?.toUpperCase() || "U";

  const pathName = usePathname();
  const pathTitle = pathName.split("/").slice(2).join("/");

  return (
    <View className="pl-4 pt-10 pb-5 flex flex-row-reverse justify-between   items-center bg-[#fff]">
      <View className="mr-4">
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <View className="w-10 h-10 rounded-full bg-yellow-500 items-center justify-center">
            <Text className="text-white font-bold text-lg">{firstInitial}</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View className="flex flex-row items-center gap-4">
        <Text className="text-black font-bold font-mono text-3xl">
          {getHeaderTitle(pathTitle)}
        </Text>
      </View>
    </View>
  );
};

const CustomDrawerContent = (props: any) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state: any) => state.auth.user);
  const firstInitial =
    user?.parsedUser?.firstname?.charAt(0)?.toUpperCase() || "U";

  const handleLogout = () => {
    console.log("Successfully log out");
    dispatch(logout());
    router.replace("/Login");
  };

  return (
    <ScrollView
      {...props}
      contentContainerStyle={{
        flexGrow: 1,
        backgroundColor: "#FFFFFF", // White background
      }}
    >
      {/* Custom content inside the Drawer */}
      <TouchableOpacity>
        <Link href="/doctor/profile">
          <View className="p-4 flex flex-row items-center mt-3">
            <View className="w-10 h-10 rounded-full bg-yellow-500 items-center justify-center">
              <Text className="text-white font-bold text-lg">
                {firstInitial}
              </Text>
            </View>
            <View className="ml-4">
              <Text className="text-blue-900">
                {user?.parsedUser
                  ? `${user.parsedUser.firstname} ${user.parsedUser.lastname}`
                  : "Guest User"}
              </Text>
              <Text className="text-blue-600">View profile</Text>
            </View>
          </View>
        </Link>
      </TouchableOpacity>

      {/* break line */}
      <View className="border-b border-blue-200"></View>

      {/* Main content */}
      <View className="mx-5 my-6 ">
        <TouchableOpacity onPress={handleLogout}>
          <View className="flex flex-row items-center">
            <AntDesign
              name="logout"
              size={24}
              color="#1E40AF"
              className="mr-5"
            />
            <Text className="text-blue-900 font-bold text-xl ">Logout</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// Main Layout with Drawer
const Layout = () => {
  return (
    <Drawer
      screenOptions={{
        header: (props) => <CustomHeader {...props} />, // Use the custom header
        drawerContentStyle: { backgroundColor: "#1F1F1F" }, // Drawer background color
        drawerStyle: { backgroundColor: "#141414" }, // Optional: Make the drawer background black\
        drawerPosition: "right",
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />} // Use custom drawer content
    ></Drawer>
  );
};

export default Layout;
