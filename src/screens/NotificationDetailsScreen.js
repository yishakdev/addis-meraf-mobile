import { Image, ScrollView, StyleSheet, View, Alert } from "react-native";
import React, { useState } from "react";
import LottieView from "lottie-react-native";
import { useTranslation } from "react-i18next";

import {
  AppContainer,
  AppPrimaryButton,
  AppSecondaryButton,
  AppToolbarBack,
} from "../components";
import { API_BASE_URL } from "../config";
import { axios } from "../utils";
import { useStateValue, actionTypes } from "../context";

const NotificationDetailsScreen = ({ route, navigation }) => {
  const { t } = useTranslation();

  const { notification } = route.params;
  const [isLoading, setIsLoading] = useState();

  const [state, dispatch] = useStateValue();

  async function approve() {
    try {
      // setIsLoading(true);

      // const request = await axios.post("/api/user/getTotalReferredUsers", {
      //   id: state.id,
      //   token: state.token,
      // });

      // setIsLoading(false);

      // if (parseInt(request.data.referredUsers) < 2) {
      //   return Alert.alert(
      //     "",
      //     "You Need To Invite Two Users In Order To Approve Payments."
      //   );
      // }

      setIsLoading(true);

      const request2 = await axios.post(
        "/api/notifications/approve/" + notification.id,
        {
          id: state.id,
          token: state.token,
        }
      );

      setIsLoading(false);

      if (request2.status == 200) {
        return navigation.navigate("Splash");
      }
    } catch (err) {
      setIsLoading(false);
      if (err.code === "ECONNABORTED") {
        return Alert.alert("Error", err.message);
      }

      if (err.response.data.messageCode == 1) {
        dispatch({
          action: actionTypes.FINISH_ROUND,
          hasFinishedCurrentRound: "true",
        });
      }

      if (err.response.data.messageCode == 2) {
        Alert.alert("Error", err.response.data.message);
        return navigation.navigate("CommissionPayment", {
          amount: err.response.data.amount,
        });
      }

      return Alert.alert("Error", err.response.data.message);
    }
  }

  async function report() {
    const reporterId = state.id;
    const reportedId = notification.payer_id;

    try {
      setIsLoading(true);

      const request2 = await axios.post("/api/notifications/report/1", {
        id: state.id,
        token: state.token,
        reporter: reporterId,
        reported: reportedId,
      });

      setIsLoading(false);

      if (request2.status == 200) {
        return Alert.alert("Error", "Reported Successfully!");
      }
    } catch (err) {
      setIsLoading(false);
      if (err.code === "ECONNABORTED") {
        return Alert.alert("Error", err.message);
      }

      if (err.response.data.messageCode == 2) {
        Alert.alert("Error", err.response.data.message);
        return navigation.navigate("CommissionPayment", {
          amount: err.response.data.amount,
        });
      }

      return Alert.alert("Error", err.response.data.message);
    }
  }

  return (
    <AppContainer>
      <AppToolbarBack text={t("details")} navigation={navigation} />

      <ScrollView>
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            source={{
              uri:
                API_BASE_URL +
                "/public/uploads/receipt/" +
                notification.receipt,
            }}
            style={{
              width: "90%",
              height: 300,
              resizeMode: "contain",
              marginLeft: 16,
              marginRight: 16,
              marginTop: 16,
            }}
          />

          <AppPrimaryButton
            style={{
              marginTop: 16,
              width: "90%",
            }}
            text={t("approve")}
            onPress={() => approve()}
            disabled={isLoading}
          />
          <AppSecondaryButton
            style={{ marginTop: 16, width: "90%" }}
            text="Report"
            onPress={() => report()}
          />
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
        </View>
      </ScrollView>
    </AppContainer>
  );
};

export default NotificationDetailsScreen;

const styles = StyleSheet.create({});
