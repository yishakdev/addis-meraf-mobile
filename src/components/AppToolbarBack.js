import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";

const AppToolbarBack = ({ text, navigation }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate("Home")}>
        <Image
          source={require("../../assets/images/icons/ic-back.png")}
          style={styles.menu}
        />
      </TouchableOpacity>

      <Text style={styles.title}>{text}</Text>

      {/* <TouchableOpacity onPress={() => navigation.navigate("Info")}>
        <Image
          source={require("../../assets/images/icons/ic-info.png")}
          style={styles.about}
        />
      </TouchableOpacity> */}
      <View style={styles.about}></View>
    </View>
  );
};

export default AppToolbarBack;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 48,
    elevation: 10,
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  menu: {
    width: 30,
    height: 30,
    marginLeft: 16,
  },
  title: {
    fontFamily: "PTSansNarrow-Bold",
    fontSize: 24,
    textTransform: "uppercase",
    color: "#000",
  },
  about: {
    width: 30,
    height: 30,
    marginRight: 16,
  },
});
