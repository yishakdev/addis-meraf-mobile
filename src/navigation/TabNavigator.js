import { Image } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Tab = createBottomTabNavigator();

import {
  HomeScreen,
  NotificationScreen,
  AddMemberScreen,
  ProfileScreen,
  SettingsScreen,
} from "../screens";

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false, tabBarShowLabel: false }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={
                  !focused
                    ? require("../../assets/images/icons/tab-bar/ic-home.png")
                    : require("../../assets/images/icons/tab-bar/ic-home-selected.png")
                }
                style={{ width: 30, height: 30 }}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="Notification"
        component={NotificationScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={
                  !focused
                    ? require("../../assets/images/icons/tab-bar/ic-notification.png")
                    : require("../../assets/images/icons/tab-bar/ic-notification-selected.png")
                }
                style={{ width: 30, height: 30 }}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="AddMember"
        component={AddMemberScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={
                  !focused
                    ? require("../../assets/images/icons/tab-bar/icon.png")
                    : require("../../assets/images/icons/tab-bar/icon.png")
                }
                style={{ width: 35, height: 35 }}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={
                  !focused
                    ? require("../../assets/images/icons/tab-bar/ic-profile.png")
                    : require("../../assets/images/icons/tab-bar/ic-profile-selected.png")
                }
                style={{ width: 30, height: 30 }}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={
                  !focused
                    ? require("../../assets/images/icons/tab-bar/ic-settings.png")
                    : require("../../assets/images/icons/tab-bar/ic-settings-selected.png")
                }
                style={{ width: 30, height: 30 }}
              />
            );
          },
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
