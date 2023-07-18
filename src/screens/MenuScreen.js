import { StyleSheet, Share, Image, Text, ScrollView } from "react-native";
import React from "react";
import { useTranslation } from "react-i18next";

import {
  AppContainer,
  AppPrimaryButton,
  AppSecondaryButton,
  AppToolbarBack,
} from "../components";
import { useStateValue } from "../context";
import { API_BASE_URL } from "../config";

const MenuScreen = ({ navigation }) => {
  const [state] = useStateValue();

  const { t } = useTranslation();

  const onShare = async () => {
    try {
      await Share.share({
        // message:
        //   "Addis Meraf, Download the 'Addis Meraf' App From Google Play Store and Use the Referral Code '" +
        //   state.referral_code +
        //   "' to Register.",
        message:
          "Click On This Link To Register To Addis Meraf " +
          API_BASE_URL +
          "/user/register?referred_by=" +
          state.referral_code,
      });
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <AppContainer>
      <AppToolbarBack text={t("inviteFriends")} navigation={navigation} />

      <ScrollView>
        <Image
          source={require("../../assets/images/icons/reffer.png")}
          style={{
            width: "100%",
            height: 300,
            marginTop: 16,
            resizeMode: "contain",
          }}
        />

        <AppPrimaryButton
          onPress={() => onShare()}
          style={{
            width: "90%",
            marginLeft: 16,
            marginRight: 16,
            marginTop: 16,
          }}
          text={t("inviteFriends")}
        />

        <Text
          style={{
            textAlign: "center",
            marginTop: 16,
            fontSize: 18,
            fontFamily: "Poppins-Regular",
          }}
        >
          {t("or")}
        </Text>

        <AppSecondaryButton
          style={{
            width: "90%",
            marginLeft: 16,
            marginRight: 16,
            marginTop: 16,
          }}
          text={t("applyForAgent")}
          onPress={() => navigation.navigate("ApplyForAgent")}
        />
      </ScrollView>
    </AppContainer>
  );
};

export default MenuScreen;

const styles = StyleSheet.create({
  button: {
    width: "90%",
    height: 100,
  },
});
