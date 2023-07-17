import React, { useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Image,
  Alert,
  Text,
  Platform,
  TouchableOpacity,
  Linking,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import PhoneInput from "react-native-phone-number-input";
import { useTranslation } from "react-i18next";
import LottieView from "lottie-react-native";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { firebaseConfig } from "../config";
import firebase from "firebase/compat/app/";
import * as ImagePicker from "expo-image-picker";
import { CommonActions } from "@react-navigation/native";

import {
  AppContainer,
  AppTextInput,
  AppPrimaryButton,
  AppSelectDropdown,
} from "../components";
import { axios } from "../utils";
import { API_BASE_URL } from "../config";

const RegisterScreen = ({ navigation }) => {
  const [stage, setStage] = useState(1);
  const [banks] = useState([
    "Abay Bank",
    "Bank of Abyssinia",
    "Addis International Bank",
    "Amhara Bank",
    "Anbesa Bank",
    "Awash Bank",
    "Brehan Bank",
    "Bunna Bank",
    "Commercial bank of Ethiopia",
    "Cooperative bank of Oromia",
    "Dashen Bank",
    "Debub Global Bank",
    "Enat Bank",
    "Hibret Bank",
    "Nib Bank",
    "Oromia Bank",
    "Wegagen Bank",
    "Zemen Bank",
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [verificationId, setVerificationId] = useState(null);

  const phoneInput = useRef();
  const recaptchaVerifier = useRef(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountHolderName, setAccountHolderName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [phone, setPhone] = useState();
  const [value, setValue] = useState();
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [referralCode, setReferralCode] = useState("");
  const [paymentInfo, setPaymentInfo] = useState();
  const [receipt, setReceipt] = useState(null);
  const [roundReceipt, setRoundReceipt] = useState(null);
  const [paidUserDetails, setPaidUserDetails] = useState(null);

  const { t } = useTranslation();

  async function nextStage(stage) {
    switch (stage) {
      case 1:
        if (firstName === "") {
          return Alert.alert("Error", "First Name is Required!");
        } else if (lastName === "") {
          return Alert.alert("Error", "Last Name is Required!");
        } else if (avatar === null) {
          return Alert.alert("Error", "Profile Picture is Required!");
        } else if (referralCode === "") {
          return Alert.alert("Error", "Referral Code is Required!");
        }
        try {
          setIsLoading(true);

          const request = await axios.post("/api/user/checkReferralCode", {
            referral_code: referralCode,
          });

          if (request.status == 200) {
            setIsLoading(false);
            return setStage(2);
          }
        } catch (err) {
          setIsLoading(false);

          if (err.code === "ECONNABORTED") {
            return Alert.alert("Error", err.message);
          }

          return Alert.alert("Error", err.response.data.message);
        }
        break;
      case 2:
        if (bankName === "") {
          return Alert.alert("Error", "Please Choose a Bank!");
        } else if (accountHolderName === "") {
          return Alert.alert("Error", "Account Holder Name is Required!");
        } else if (accountNumber === "") {
          return Alert.alert("Error", "Account Number is Required!");
        } else {
          return setStage(3);
        }
      case 3:
        const checkValid = phoneInput.current?.isValidNumber(value);

        if (phone.length != 13) {
          return Alert.alert("Error", "Please Enter a Valid Phone Number!");
        } else if (!checkValid) {
          return Alert.alert("Error", "Please Enter a Valid Phone Number!");
        } else if (password === "") {
          return Alert.alert("Error", "Password is Required!");
        } else if (password.length < 8) {
          return Alert.alert(
            "Error",
            "Password Must Be At least 8 Characters Long!"
          );
        }

        try {
          setIsLoading(true);

          const request = await axios.post("/api/user/checkPhone", {
            phone: phone,
          });

          setIsLoading(false);
          if (request.status == 200) {
            sendVerification();
          }
        } catch (err) {
          setIsLoading(false);

          if (err.code === "ECONNABORTED") {
            return Alert.alert("Error", err.message);
          }

          return Alert.alert("Error", err.response.data.message);
        }

        break;
      case 4:
        if (code === "") {
          return Alert.alert("Error", "Invalid Code!");
        }

        const credential = firebase.auth.PhoneAuthProvider.credential(
          verificationId,
          code
        );

        firebase
          .auth()
          .signInWithCredential(credential)
          .then(async () => {
            try {
              setIsLoading(true);

              const request = await axios.post("/api/banks");

              setIsLoading(false);

              if (request.status == 200) {
                setPaymentInfo(request.data);
                setStage(5);
              }
            } catch (err) {
              setIsLoading(false);
              if (err.code === "ECONNABORTED") {
                return Alert.alert("Error", err.message);
              }

              return Alert.alert("Error", err.response.data.message);
            }
          })
          .catch((err) => {
            Alert.alert("Error", "Invalid Code!");
          });

        break;
      case 5:
        if (receipt === "") {
          return Alert.alert("Error", "Upload Receipt First!");
        }

        // getPaidUserDetails();
        register();
        break;
    }
  }

  const register = async () => {
    try {
      // if (roundReceipt == null) {
      //   return Alert.alert("Upload Receipt First!");
      // }

      setIsLoading(true);

      var formData = new FormData();
      formData.append("first_name", firstName);
      formData.append("last_name", lastName);
      formData.append("phone", phone);
      formData.append("referred_by", referralCode);
      formData.append("bank_name", bankName);
      formData.append("account_holder_name", accountHolderName);
      formData.append("account_number", accountNumber);
      formData.append("password", password);
      formData.append("role", "user");
      // formData.append("receiver_id", paidUserDetails.id);
      formData.append("avatar", {
        uri:
          Platform.OS === "android"
            ? avatar.uri
            : avatar.uri.replace("file://", ""),
        name: `image-${Math.ceil(Math.random() * 1000)}.jpg`,
        type: "image/jpeg",
      });
      formData.append("receipt", {
        uri:
          Platform.OS === "android"
            ? receipt.uri
            : receipt.uri.replace("file://", ""),
        name: `image-${Math.ceil(Math.random() * 1000)}.jpg`,
        type: "image/jpeg",
      });
      // formData.append("roundReceipt", {
      //   uri:
      //     Platform.OS === "android"
      //       ? receipt.uri
      //       : receipt.uri.replace("file://", ""),
      //   name: `image-${Math.ceil(Math.random() * 1000)}.jpg`,
      //   type: "image/jpeg",
      // });

      const request = await axios.post("/api/user/register", formData, {
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      });

      setIsLoading(false);

      if (request.status == 201) {
        // Alert.alert("Error", "", request.data.message);
        const resetAction = CommonActions.reset({
          index: 1,
          routes: [{ name: "WaitingForApproval" }],
        });
        return navigation.dispatch(resetAction);
      }
    } catch (err) {
      setIsLoading(false);

      console.log(err);

      if (err.code === "ECONNABORTED") {
        return Alert.alert("Error", err.message);
      }

      return Alert.alert("Error", err.response.data.message);
    }
  };

  const sendVerification = async () => {
    const phoneProvider = new firebase.auth.PhoneAuthProvider();

    try {
      const verificationId = await phoneProvider.verifyPhoneNumber(
        phone,
        recaptchaVerifier.current
      );

      setVerificationId(verificationId);
      setStage(4);
    } catch (err) {
      return Alert.alert(
        "Error",
        "You should verify the captcha in order to continue!"
      );
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setAvatar(result);
    }
  };

  const pickReceipt = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setReceipt(result);
    }
  };

  const uploadRoundReceipt = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setRoundReceipt(result);
    }
  };

  async function sendMessage(phone) {
    const url = "sms:" + phone;
    return await Linking.openURL(url);
  }

  async function call(phone) {
    const url = "tel:" + phone;
    return await Linking.openURL(url);
  }

  async function getPaidUserDetails() {
    try {
      setIsLoading(true);

      const request = await axios.post("/api/paidUserDetails", {
        id: null,
      });

      setIsLoading(false);

      if (request.status == 200) {
        if (request.data != null) {
          setPaidUserDetails(request.data);
        }
        setStage(6);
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
        <View
          style={[stage != 1 ? { display: "none" } : null, styles.container]}
        >
          <Image
            source={require("../../assets/images/icons/avatar.png")}
            style={styles.image}
          />

          <Text style={styles.text}>{t("userInformation")}</Text>

          <AppTextInput
            placeholder="John"
            label={t("firstName")}
            labelStyle={{ marginTop: 16 }}
            setValue={(text) => {
              setFirstName(text);
            }}
          />

          <AppTextInput
            placeholder="Doe"
            label={t("lastName")}
            labelStyle={{ marginTop: 16 }}
            setValue={(text) => {
              setLastName(text);
            }}
          />

          <AppTextInput
            placeholder="john123"
            label={t("referralCode")}
            labelStyle={{ marginTop: 16 }}
            setValue={(text) => {
              setReferralCode(text);
            }}
          />

          <AppPrimaryButton
            disabled={isLoading}
            text={
              avatar === null ? t("uploadProfilePicture") : t("imageSelected")
            }
            style={{ marginTop: 16 }}
            onPress={() => {
              pickImage();
            }}
          />

          <AppPrimaryButton
            disabled={isLoading}
            text={t("next")}
            style={{ marginTop: 16, marginBottom: 16 }}
            onPress={() => {
              nextStage(1);
            }}
          />

          <TouchableOpacity
            onPress={async () => {
              const supported = await Linking.canOpenURL(
                API_BASE_URL + "/terms-and-conditions"
              );

              if (supported) {
                await Linking.openURL(API_BASE_URL + "/terms-and-conditions");
              }
            }}
          >
            <Text
              style={{
                textAlign: "center",
                marginBottom: 16,
                fontSize: 14,
                fontFamily: "Poppins-Regular",
                textDecorationLine: "underline",
                color: "#2FB75C",
              }}
            >
              {t("termsAndConditions")}
            </Text>
          </TouchableOpacity>
        </View>
        <View
          style={[stage != 2 ? { display: "none" } : null, styles.container]}
        >
          <Image
            source={require("../../assets/images/icons/bank.png")}
            style={styles.image}
          />

          <Text style={[styles.text, { marginTop: 8 }]}>
            {t("bankInformation")}
          </Text>

          <AppSelectDropdown
            data={banks}
            label={t("bankName")}
            labelStyle={{ marginTop: 16 }}
            setSelectedItem={(selectedItem) => setBankName(selectedItem)}
            defaultButtonText={t("selectAnOption")}
          />

          <AppTextInput
            placeholder="John Doe"
            label={t("accountHolderName")}
            labelStyle={{ marginTop: 16 }}
            setValue={(text) => {
              setAccountHolderName(text);
            }}
          />

          <AppTextInput
            placeholder="1000XXXXXXXXX"
            label={t("accountNumber")}
            labelStyle={{ marginTop: 16 }}
            setValue={(text) => {
              setAccountNumber(text);
            }}
            keyboardType="number-pad"
          />

          <AppPrimaryButton
            disabled={isLoading}
            text={t("next")}
            style={{ marginTop: 16, marginBottom: 16 }}
            onPress={() => {
              nextStage(2);
            }}
          />
        </View>
        <View
          style={[stage != 3 ? { display: "none" } : null, styles.container]}
        >
          <Image
            source={require("../../assets/images/icons/mobile.png")}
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
            disabled={isLoading}
            text={t("next")}
            style={{ marginTop: 16, marginBottom: 16 }}
            onPress={() => {
              nextStage(3);
            }}
          />
        </View>
        <View
          style={[stage != 4 ? { display: "none" } : null, styles.container]}
        >
          <Image
            source={require("../../assets/images/icons/verification.jpg")}
            style={styles.image}
          />

          <Text style={[styles.text, { marginTop: 8 }]}>
            {t("verificationTime")}
          </Text>

          <AppTextInput
            placeholder="123456"
            label="Verification Code"
            labelStyle={{ marginTop: 16 }}
            setValue={(text) => {
              setCode(text);
            }}
            keyboardType="number-pad"
          />

          <AppPrimaryButton
            disabled={isLoading}
            text={t("verify")}
            style={{ marginTop: 16, marginBottom: 16 }}
            onPress={() => {
              nextStage(4);
            }}
          />
        </View>
        {paymentInfo ? (
          <View
            style={[stage != 5 ? { display: "none" } : null, styles.container]}
          >
            <Image
              source={require("../../assets/images/icons/payment.png")}
              style={styles.image}
            />

            <Text style={[styles.text, { marginTop: 8 }]}>
              {t("payForDigitalGood")}
            </Text>
            <Text
              style={{
                marginTop: 16,
                fontSize: 16,
                fontFamily: "Poppins-Regular",
                textAlign: "center",
              }}
            >
              {t("payForDigitalGoodText")}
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
                  {t("accountHolderName")}:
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
                  1000 Br
                </Text>
              </View>
            </View>

            <AppPrimaryButton
              disabled={isLoading}
              text={receipt === null ? t("uploadReceipt") : t("imageSelected")}
              style={{ marginTop: 16 }}
              onPress={() => pickReceipt()}
            />
            <AppPrimaryButton
              disabled={isLoading}
              text={t("register")}
              style={{ marginTop: 16 }}
              onPress={() => nextStage(5)}
            />
          </View>
        ) : null}
        {/* <View
          style={[stage != 6 ? { display: "none" } : null, styles.container]}
        >
          <Image
            source={require("../../assets/images/icons/payment.png")}
            style={styles.image}
          />

          <Text style={[styles.text, { marginTop: 8 }]}>
            {t("startFirstRound")}
          </Text>

          <Text style={{ fontSize: 16, fontFamily: "Poppins-Regular" }}>
            {t("startFirstRound2")}
          </Text>

          {paidUserDetails !== null ? (
            <View style={{ width: "100%" }}>
              <View style={styles.profileContainer}>
                <Image
                  source={{
                    uri:
                      API_BASE_URL +
                      "/public/uploads/avatar/" +
                      paidUserDetails.avatar,
                  }}
                  style={styles.image2}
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
                    <Text style={styles.detailsRight}>2,000 BR</Text>
                  </View>
                </View>
              </View>
            </View>
          ) : (
            <View
              style={{
                padding: 10,
                borderWidth: 1,
                borderColor: "#CCC",
                borderRadius: 10,
                marginTop: 16,
              }}
            >
              <Text style={{ fontSize: 16, fontFamily: "Poppins-Regular" }}>
                Unable To Show Bank Information. Please Use This Phone Number To
                Get Support: +251911352321 / +251919202172 / +251932711072
              </Text>
            </View>
          )}

          {paidUserDetails !== null ? (
            <View style={{ width: "100%" }}>
              <AppPrimaryButton
                style={{ marginTop: 16 }}
                text={
                  roundReceipt === null
                    ? t("uploadReceipt")
                    : t("imageSelected")
                }
                onPress={() => uploadRoundReceipt()}
              />

              <AppPrimaryButton
                disabled={isLoading}
                text="Pay"
                style={{ marginTop: 16 }}
                onPress={() => register()}
              />
            </View>
          ) : null}
        </View> */}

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
      </KeyboardAwareScrollView>
    </AppContainer>
  );
};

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
  profileContainer: {
    width: "100%",
    marginTop: 16,
    // marginLeft: 16,
    // marginRight: 16,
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
  image2: {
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
    width: "100%",
    elevation: 10,
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    backgroundColor: "#FFF",
    marginTop: 16,
    // marginLeft: 16,
    // marginRight: 16,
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

export default RegisterScreen;
