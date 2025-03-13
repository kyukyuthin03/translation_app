import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "./screens/HomeScreen";
import TranslationScreen from "./screens/TranslationScreen";
import HistoryScreen from "./screens/HistoryScreen";
import { MaterialIcons } from "@expo/vector-icons"; // For tab icons

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TranslationStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Translate" component={TranslationScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Translate"
        screenOptions={{
          tabBarActiveTintColor: "#ffffff", // Active tab color
          tabBarInactiveTintColor: "#ffff00", // Inactive tab color
          tabBarStyle: {
            backgroundColor: "#4CAF50", // Tab bar background color
            borderTopColor: "#388E3C", // Border color for tabs
          },
          headerShown: false
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarLabel: "Home",
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="home" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Translate"
          component={TranslationStack}
          options={{
            tabBarLabel: "Translate",
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="translate" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="History"
          component={HistoryScreen}
          options={{
            tabBarLabel: "History",
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="history" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
