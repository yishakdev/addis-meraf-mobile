import { Alert, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTranslation } from "react-i18next";
import LottieView from "lottie-react-native";
import { useStateValue, actionTypes } from "../context";

import {
  AppContainer,
  AppToolbar,
  AppTextInput,
  AppPrimaryButton,
} from "../components";
import { useState } from "react";

import { axios } from "../utils";

const WithdrawPointScreen = (navigation) => {
  const { t } = useTranslation();

  const [state, dispatch] = useStateValue();

  const [isLoading, setIsLoading] = useState(false);
  const [amount, setAmount] = useState(false);

  async function withdraw() {
    if (amount == "") {
      return Alert.alert("Error", "Amount is Required!");
    }

    try {
      setIsLoading(true);
      const request = await axios.post("/api/points/withdraw", {
        id: state.id,
        token: state.token,
        amount: amount,
      });

      setIsLoading(false);

      if (request.status == 201) {
        return Alert.alert("Message", request.data.message);
      }
    } catch (err) {
      setIsLoading(false);
      if (err.code === "ECONNABORTED") {
        return Alert.alert("Error", err.message);
      }

      return Alert.alert("Error", err.response.data.message);
    }
  }

  return (
    <AppContainer>
      <AppToolbar navigation={navigation} text={t("withdraw_point")} />

      <View style={{ paddingLeft: 16, paddingRight: 16 }}>
        <AppTextInput
          placeholder={t("amount")}
          style={{ marginTop: 16 }}
          setValue={(text) => {
            setAmount(text);
          }}
        />
        <AppPrimaryButton
          text={t("withdraw_point")}
          style={{ marginTop: 16 }}
          onPress={() => withdraw()}
        />
      </View>

      {isLoading ? (
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
          }}
        >
          <LottieView
            autoPlay
            loop
            source={require("../../assets/animations/loading.json")}
            style={{ width: 100, height: 100 }}
          />
        </View>
      ) : null}
    </AppContainer>
  );
};

export default WithdrawPointScreen;

const styles = StyleSheet.create({});
