import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./app/screens/LoginScreen";
import TabsRestaurant from "./app/components/navigation/TabsRestaurant";
import {
  useFonts,
  Inter_200ExtraLight,
  Inter_300Light,
} from "@expo-google-fonts/inter";
import RegisterScreen from "./app/screens/RegisterScreen";
import PrincipalNavigator from "./app/components/navigation/Tabs";
const Stack = createNativeStackNavigator();

export default function App() {
  let [fontsLoaded] = useFonts({
    Inter_200ExtraLight,
    Inter_300Light,
  });
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name={"LoginScreen"}
          component={LoginScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name={"Tabs"}
          component={PrincipalNavigator}
          options={{
            headerShown: false,
          }}
        ></Stack.Screen>
        <Stack.Screen
          name={"TabsRestaurant"}
          component={TabsRestaurant}
          options={{
            headerShown: false,
          }}
        ></Stack.Screen>
        <Stack.Screen
          name={"RegisterScreen"}
          component={RegisterScreen}
          options={{
            headerShown: true,
            headerTitle: "REGISTER",
            headerBackTitleVisible: false,
            headerTransparent: true,
          }}
        ></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
