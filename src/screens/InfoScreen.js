import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTranslation } from "react-i18next";

import { AppToolbarBack, AppContainer } from "../components";

const InfoScreen = ({ navigation }) => {
  const { t } = useTranslation();

  return (
    <AppContainer>
      <AppToolbarBack navigation={navigation} text={t("aboutUs")} />
      <View
        style={{ flex: 1, alignContent: "center", justifyContent: "center" }}
      >
        <Text
          style={{
            marginLeft: 16,
            marginRight: 16,
            fontFamily: "Poppins-Regular",
            fontSize: 18,
            textAlign: "center",
          }}
        >
          {t("aboutText")}
        </Text>

        <Image
          source={require("../../assets/images/icons/addis-meraf.png")}
          style={{
            width: "100%",
            height: 200,
            resizeMode: "contain",
            marginTop: 16,
          }}
        />
      </View>
    </AppContainer>
  );
};

export default InfoScreen;

const styles = StyleSheet.create({});
