import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Linking,
  Platform,
} from "react-native";
import React, { useEffect, useState } from "react";
import LottieView from "lottie-react-native";
import * as ImagePicker from "expo-image-picker";
import { useTranslation } from "react-i18next";

import { AppContainer, AppToolbar, AppPrimaryButton } from "../components";
import { useStateValue } from "../context";
import { axios } from "../utils";
import { API_BASE_URL } from "../config";

const PaymentScreen = ({ route, navigation }) => {
  const { price, round, returnVal, commissionAmount } = route.params;

  const [isLoading, setIsLoading] = useState(false);
  const [paidUserDetails, setPaidUserDetails] = useState();
  const [receipt, setReceipt] = useState(null);

  const [type, setType] = useState("normal");

  const [state] = useStateValue();

  const { t } = useTranslation();

  useEffect(() => {
    getPaidUserDetails();
  }, []);

  async function getPaidUserDetails() {
    try {
      setIsLoading(true);

      const request = await axios.post("/api/paidUserDetails", {
        id: state.id,
        token: state.token,
      });

      setIsLoading(false);

      if (request.status == 200) {
        if (request.data == null) {
          setType("breaker");
          setPaidUserDetails({
            first_name: "Asfaw Abebe and",
            last_name: "Minilik Dibabe",
            phone: "+251973138074",
            avatar: "avatar.jpg",
            bank_name: "Commercial bank of Ethiopia",
            account_holder_name: "Asfaw Abebe and Minilik Dibabe",
            account_number: "1000539404761",
          });
        } else {
          setType("normal");
          setPaidUserDetails(request.data);
        }
      }
    } catch (err) {
      setIsLoading(false);
      if (err.code === "ECONNABORTED") {
        return Alert.alert("Error", err.message);
      }

      return Alert.alert("Error", err.response.data.message);
    }
  }

  async function sendMessage(phone) {
    const url = "sms:" + phone;
    return await Linking.openURL(url);
  }

  async function call(phone) {
    const url = "tel:" + phone;
    return await Linking.openURL(url);
  }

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

  async function pay() {
    if (receipt == null) {
      return Alert.alert("Error", "Upload a screenshot first");
    }

    try {
      setIsLoading(true);

      var formData = new FormData();

      formData.append("id", state.id);
      formData.append("token", state.token);
      formData.append("round", round);
      formData.append("amount", price);
      formData.append("type", type);
      formData.append("receipt", {
        uri:
          Platform.OS === "android"
            ? receipt.uri
            : receipt.uri.replace("file://", ""),
        name: `image-${Math.ceil(Math.random() * 1000)}.jpg`,
        type: "image/jpeg",
      });

      const request = await axios.post("/api/pay", formData, {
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
      <AppToolbar navigation={navigation} text={t("payment")} />

      {isLoading === true ? (
        <View
          style={{
            flex: 1,
            alignContent: "center",
            justifyContent: "center",
          }}
        >
          <LottieView
            autoPlay
            loop
            source={require("../../assets/animations/loading.json")}
            style={{ width: "100%" }}
          />
        </View>
      ) : (
        <ScrollView>
          {paidUserDetails !== undefined ? (
            <View>
              <View style={styles.profileContainer}>
                <Image
                  source={{
                    uri:
                      API_BASE_URL +
                      "/public/uploads/avatar/" +
                      paidUserDetails.avatar,
                  }}
                  style={styles.image}
                />
                <View>
                  <Text
                    style={styles.name}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {paidUserDetails.first_name +
                      " " +
                      paidUserDetails.last_name}
                  </Text>
                  <Text
                    style={styles.payment}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {paidUserDetails.phone}
                  </Text>
                </View>
                <View style={{ display: "flex", flexDirection: "row" }}>
                  <TouchableOpacity onPress={() => call(paidUserDetails.phone)}>
                    <Image
                      source={require("../../assets/images/icons/ic-phone.png")}
                      style={styles.profileIcons}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => sendMessage(paidUserDetails.phone)}
                  >
                    <Image
                      source={require("../../assets/images/icons/ic-message.png")}
                      style={styles.profileIcons}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.detailsContainer}>
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "space-between",
                  }}
                >
                  <View style={{ width: "50%" }}>
                    <Text style={styles.detailsLeft}>{t("payment")}:</Text>
                    <Text style={styles.detailsLeft}>
                      {t("accountHolderName")}:
                    </Text>
                    <Text style={styles.detailsLeft}>
                      {t("accountNumber")}:
                    </Text>
                    <Text style={styles.detailsLeft}>
                      {t("amountToBePaid")}:
                    </Text>
                  </View>
                  <View style={{ width: "50%" }}>
                    <Text style={styles.detailsRight}>
                      {paidUserDetails.bank_name}
                    </Text>
                    <Text style={styles.detailsRight}>
                      {paidUserDetails.account_holder_name}
                    </Text>
                    <Text style={styles.detailsRight}>
                      {paidUserDetails.account_number}
                    </Text>
                    <Text style={styles.detailsRight}>{price} BR</Text>
                  </View>
                </View>
              </View>

              <AppPrimaryButton
                style={{
                  marginTop: 16,
                  width: "90%",
                  marginLeft: 16,
                  marginRight: 16,
                }}
                text={
                  receipt === null ? t("uploadReceipt") : t("imageSelected")
                }
                onPress={() => uploadReceipt()}
              />

              <View style={[styles.detailsContainer, { marginBottom: 16 }]}>
                <Text
                  style={{
                    textAlign: "center",
                    marginTop: 8,
                    fontSize: 18,
                    fontFamily: "Poppins-Bold",
                    color: "#2FB75C",
                  }}
                >
                  {t("paymentDetails")}
                </Text>

                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "space-between",
                  }}
                >
                  <View style={{ width: "50%" }}>
                    {/* <Text style={styles.detailsLeft}>400 BR:</Text> */}
                    <Text style={styles.detailsLeft}>2000 BR:</Text>
                    <Text style={styles.detailsLeft}>
                      {commissionAmount} BR:
                    </Text>
                  </View>
                  <View style={{ width: "50%" }}>
                    {/* <Text style={styles.detailsRight}>Digital Ekub</Text> */}
                    <Text style={styles.detailsRight}>{t("ekubLevel")}</Text>
                    <Text style={styles.detailsRight}>{t("commission")}</Text>
                  </View>
                </View>

                <Text
                  style={{
                    textAlign: "center",
                    marginTop: 8,
                    fontSize: 18,
                    fontFamily: "Poppins-Bold",
                    color: "#2FB75C",
                  }}
                >
                  {t("expectedIncome")}
                </Text>

                <Text
                  style={{
                    textAlign: "center",
                    fontSize: 26,
                    fontFamily: "Poppins-Bold",
                    color: "#2FB75C",
                  }}
                >
                  {returnVal}
                </Text>
              </View>

              <AppPrimaryButton
                text={t("pay")}
                style={{ width: "90%", marginLeft: 16, marginRight: 16 }}
                onPress={() => pay()}
                disabled={isLoading}
              />
            </View>
          ) : null}
        </ScrollView>
      )}
    </AppContainer>
  );
};

export default PaymentScreen;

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
  image: {
    width: 40,
    height: 40,
    borderRadius: 25,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#2FB75C",
    marginLeft: 8,
  },
  name: {
    width: 120,
    color: "#000",
    fontSize: 16,
    fontFamily: "Poppins-Regular",
  },
  payment: {
    width: 120,
    color: "#2FB75C",
    fontSize: 16,
    fontFamily: "Poppins-Regular",
  },
  profileIcons: {
    width: 40,
    height: 40,
    marginRight: 8,
  },
  detailsContainer: {
    width: "90%",
    elevation: 10,
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    backgroundColor: "#FFF",
    marginTop: 16,
    marginLeft: 16,
    marginRight: 16,
    padding: 8,
    borderRadius: 10,
  },
  detailsLeft: {
    fontSize: 16,
    fontFamily: "Poppins-Bold",
  },
  detailsRight: {
    fontSize: 16,
    fontFamily: "Poppins-Regular",
  },
});
