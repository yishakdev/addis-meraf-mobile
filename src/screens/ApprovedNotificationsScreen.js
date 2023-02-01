import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Linking,
  RefreshControl,
} from "react-native";
import React, { useEffect, useState } from "react";
import LottieView from "lottie-react-native";
import { useTranslation } from "react-i18next";

import { AppContainer, AppPrimaryButton } from "../components";
import { useStateValue } from "../context";
import { axios } from "../utils";
import { API_BASE_URL } from "../config";

const ApprovedNotificationsScreen = ({ navigation, match }) => {
  const [state] = useStateValue();
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    getNotifications();
  }, []);

  async function sendMessage(phone) {
    const url = "sms:" + phone;
    return await Linking.openURL(url);
  }

  async function call(phone) {
    const url = "tel:" + phone;
    return await Linking.openURL(url);
  }

  const renderItem = ({ item }) => (
    <View>
      <View style={styles.profileContainer}>
        <Image
          source={{
            uri: API_BASE_URL + "/public/uploads/avatar/" + item.User.avatar,
          }}
          style={styles.image}
        />
        <View>
          <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">
            {item.User.first_name + " " + item.User.last_name}
          </Text>
          <Text style={styles.payment} numberOfLines={1} ellipsizeMode="tail">
            {item.User.phone}
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row" }}>
          <TouchableOpacity onPress={() => call(item.User.phone)}>
            <Image
              source={require("../../assets/images/icons/ic-phone.png")}
              style={styles.profileIcons}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => sendMessage(item.User.phone)}>
            <Image
              source={require("../../assets/images/icons/ic-message.png")}
              style={styles.profileIcons}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* <AppPrimaryButton
        style={{ width: "90%", marginLeft: 16, marginRight: 16, marginTop: 16 }}
        text="Show More"
        onPress={() =>
          navigation.navigate("NotificationDetails", { notification: item })
        }
      /> */}
    </View>
  );

  async function getNotifications() {
    try {
      setIsLoading(true);

      const request = await axios.post(
        "/api/notifications/active/" + state.id,
        {
          id: state.id,
          token: state.token,
        }
      );
      setIsLoading(false);

      if (request.status == 200) {
        setNotifications(request.data);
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
      {isLoading === true ? (
        <LottieView
          autoPlay
          loop
          source={require("../../assets/animations/loading.json")}
          style={styles.animation}
        />
      ) : (
        <>
          <FlatList
            data={notifications}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            refreshControl={
              <RefreshControl
                refreshing={isLoading}
                onRefresh={() => {
                  getNotifications();
                }}
              />
            }
            ListEmptyComponent={() => (
              <View style={{ marginTop: 24 }}>
                <Image
                  source={require("../../assets/images/icons/empty.png")}
                  style={{
                    width: "100%",
                    height: 300,
                    resizeMode: "center",
                  }}
                />
                <Text
                  style={{
                    textAlign: "center",
                    fontSize: 18,
                    fontFamily: "Poppins-Regular",
                  }}
                >
                  {t("empty")}
                </Text>
              </View>
            )}
          />
        </>
      )}
    </AppContainer>
  );
};

export default ApprovedNotificationsScreen;

const styles = StyleSheet.create({
  profileContainer: {
    width: "90%",
    marginTop: 24,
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
});
