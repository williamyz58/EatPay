import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AddPlateScreen from "../../screens/AddPlateScreen";
import EditPlateScreen from "../../screens/EditPlateScreen";
import RestaurantOrderScreen from "../../screens/ResctaurantOrdersScreen";
import RestaurantMenuScreen from "../../screens/RestaurantMenuScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Ionicons from "@expo/vector-icons/Ionicons";
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TabsRestaurant = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "OrdersRestaurant") {
            iconName = "md-clipboard";
          } else if (route.name === "MenuStackNavigator") {
            iconName = "md-book";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#67C6F0",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tab.Screen
        name="OrdersRestaurant"
        component={RestaurantOrderScreen}
        options={{
          title: "Orders",
          headerShown: false,
        }}
      ></Tab.Screen>
      <Tab.Screen
        name="MenuStackNavigator"
        component={RestaurantMenuNavigator}
        options={{
          title: "Menu",
          headerShown: false,
        }}
      ></Tab.Screen>
    </Tab.Navigator>
  );
};
export default TabsRestaurant;

const RestaurantMenuNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Menu"
        component={RestaurantMenuScreen}
        options={{
          title: " ",
          headerShown: true,
          headerBackVisible: true,
          headerBackTitleVisible: false,
          headerTransparent: true,
        }}
      />

      <Stack.Screen
        name="AddPlateScreen"
        component={AddPlateScreen}
        options={{
          title: " ",
          headerShown: true,
          headerBackVisible: true,
          headerBackTitleVisible: false,
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name="EditPlateScreen"
        component={EditPlateScreen}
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
