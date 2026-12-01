import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import WelcomeScreen from "../../screens/WelcomeScreen";
import AccountScreen from "../../screens/AccountScreen";
import Ionicons from "@expo/vector-icons/Ionicons";
import RestaurantScreen from "../../screens/RestaurantScreen";

import {
  useFonts,
  Inter_200ExtraLight,
  Inter_300Light,
} from "@expo-google-fonts/inter";
import MenuScreen from "../../screens/MenuScreen";
import JoinTableScreen from "../../screens/JoinTableScreen";
import TableScreen from "../../screens/TableScreen";
import MakeOrderScreen from "../../screens/MakeOrderScreen";
import CartScreen from "../../screens/CartScreen";
import OrdersScreen from "../../screens/OrdersScreen";
import OrderDetailScreen from "../../screens/OrderDetailScreen";
import TableOrdersScreen from "../../screens/TableOrdersScreen";
import PayOrdersScreen from "../../screens/PayOrdersSreen";
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const PrincipalNavigator = () => {
  let [fontsLoaded] = useFonts({
    Inter_200ExtraLight,
    Inter_300Light,
  });
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TabPrincipal"
        component={Tabs}
        options={{
          title: "TabPrincipal",
          headerStyle: {
            backgroundColor: "#67C6F0",
          },
          headerShown: false,
          headerBackVisible: false,
          headerTintColor: "black",
          headerTitleStyle: {
            fontFamily: "Inter_300Light",
          },
        }}
      />
      <Stack.Screen
        name="MakeOrderScreen"
        component={MakeOrderScreen}
        options={{
          title: " ",
          headerShown: true,
          headerBackVisible: true,
          headerBackTitleVisible: false,
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: " ",
          headerShown: true,
          headerBackVisible: true,
          headerBackTitleVisible: false,
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name="OrdersRestaurant"
        component={OrdersScreen}
        options={{
          title: " ",
          headerShown: true,
          headerBackVisible: true,
          headerBackTitleVisible: false,
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name="OrderDetailScreen"
        component={OrderDetailScreen}
        options={{
          title: " ",
          headerShown: true,
          headerBackVisible: true,
          headerBackTitleVisible: false,
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name="TableOrders"
        component={TableOrdersScreen}
        options={{
          title: " ",
          headerShown: true,
          headerBackVisible: true,
          headerBackTitleVisible: false,
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name="PayOrdersScreen"
        component={PayOrdersScreen}
        options={{
          title: " ",
          headerShown: true,
          headerBackVisible: true,
          headerBackTitleVisible: false,
          headerTransparent: true,
        }}
      />
    </Stack.Navigator>
  );
};
export default PrincipalNavigator;

const Tabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "RestaurantsTab") {
            iconName = "md-restaurant";
          } else if (route.name === "Table") {
            iconName = "md-easel";
          } else if (route.name === "Orders") {
            iconName = "md-receipt";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#67C6F0",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tab.Screen
        name="RestaurantsTab"
        component={RestaurantNavigator}
        options={{
          title: "Restaurants",
          headerShown: false,
        }}
      ></Tab.Screen>
      <Tab.Screen
        name="Table"
        component={TableScreen}
        options={{
          title: "Table",
          headerShown: false,
        }}
      ></Tab.Screen>
      <Tab.Screen
        name="Orders"
        component={AccountScreen}
        options={{
          title: "Orders",
          headerStyle: {
            backgroundColor: "#67C6F0",
          },
          headerBackVisible: false,
          headerTintColor: "black",
          headerTitleStyle: {
            fontFamily: "Inter_300Light",
          },
        }}
      ></Tab.Screen>
    </Tab.Navigator>
  );
};

const RestaurantNavigator = () => {
  let [fontsLoaded] = useFonts({
    Inter_200ExtraLight,
    Inter_300Light,
  });
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Restaurants"
        component={WelcomeScreen}
        options={{
          title: "Restaurants",
          headerStyle: {
            backgroundColor: "#8DECFB",
          },
          headerShown: true,
          headerBackVisible: false,
          headerTintColor: "black",
          headerTitleStyle: {
            fontFamily: "Inter_300Light",
          },
        }}
      />
      <Stack.Screen
        name="RestaurantScreen"
        component={RestaurantScreen}
        options={{
          title: " ",
          headerShown: true,
          headerBackVisible: true,
          headerBackTitleVisible: false,
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name="MenuScreen"
        component={MenuScreen}
        options={{
          title: " ",
          headerShown: true,
          headerBackVisible: true,
          headerBackTitleVisible: false,
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name="JoinTableScreen"
        component={JoinTableScreen}
        options={{
          title: " ",
          headerShown: true,
          headerBackVisible: true,
          headerBackTitleVisible: false,
          headerTransparent: true,
        }}
      />
    </Stack.Navigator>
  );
};

const TableNavigator = () => {
  let [fontsLoaded] = useFonts({
    Inter_200ExtraLight,
    Inter_300Light,
  });
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TableScreen"
        component={TableScreen}
        options={{
          title: "Table",
          headerStyle: {
            backgroundColor: "#67C6F0",
          },
          headerShown: false,
          headerBackVisible: false,
          headerTintColor: "black",
          headerTitleStyle: {
            fontFamily: "Inter_300Light",
          },
        }}
      />
    </Stack.Navigator>
  );
};

const TabsMakeOrder = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "MakeOrderScreen") {
            iconName = "md-reader";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#67C6F0",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tab.Screen
        name="MakeOrderScreen"
        component={MakeOrderScreen}
        options={{
          title: "Menu",
          headerStyle: {
            backgroundColor: "#BFEEE8",
          },
          headerShown: false,
          headerBackVisible: false,
          headerTintColor: "black",
          headerTitleStyle: {
            fontFamily: "Inter_300Light",
          },
        }}
      ></Tab.Screen>
    </Tab.Navigator>
  );
};
