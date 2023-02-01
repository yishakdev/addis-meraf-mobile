import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { CommonActions } from "@react-navigation/native";
import { useTranslation } from "react-i18next";

import { AppContainer, AppPrimaryButton, AppToolbar } from "../components";
import { useStateValue, actionTypes } from "../context";
import { API_BASE_URL } from "../config";
import { setItemToStorage } from "../utils";

const ProfileCard = ({ title, content }) => {
  const { t } = useTranslation();

  return (
    <View
      style={{
        width: "45%",
        // height: 150,
        backgroundColor: "#FFF",
        shadowColor: "#171717",
        shadowOffset: { width: -2, height: 4 },
        shadowOpacity: 0.2,
        elevation: 5,
        shadowRadius: 5,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
      }}
    >
      <Text
        style={{
          fontSize: 55,
          color: "#2FB75C",
          fontFamily: "Poppins-Medium",
        }}
      >
        {content}
      </Text>
      <Text
        style={{
          textTransform: "uppercase",
          color: "#2FB75C",
          fontSize: 20,
          fontFamily: "Poppins-Regular",
        }}
      >
        {title}
      </Text>
    </View>
  );
};

const ProfileScreen = ({ navigation }) => {
  const [state, dispatch] = useStateValue();

  const { t } = useTranslation();

  async function logout() {
    await setItemToStorage("hasAuth", false);
    await setItemToStorage("userId", "");
    await setItemToStorage("token", "");

    dispatch({
      type: actionTypes.SET_USER,
      id: null,
      first_name: null,
      last_name: null,
      phone: null,
      avatar: null,
      referral_code: null,
      balance: null,
      round: null,
      token: null,
      bank_name: null,
      account_holder_name: null,
      account_number: null,
    });

    const resetAction = CommonActions.reset({
      index: 1,
      routes: [{ name: "Splash" }],
    });
    navigation.dispatch(resetAction);
  }

  return (
    <AppContainer>
      <AppToolbar navigation={navigation} text={t("profile")} />

      <ScrollView>
        <View style={styles.container}>
          <View style={styles.profileContainer}>
            <Image
              source={{
                uri: API_BASE_URL + "/public/uploads/avatar/" + state.avatar,
              }}
              style={styles.image}
            />
            <View>
              <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">
                {state.first_name + " " + state.last_name}
              </Text>
              <Text style={styles.payment}>{state.phone}</Text>
            </View>
            <TouchableOpacity
              style={styles.status}
              onPress={() => navigation.navigate("EditProfile")}
            >
              <Text style={styles.status_text}>{t("edit")}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.cardContainer}>
            <ProfileCard title={t("balance")} content={state.balance} />
            <ProfileCard title={t("round")} content={state.round} />
          </View>
          <View style={styles.cardContainer}>
            <ProfileCard title={t("point")} content={state.point} />
          </View>

          {/* <View
            style={{
              width: "100%",
              backgroundColor: "#FFF",
              elevation: 10,
              marginTop: 16,
              borderRadius: 5,
            }}
          >
            <Text
              style={{
                fontFamily: "Poppins-Regular",
                color: "#000",
                marginTop: 8,
                marginLeft: 8,
                fontSize: 18,
              }}
            >
              Referrals
            </Text>

            <View
              style={{
                // margin: 8,
                marginTop: 8,
                marginBottom: 8,
                padding: 8,
                borderBottomWidth: 1,
                borderColor: "#CCC",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                // justifyContent: "space-between",
              }}
            >
              <Image
                source={{ uri: "https://endettesera.com/images/business.jpg" }}
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  borderWidth: 2,
                  borderColor: "#2FB75C",
                }}
              />

              <Text
                style={{
                  marginLeft: 8,
                  fontSize: 18,
                  color: "#000",
                  fontFamily: "Poppins-Regular",
                  width: 200,
                }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                Yishak Abraham
              </Text>

              <View style={{ display: "flex", flexDirection: "row" }}>
                <TouchableOpacity>
                  <Image
                    source={require("../../assets/images/icons/ic-phone.png")}
                    style={styles.profileIcons}
                  />
                </TouchableOpacity>
                <TouchableOpacity>
                  <Image
                    source={require("../../assets/images/icons/ic-message.png")}
                    style={styles.profileIcons}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View> */}

          <AppPrimaryButton
            style={{ marginTop: 16 }}
            text={t("withdraw_point")}
            onPress={() => navigation.navigate("WithdrawPoint")}
          />
          <AppPrimaryButton
            style={{ marginTop: 16 }}
            text={t("logout")}
            onPress={() => logout()}
          />
        </View>
      </ScrollView>
    </AppContainer>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingLeft: 16,
    paddingRight: 16,
  },
  profileContainer: {
    width: "100%",
    marginTop: 16,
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
    borderRadius: 5,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#2FB75C",
    marginLeft: 4,
  },
  name: {
    color: "#000",
    fontSize: 20,
    fontFamily: "Poppins-Regular",
    width: 120,
  },
  payment: {
    color: "#2FB75C",
    fontSize: 18,
    fontFamily: "Poppins-Regular",
  },
  status: {
    borderColor: "#2FB75C",
    borderWidth: 2,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 15,
    paddingRight: 15,
    marginRight: 4,
    borderRadius: 999,
  },
  status_text: {
    color: "#2FB75C",
    fontSize: 18,
    fontFamily: "Poppins-Regular",
  },
  cardContainer: {
    marginTop: 16,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  profileIcons: {
    width: 40,
    height: 40,
    marginRight: 8,
  },
});
