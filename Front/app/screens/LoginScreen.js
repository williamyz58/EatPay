import React, { useState } from "react";
import {
  Image,
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableHighlight,
  Alert,
} from "react-native";
import { storeUser, storeRestaurant, storeTable } from "../storage/Storage";
import AppLoading from "expo-app-loading";
import { useFonts, Inter_200ExtraLight } from "@expo-google-fonts/inter";

function LoginScreen({ navigation }) {
  let [fontsLoaded] = useFonts({
    Inter_200ExtraLight,
  });
  const [userEmail, setUserEmail] = useState(null);

  const getRestaurant = async (restaurantId) => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/restaurant/get/" + restaurantId
      );
      const json = await response.json();
      storeRestaurant(json);
    } catch (error) {
    } finally {
    }
  };
  const getRestaurantAccount = async (userId) => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/restaurant/get-from-user/" + userId
      );
      const json = await response.json();
      storeRestaurant(json);
      navigation.navigate("TabsRestaurant", {
        params: {
          restaurant: json,
        },
        screen: "OrdersRestaurant",
      });
    } catch (error) {
    } finally {
    }
  };
  const getTable = async (tableId) => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/table/get/" + tableId
      );
      const json = await response.json();
      storeTable(json);
    } catch (error) {
    } finally {
    }
  };
  const handleLogin = () => {
    if (!userEmail) {
      Alert.alert("Please fill Email");
      return;
    }
    fetch("http://192.168.1.17:8080/user/get/" + userEmail, {
      method: "POST",
      headers: {
        "Content-Type": "application/json;charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((responseJson) => {
        if (responseJson.status != "500") {
          storeUser(responseJson);
          if (responseJson.type == "2") {
            //si el usuario es usuario gestor de un restaurante
            getRestaurantAccount(responseJson.id);
          } else {
            if (responseJson.table_id != null) {
              getTable(responseJson.table_id);
              getRestaurant(responseJson.restaurant_id);
            }
            navigation.navigate("Tabs");
          }
        } else {
          Alert.alert("Please check your email");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  if (!fontsLoaded) {
    return <AppLoading />;
  } else {
    return (
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <Image style={styles.logo} source={require("../assets/logo.png")} />
          <Text style={styles.textDescription}>
            Order and Pay your own food
          </Text>
        </View>
        <View style={styles.textInputContainer}>
          <TextInput
            style={styles.textInput}
            onChangeText={(userEmail) => setUserEmail(userEmail)}
            placeholder="Introduce email"
            placeholderTextColor="grey"
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>
        <TouchableHighlight style={styles.touchableLogin} onPress={handleLogin}>
          <View style={styles.loginButton}>
            <Text>LOGIN</Text>
          </View>
        </TouchableHighlight>
        <TouchableHighlight
          style={styles.touchableRegister}
          onPress={() => {
            navigation.navigate("RegisterScreen");
          }}
        >
          <View style={styles.registerButton}>
            <Text>REGISTER</Text>
          </View>
        </TouchableHighlight>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  buttonContainer: {},
  container: {
    flex: 1,
    backgroundColor: "#F9FBF0",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  logo: {
    width: 160,
    height: 160,
    borderRadius: 80,
  },
  logoContainer: {
    position: "absolute",
    top: 100,
    alignItems: "center",
  },
  textDescription: {
    fontSize: 16,
    paddingVertical: 10,
    fontFamily: "Inter_200ExtraLight",
  },
  textInputContainer: {
    position: "absolute",
    width: "95%",
    top: "50%",
  },
  textInput: {
    marginTop: 8,
    marginBottom: 8,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "black",
  },
  touchableRegister: {
    width: "97%",
    borderRadius: 20,
    bottom: 25,
  },
  touchableLogin: {
    width: "97%",
    borderRadius: 20,
    bottom: 35,
  },
  loginButton: {
    height: 50,
    backgroundColor: "#67C6F0",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  registerButton: {
    height: 50,
    backgroundColor: "#A0A8AC",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
});

export default LoginScreen;
