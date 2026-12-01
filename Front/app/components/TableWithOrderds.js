import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, FlatList, RefreshControl } from "react-native";
import { TableCard } from "./TableCard";
import PlateTable from "./PlateTable";
const wait = (timeout) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};
export function TableWithOrders({ table }) {
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = React.useState(false);
  const getTablesPlates = async () => {
    try {
      const response = await fetch(
        "http://192.168.1.17:8080/plate/get-new-by-table/" + table.id
      );
      const json = await response.json();
      setData(json);
    } catch (error) {
    } finally {
    }
  };
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getTables();
    wait(800).then(() => setRefreshing(false));
  }, []);
  useEffect(() => {
    getTablesPlates();
  }, []);

  function renderProduct({ item: plate }) {
    return <PlateTable plate={plate} onPress={() => {}} />;
  }
  return (
    <TableCard style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.name}>Table nº {table.number_table}</Text>
      </View>
      <FlatList
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        style={styles.productsList}
        contentContainerStyle={styles.productsListContainer}
        data={data}
        renderItem={renderProduct}
      />
    </TableCard>
  );
}
const styles = StyleSheet.create({
  card: {
    marginVertical: 3,
    flexDirection: "row",
  },
  productsListContainer: {
    backgroundColor: "#F9FBF0",
    paddingVertical: 8,
    marginHorizontal: 8,
  },
  productsList: {
    backgroundColor: "#F9FBF0",
    flex: 1,
  },
  iconsContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  infoContainer: {
    padding: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: "bold",
  },
  description: {
    fontSize: 13,
    fontWeight: "400",
    color: "#787878",
  },
});
export default TableWithOrders;
