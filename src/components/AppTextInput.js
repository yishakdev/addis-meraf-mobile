import { StyleSheet, Text, View, TextInput } from "react-native";
import React from "react";

const AppTextInput = ({
  label,
  placeholder,
  labelStyle,
  inputStyle,
  setValue,
  secureTextEntry,
  keyboardType,
  value,
}) => {
  return (
    <View style={{ width: "100%" }}>
      <Text style={[styles.text, labelStyle]}>{label}</Text>
      <TextInput
        style={[styles.textInput, inputStyle]}
        placeholder={placeholder}
        onChangeText={(text) => {
          setValue(text);
        }}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        value={value}
      />
    </View>
  );
};

export default AppTextInput;

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    fontFamily: "Poppins-Regular",
  },
  textInput: {
    width: "100%",
    height: 48,
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 10,
    backgroundColor: "#FFF",
    borderRadius: 999,
    fontSize: 16,
    color: "#000",
    textAlign: "center",
    marginTop: 8,
    fontFamily: "Poppins-Regular",
  },
});
