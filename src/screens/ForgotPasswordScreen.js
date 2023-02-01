import { Alert, Image, StyleSheet, Text, View } from "react-native";
import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import PhoneInput from "react-native-phone-number-input";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { firebaseConfig } from "../config";
import firebase from "firebase/compat/app/";
import LottieView from "lottie-react-native";

import { AppContainer, AppPrimaryButton, AppTextInput } from "../components";
import { axios } from "../utils";

const ForgotPasswordScreen = ({ navigation }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [stage, setStage] = useState(1);
  const [phone, setPhone] = useState();
  const [value, setValue] = useState();
  const [code, setCode] = useState("");
  const [verificationId, setVerificationId] = useState(null);
  const [password, setPassword] = useState("");

  const phoneInput = useRef();
  const recaptchaVerifier = useRef(null);

  const { t } = useTranslation();

  async function nextStage(stage) {
    switch (stage) {
      case 2:
        const checkValid = phoneInput.current?.isValidNumber(value);

        if (!checkValid) {
          return Alert.alert("Please Enter a Valid Phone Number!");
        }

        sendVerification();

        break;
      case 3:
        if (code === "") {
          return Alert.alert("Invalid Code!");
        }

        const credential = firebase.auth.PhoneAuthProvider.credential(
          verificationId,
          code
        );

        firebase
          .auth()
          .signInWithCredential(credential)
          .then(() => {
            setStage(3);
          })
          .catch((err) => {
            Alert.alert("Invalid Code!");
          });
        break;
      case 4:
        try {
          setIsLoading(true);

          const request = await axios.post("/api/user/resetPassword", {
            phone: phone,
            password: password,
          });

          setIsLoading(false);
          if (request.status == 200) {
            return navigation.navigate("Login");
          }
        } catch (err) {
          setIsLoading(false);

          if (err.code === "ECONNABORTED") {
            return Alert.alert(err.message);
          }

          return Alert.alert(err.response.data.message);
        }
        break;
    }
  }

  const sendVerification = async () => {
    const phoneProvider = new firebase.auth.PhoneAuthProvider();

    try {
      const verificationId = await phoneProvider.verifyPhoneNumber(
        phone,
        recaptchaVerifier.current
      );

      setVerificationId(verificationId);
      setStage(2);
    } catch (err) {
      return Alert.alert("You should verify the captcha in order to continue!");
    }
  };

  return (
    <AppContainer>
      <View style={[stage != 1 ? { display: "none" } : null, styles.container]}>
        <Image
          source={require("../../assets/images/icons/avatar.png")}
          style={styles.image}
        />

        <Text style={[styles.text, { marginTop: 8 }]}>
          {t("forgotPassword")}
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

        <AppPrimaryButton
          text={t("next")}
          style={{ marginTop: 16, marginBottom: 16 }}
          onPress={() => {
            nextStage(2);
          }}
        />
      </View>
      <View style={[stage != 2 ? { display: "none" } : null, styles.container]}>
        <Image
          source={require("../../assets/images/icons/avatar.png")}
          style={styles.image}
        />
        <Text style={[styles.text, { marginTop: 8 }]}>
          {t("forgotPassword")}
        </Text>

        <AppTextInput
          placeholder="123456"
          label={t("code")}
          labelStyle={{ marginTop: 16 }}
          setValue={(text) => {
            setCode(text);
          }}
        />

        <AppPrimaryButton
          text={t("next")}
          style={{ marginTop: 16, marginBottom: 16 }}
          onPress={() => {
            nextStage(3);
          }}
        />
      </View>

      <View style={[stage != 3 ? { display: "none" } : null, styles.container]}>
        <Image
          source={require("../../assets/images/icons/avatar.png")}
          style={styles.image}
        />
        <Text style={[styles.text, { marginTop: 8 }]}>
          {t("forgotPassword")}
        </Text>

        <AppTextInput
          placeholder="******"
          label={t("newPassword")}
          labelStyle={{ marginTop: 16 }}
          setValue={(text) => {
            setPassword(text);
          }}
        />

        <AppPrimaryButton
          text={t("reset")}
          style={{ marginTop: 16, marginBottom: 16 }}
          onPress={() => {
            nextStage(4);
          }}
          disabled={isLoading}
        />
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

      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={firebaseConfig}
      />
    </AppContainer>
  );
};

export default ForgotPasswordScreen;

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
});
