import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { useTranslation } from "react-i18next";

import { AppContainer, AppToolbar } from "../components";
import {
  PendingNotificationsScreen,
  ApprovedNotificationsScreen,
} from "../screens";

const Tab = createMaterialTopTabNavigator();

const NotificationScreen = ({ navigation }) => {
  const { t } = useTranslation();
  return (
    <AppContainer>
      <AppToolbar navigation={navigation} text={t("notifications")} />
      <Tab.Navigator
        screenOptions={{
          tabBarLabelStyle: { fontSize: 18, fontFamily: "PTSansNarrow-Bold" },
          tabBarIndicatorStyle: { backgroundColor: "#2FB75C" },
        }}
      >
        <Tab.Screen
          name={t("pending")}
          component={PendingNotificationsScreen}
        />
        <Tab.Screen
          name={t("approved")}
          component={ApprovedNotificationsScreen}
        />
      </Tab.Navigator>
    </AppContainer>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({});
