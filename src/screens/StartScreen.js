import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTranslation } from "react-i18next";

import {
  AppContainer,
  AppPrimaryButton,
  AppSecondaryButton,
} from "../components";

const StartScreen = ({ navigation }) => {
  const { t } = useTranslation();
  return (
    <AppContainer style={styles.container}>
      <View
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        {/* <Image
          source={require("../../assets/images/icons/logo.png")}
          style={styles.image1}
        /> */}
        <Image
          source={require("../../assets/images/icons/addis-meraf.png")}
          style={styles.image2}
          resizeMode="cover"
        />
      </View>

      <View style={styles.buttonsContainer}>
        <AppPrimaryButton
          text={t("register")}
          onPress={() => {
            navigation.navigate("Register");
          }}
        />
        <AppSecondaryButton
          style={{ marginTop: 16 }}
          text={t("login")}
          onPress={() => {
            navigation.navigate("Login");
          }}
        />
      </View>
    </AppContainer>
  );
};

export default StartScreen;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  image1: {
    width: 100,
    height: 100,
  },
  image2: {
    width: "50%",
    height: 200,
  },
  buttonsContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    paddingLeft: 16,
    paddingRight: 16,
    paddingBottom: 16,
  },
});
