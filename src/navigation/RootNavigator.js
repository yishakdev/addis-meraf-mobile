import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TabNavigator from "./TabNavigator";

import {
  SplashScreen,
  LanguageScreen,
  StartScreen,
  RegisterScreen,
  LoginScreen,
  InfoScreen,
  MenuScreen,
  EditProfileScreen,
  ForgotPasswordScreen,
  PaymentScreen,
  ApplyForAgentScreen,
  NotificationDetailsScreen,
  WaitingForApprovalScreen,
  CommissionPaymentScreen,
  WithdrawPointScreen,
} from "../screens";

const RootStack = createNativeStackNavigator();

const RootNavigator = () => {
  return (
    <RootStack.Navigator
      initialRouteName="Splash"
      screenOptions={{ headerShown: false }}
    >
      <RootStack.Screen name="Splash" component={SplashScreen} />
      <RootStack.Screen name="Language" component={LanguageScreen} />
      <RootStack.Screen name="Start" component={StartScreen} />
      <RootStack.Screen name="Register" component={RegisterScreen} />
      <RootStack.Screen name="Login" component={LoginScreen} />
      <RootStack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
      />
      <RootStack.Screen
        name="WaitingForApproval"
        component={WaitingForApprovalScreen}
      />
      <RootStack.Screen name="Menu" component={MenuScreen} />
      <RootStack.Screen name="Info" component={InfoScreen} />
      <RootStack.Screen name="EditProfile" component={EditProfileScreen} />
      <RootStack.Screen name="Payment" component={PaymentScreen} />
      <RootStack.Screen name="ApplyForAgent" component={ApplyForAgentScreen} />
      <RootStack.Screen
        name="CommissionPayment"
        component={CommissionPaymentScreen}
      />
      <RootStack.Screen
        name="NotificationDetails"
        component={NotificationDetailsScreen}
      />
      <RootStack.Screen name="WithdrawPoint" component={WithdrawPointScreen} />
      <RootStack.Group>
        <RootStack.Screen name="Main" component={TabNavigator} />
      </RootStack.Group>
    </RootStack.Navigator>
  );
};

export default RootNavigator;
