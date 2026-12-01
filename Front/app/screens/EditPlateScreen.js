import React, { useState } from "react";
import {
  ImageBackground,
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableHighlight,
  Alert,
} from "react-native";

import AppLoading from "expo-app-loading";
import { useFonts, Inter_200ExtraLight } from "@expo-google-fonts/inter";

function EditPlateScreen({ navigation, route }) {
  let [fontsLoaded] = useFonts({
    Inter_200ExtraLight,
  });
  const { restaurant } = route.params;
  const { plate } = route.params;

  const [name, setName] = useState(route.params.plate.name);
  const [description, setDescription] = useState(
    route.params.plate.description
  );
  const [price, setPrice] = useState(route.params.plate.price);

  const handleEditPlate = () => {
    if (!name || !description || !price) {
      Alert.alert("Please fill data");
      return;
    }
    fetch("http://192.168.1.17:8080/plate/edit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json;charset=UTF-8",
      },

      body: JSON.stringify({
        id: plate.id,
        name: name,
        description: description,
        price: price,
      }),
    })
      .then((response) => response.json())
      .then((responseJson) => {
        if (responseJson.name === name) {
          navigation.navigate("Menu");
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
      <View style={styles.containerPrincipal}>
        <ImageBackground
          style={styles.containerText}
          source={{
            uri: restaurant.image,
          }}
        ></ImageBackground>
        <View style={styles.container2}>
          <Text style={styles.nameText}> {restaurant.name} </Text>
          <View style={styles.lineTop}></View>
          <Text style={styles.descriptionText}> Edit Plate</Text>
          <View style={styles.lineBottom}></View>
        </View>

        <View style={styles.textInputContainer}>
          <Text style={styles.text}>Plate name</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={(name) => setName(name.toUpperCase())}
            value={name}
          />
          <Text style={styles.text}>Description</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={(description) => setDescription(description)}
            value={description}
          />
          <Text style={styles.text}>Price</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={(price) => setPrice(price.replace(/,/g, "."))}
            value={price}
            keyboardType="numeric"
            returnKeyType="done"
          />
        </View>
        <View style={styles.buttonContainer}>
          <TouchableHighlight
            style={styles.touchableAdd}
            onPress={handleEditPlate}
          >
            <View style={styles.addButton}>
              <Text>Confirm</Text>
            </View>
          </TouchableHighlight>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container2: {
    flex: 0.15,
    alignItems: "center",
    backgroundColor: "#F9FBF0",
  },
  container: {
    flex: 1,
    backgroundColor: "#F9FBF0",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  containerPrincipal: {
    flex: 1,
    backgroundColor: "#F9FBF0",
  },
  containerText: {
    alignItems: "center",
    flex: 0.2,
    backgroundColor: "#F9FBF0",
  },
  buttonContainer: {
    top: 10,
    justifyContent: "center",
    alignItems: "center",
    borderTopWidth: 0.5,
    borderTopColor: "#67C6F0",
  },
  lineTop: {
    width: "90%",
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#67C6F0",
    marginTop: 5,
  },
  lineBottom: {
    width: "90%",
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#67C6F0",
  },
  textDescription: {
    fontSize: 16,
    paddingVertical: 10,
    fontFamily: "Inter_200ExtraLight",
  },
  textInputContainer: {
    width: "95%",
    padding: 10,
  },
  nameText: {
    marginTop: 10,
    fontSize: 25,
    fontWeight: "bold",
  },
  descriptionText: {
    fontSize: 16,
    fontWeight: "normal",
    marginTop: 6,
    marginBottom: 6,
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

  touchableAdd: {
    padding: 10,
    width: "97%",
    borderRadius: 20,
  },

  addButton: {
    height: 50,
    backgroundColor: "#67C6F0",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
});

export default EditPlateScreen;
