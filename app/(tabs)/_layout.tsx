import AntDesign from "@expo/vector-icons/AntDesign";

import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveBackgroundColor: "red",
          tabBarActiveTintColor: "white",
          tabBarInactiveTintColor: "black",
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <AntDesign name="home" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="login"
          options={{
            title: "Login",
            tabBarIcon: ({ color, size }) => (
              <AntDesign name="login" size={24} color={color} />
            ),
          }}
        />{" "}
      </Tabs>
    </>
  );
}
