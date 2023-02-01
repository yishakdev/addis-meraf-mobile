import { ScrollView, StyleSheet, Text } from "react-native";
import React from "react";
import { useTranslation } from "react-i18next";

import { AppContainer, AppToolbar, AppPrimaryButton } from "../components";
import { setItemToStorage } from "../utils";

const SettingsScreen = ({ navigation }) => {
  const { t, i18n } = useTranslation();

  async function updateLanguage(code) {
    await setItemToStorage("language", code);
    i18n.changeLanguage(code);
    return navigation.navigate("Home");
  }

  return (
    <AppContainer>
      <AppToolbar navigation={navigation} text={t("settings")} />

      <Text style={styles.text}>{t("chooseLanguage")}</Text>

      <ScrollView
        style={{ flex: 1, width: "100%", paddingLeft: 16, paddingRight: 16 }}
      >
        <AppPrimaryButton
          text={"English"}
          style={{ marginTop: 16 }}
          onPress={() => updateLanguage("en")}
        />
        <AppPrimaryButton
          text={"Amharic"}
          style={{ marginTop: 16 }}
          onPress={() => updateLanguage("am")}
        />
        <AppPrimaryButton
          text={"Affan Oromo"}
          style={{ marginTop: 16 }}
          onPress={() => updateLanguage("om")}
        />
        <AppPrimaryButton
          text={"Wolayita"}
          style={{ marginTop: 16 }}
          onPress={() => updateLanguage("wal")}
        />
        <AppPrimaryButton
          text={"Tigrinya"}
          style={{ marginTop: 16 }}
          onPress={() => updateLanguage("ti")}
        />
        <AppPrimaryButton
          text={"France"}
          style={{ marginTop: 16 }}
          onPress={() => updateLanguage("fr")}
        />
      </ScrollView>
    </AppContainer>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  text: {
    fontFamily: "Poppins-Regular",
    fontSize: 18,
    textAlign: "center",
    marginTop: 16,
    color: "#000",
  },
});
