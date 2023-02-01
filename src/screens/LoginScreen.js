import {
  Image,
  StyleSheet,
  Alert,
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import React, { useRef, useState } from "react";
import PhoneInput from "react-native-phone-number-input";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useTranslation } from "react-i18next";
import LottieView from "lottie-react-native";
import { CommonActions } from "@react-navigation/native";

import { AppContainer, AppTextInput, AppPrimaryButton } from "../components";
import { axios, setItemToStorage } from "../utils";

const LoginScreen = ({ navigation }) => {
  const phoneInput = useRef();

  const [phone, setPhone] = useState();
  const [value, setValue] = useState();
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { t } = useTranslation();

  async function handleLogin() {
    const checkValid = phoneInput.current?.isValidNumber(value);

    if (!checkValid) {
      return Alert.alert("Error", "Please Enter a Valid Phone Number!");
    } else if (password === "") {
      return Alert.alert("Error", "Password is Required!");
    }

    try {
      setIsLoading(true);
      const request = await axios.post("/api/user/login", {
        phone: phone,
        password: password,
      });

      setIsLoading(false);

      if (request.status == 200) {
        await setItemToStorage("hasAuth", true);
        await setItemToStorage("userId", request.data.data.userId);
        await setItemToStorage("token", request.data.data.token);

        const resetAction = CommonActions.reset({
          index: 1,
          routes: [{ name: "Splash" }],
        });
        navigation.dispatch(resetAction);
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
      <KeyboardAwareScrollView>
        <View style={styles.container}>
          <Image
            source={require("../../assets/images/icons/avatar.png")}
            style={styles.image}
          />

          <Text style={[styles.text, { marginTop: 8 }]}>
            {t("userPhoneNumberAndPassword")}
          </Text>

          <PhoneInput
            ref={phoneInput}
            defaultValue={value}
            defaultCode="ET"
            layout="first"
            onChangeText={(text) => {
              setValue(text);
            }}
            onChangeFormattedText={(text) => {
              setPhone(text);
            }}
            withShadow
            // autoFocus
            containerStyle={{
              width: "100%",
              marginTop: 32,
              borderRadius: 999,
              height: 48,
            }}
            textContainerStyle={{
              borderRadius: 999,
              backgroundColor: "#FFF",
            }}
            textInputStyle={{
              height: 48,
              fontFamily: "Poppins-Regular",
            }}
            placeholder={t("phoneNumber")}
          />

          <AppTextInput
            placeholder="********"
            label={t("password")}
            labelStyle={{ marginTop: 16 }}
            setValue={(text) => {
              setPassword(text);
            }}
            // secureTextEntry={true}
          />

          <AppPrimaryButton
            text={t("login")}
            style={{ marginTop: 16, marginBottom: 16 }}
            onPress={() => {
              handleLogin();
            }}
            disabled={isLoading}
          />

          <TouchableOpacity
            onPress={() => navigation.navigate("ForgotPassword")}
          >
            <Text style={styles.forgotPassword}>{t("forgotPassword")}</Text>
          </TouchableOpacity>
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
      </KeyboardAwareScrollView>
    </AppContainer>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    paddingLeft: 16,
    paddingRight: 16,
  },
  image: {
    width: 120,
    height: 120,
    marginTop: 24,
  },
  text: {
    fontSize: 24,
    fontFamily: "Poppins-Bold",
    color: "#2FB75C",
    textAlign: "center",
  },
  forgotPassword: {
    fontSize: 16,
    fontFamily: "Poppins-Medium",
    color: "#2FB75C",
  },
});
