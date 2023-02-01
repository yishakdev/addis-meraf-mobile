import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTranslation } from "react-i18next";

import { AppContainer, AppPrimaryButton } from "../components";

const WaitingForApprovalScreen = ({ navigation }) => {
  const { t } = useTranslation();

  return (
    <AppContainer>
      <ScrollView>
        <View style={styles.container}>
          <Image
            source={require("../../assets/images/icons/waiting.png")}
            style={styles.image}
          />

          <Text style={[styles.text, { marginTop: 24 }]}>
            {t("waitForApproval")}
          </Text>

          <Text
            style={{
              fontSize: 20,
              textAlign: "center",
              marginTop: 24,
              fontFamily: "Poppins-Regular",
            }}
          >
            {t("waitForApproval2")}
          </Text>

          <AppPrimaryButton
            style={{ marginTop: 24 }}
            text="Home Screen"
            onPress={() => navigation.navigate("Start")}
          />
        </View>
      </ScrollView>
    </AppContainer>
  );
};

export default WaitingForApprovalScreen;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    paddingLeft: 16,
    paddingRight: 16,
  },
  image: {
    width: 120,
    height: 120,
    marginTop: 48,
  },
  text: {
    fontSize: 24,
    fontFamily: "Poppins-Bold",
    color: "#2FB75C",
    textAlign: "center",
  },
});
