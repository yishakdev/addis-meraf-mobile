import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import LottieView from "lottie-react-native";
import { CommonActions } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";

import { getItemFromStorage, axios } from "../utils";
import { AppContainer, AppPrimaryButton } from "../components";
import { actionTypes, useStateValue } from "../context";

const SplashScreen = ({ navigation }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasConnection, setHasConnection] = useState(true);
  const [, dispatch] = useStateValue();

  useEffect(() => {
    checkInternetConnection();
  }, []);

  async function isLoggedIn() {
    const hasAuth = await getItemFromStorage("hasAuth");
    if (hasAuth == null || hasAuth == false || hasAuth == "false") {
      const resetAction = CommonActions.reset({
        index: 1,
        routes: [{ name: "Language" }],
      });
      navigation.dispatch(resetAction);
    } else {
      try {
        const userId = await getItemFromStorage("userId");
        const token = await getItemFromStorage("token");

        const request = await axios.post("/api/user/getUserDetails", {
          id: userId,
          token: token,
        });

        if (request.status == 200) {
          dispatch({
            type: actionTypes.SET_USER,
            id: request.data.id,
            first_name: request.data.first_name,
            last_name: request.data.last_name,
            phone: request.data.phone,
            avatar: request.data.avatar,
            referral_code: request.data.referral_code,
            balance: request.data.balance,
            round: request.data.round,
            point: request.data.point,
            token: request.data.token,
            bank_name: request.data.bank_name,
            account_holder_name: request.data.account_holder_name,
            account_number: request.data.account_number,
            hasFinishedCurrentRound: request.data.hasFinishedCurrentRound,
          });
          const resetAction = CommonActions.reset({
            index: 1,
            routes: [{ name: "Main" }],
          });
          navigation.dispatch(resetAction);
        }
      } catch (err) {
        setIsLoading(false);
        setHasConnection(false);
      }
    }
  }

  async function checkInternetConnection() {
    setIsLoading(true);
    setHasConnection(true);
    const state = await NetInfo.fetch();
    if (state.isConnected == false) {
      setIsLoading(false);
      setHasConnection(false);
    } else {
      isLoggedIn();
    }
  }

  return (
    <AppContainer style={styles.container}>
      <View style={{ width: "100%" }}>
        {isLoading === true ? (
          <LottieView
            autoPlay
            loop
            source={require("../../assets/animations/loading.json")}
            style={styles.animation}
          />
        ) : null}
        {hasConnection === false ? (
          <>
            <Text style={styles.notInternetText}>
              Unable to connect to our server. Make sure your are connected to
              the internet connection.
            </Text>

            <AppPrimaryButton
              text="Retry"
              style={{ marginTop: 16 }}
              onPress={() => checkInternetConnection()}
            />
          </>
        ) : null}
      </View>
    </AppContainer>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingLeft: 16,
    paddingRight: 16,
  },
  animation: {
    width: "100%",
  },
  notInternetText: {
    fontSize: 18,
    textAlign: "center",
    fontFamily: "Poppins-Regular",
  },
});
