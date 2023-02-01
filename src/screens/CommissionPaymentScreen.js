import { Alert, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import LottieView from "lottie-react-native";
import * as ImagePicker from "expo-image-picker";
import { useTranslation } from "react-i18next";

import { useStateValue, actionTypes } from "../context";
import { AppContainer, AppToolbarBack, AppPrimaryButton } from "../components";
import { axios } from "../utils";

const CommissionPaymentScreen = ({ route, navigation }) => {
  const { amount } = route.params;
  const [state] = useStateValue();
  const [receipt, setReceipt] = useState(null);
  const [paymentInfo, setPaymentInfo] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const { t } = useTranslation();

  useEffect(() => {
    getPaymentInfo();
  }, []);

  async function uploadReceipt() {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setReceipt(result);
    }
  }

  async function getPaymentInfo() {
    try {
      setIsLoading(true);

      const request = await axios.post("/api/banks");

      setIsLoading(false);

      if (request.status == 200) {
        setPaymentInfo(request.data);
      }
    } catch (err) {
      setIsLoading(false);
      if (err.code === "ECONNABORTED") {
        return Alert.alert(err.message);
      }

      return Alert.alert(err.response.data.message);
    }
  }

  async function pay() {
    if (receipt == null) {
      return Alert.alert("Error", "Upload receipt first!");
    }

    const formData = new FormData();

    formData.append("id", state.id);
    formData.append("token", state.token);
    formData.append("amount", amount);
    formData.append("receipt", {
      uri:
        Platform.OS === "android"
          ? receipt.uri
          : receipt.uri.replace("file://", ""),
      name: `image-${Math.ceil(Math.random() * 1000)}.jpg`,
      type: "image/jpeg",
    });

    try {
      setIsLoading(true);

      const request = await axios.post("/api/payCommission", formData, {
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      });

      setIsLoading(false);

      if (request.status == 201) {
        return Alert.alert("", request.data.message);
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
      <AppToolbarBack navigation={navigation} text="Commission Payment" />
      {isLoading === false ? (
        <>
          {paymentInfo ? (
            <View style={[styles.container]}>
              <Text
                style={{
                  marginTop: 16,
                  fontSize: 16,
                  fontFamily: "Poppins-Regular",
                  textAlign: "center",
                }}
              >
                {t("paymentText")}
              </Text>

              <View
                style={{
                  width: "100%",
                  padding: 20,
                  backgroundColor: "#FFF",
                  elevation: 10,
                  shadowColor: "#171717",
                  shadowOffset: { width: -2, height: 4 },
                  shadowOpacity: 0.2,
                  shadowRadius: 5,
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: 16,
                  borderRadius: 10,
                }}
              >
                <View style={{ width: "50%" }}>
                  <Text
                    style={{
                      fontSize: 18,
                      fontFamily: "Poppins-Bold",
                      color: "#000",
                    }}
                  >
                    {t("bankName")}:
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: "Poppins-Bold",
                      color: "#000",
                    }}
                  >
                    {"accountHolderName"}:
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: "Poppins-Bold",
                      color: "#000",
                    }}
                  >
                    {t("accountNumber")}:
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: "Poppins-Bold",
                      color: "#000",
                    }}
                  >
                    {t("amountToBePaid")}:
                  </Text>
                </View>
                <View style={{ width: "50%" }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: "Poppins-Regular",
                      color: "#222",
                    }}
                  >
                    {paymentInfo.bankName}
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: "Poppins-Regular",
                      color: "#222",
                    }}
                  >
                    {paymentInfo.bankHolderName}
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: "Poppins-Regular",
                      color: "#222",
                    }}
                  >
                    {paymentInfo.bankAccountNumber}
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: "Poppins-Regular",
                      color: "#222",
                    }}
                  >
                    {amount} Br
                  </Text>
                </View>
              </View>

              <AppPrimaryButton
                text={receipt === null ? "Upload receipt" : "Image Selected"}
                onPress={() => uploadReceipt()}
                style={{ marginTop: 16 }}
              />

              <AppPrimaryButton
                text={t("pay")}
                style={{ marginTop: 16 }}
                onPress={() => pay()}
                disabled={isLoading}
              />
            </View>
          ) : null}
        </>
      ) : (
        <LottieView
          autoPlay
          loop
          source={require("../../assets/animations/loading.json")}
        />
      )}
    </AppContainer>
  );
};

export default CommissionPaymentScreen;

const styles = StyleSheet.create({
  container: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  profileContainer: {
    width: "90%",
    marginTop: 16,
    marginLeft: 16,
    marginRight: 16,
    backgroundColor: "#FFF",
    elevation: 10,
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    height: 60,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 10,
  },
});
