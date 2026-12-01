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
import { storeUser, getUser } from "../storage/Storage";
import AppLoading from "expo-app-loading";
import { useFonts, Inter_200ExtraLight } from "@expo-google-fonts/inter";

function RegisterScreen({ navigation }) {
  let [fontsLoaded] = useFonts({
    Inter_200ExtraLight,
  });
  const [email, setEmail] = useState(null);
  const [name, setName] = useState(null);
  const [phone, setPhone] = useState(null);

  const handleRegsiter = () => {
    if (!email || !name || !phone) {
      Alert.alert("Please fill data");
      return;
    }
    fetch("http://192.168.1.17:8080/user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json;charset=UTF-8",
      },

      body: JSON.stringify({
        name,
        phone,
        email,
        type: "1",
      }),
    })
      .then((response) => response.json())
      .then((responseJson) => {
        if (responseJson.name === name) {
          console.log(responseJson);
          navigation.navigate("LoginScreen");
        } else {
          Alert.alert("Please check data");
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
          <Text style={styles.text}>Full Name</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={(name) => setName(name)}
            placeholder="Ex: William Yang"
            placeholderTextColor="grey"
          />
          <Text style={styles.text}>Email</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={(email) => setEmail(email)}
            placeholder="Ex: wyang@edu.tecnocampus.cat"
            placeholderTextColor="grey"
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <Text style={styles.text}>Phone</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={(phone) => setPhone(phone)}
            placeholder="Ex: 664432954"
            placeholderTextColor="grey"
            autoCapitalize="none"
            keyboardType="number-pad"
            returnKeyType="done"
          />
        </View>

        <TouchableHighlight
          style={styles.touchableRegister}
          onPress={handleRegsiter}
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
    top: "35%",
  },
  text: {
    marginTop: 14,
  },
  textInput: {
    marginTop: 0,
    marginBottom: 0,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "black",
  },
  touchableLogin: {
    width: "97%",
    borderRadius: 20,
    bottom: 35,
  },
  touchableRegister: {
    width: "97%",
    borderRadius: 20,
    bottom: 25,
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

export default RegisterScreen;
