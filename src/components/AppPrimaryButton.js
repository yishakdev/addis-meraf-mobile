import { StyleSheet, Text, TouchableOpacity } from "react-native";
import React from "react";

const AppPrimaryButton = ({ style, text, onPress, disabled, ...props }) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: disabled == true ? "#4db36e" : "#2FB75C" },
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      {...props}
    >
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default AppPrimaryButton;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 48,
    borderRadius: 999,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    elevation: 10,
  },
  text: {
    fontSize: 16,
    color: "#fff",
    textTransform: "uppercase",
    fontFamily: "Poppins-Bold",
  },
});
