import AsyncStorage from "@react-native-async-storage/async-storage";

export const storeUser = async (value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem("@user", jsonValue);
  } catch (e) {
    return null;
  }
};
export const storeRestaurant = async (value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem("@restaurant", jsonValue);
  } catch (e) {
    return null;
  }
};
export const storeTable = async (value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem("@table", jsonValue);
  } catch (e) {
    return null;
  }
};
export const storeCart = async (value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem("@cart", jsonValue);
  } catch (e) {
    return null;
  }
};

export const getUser = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem("@user");
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    return null;
  }
};
