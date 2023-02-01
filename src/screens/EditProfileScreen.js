import { Alert, StyleSheet, Text, View } from "react-native";
import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import LottieView from "lottie-react-native";

import {
  AppContainer,
  AppToolbarBack,
  AppTextInput,
  AppPrimaryButton,
  AppSelectDropdown,
} from "../components";
import { useStateValue, actionTypes } from "../context";
import { axios } from "../utils";

const EditProfileScreen = ({ navigation }) => {
  const [state, dispatch] = useStateValue();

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

  const [firstName, setFirstName] = useState(state.first_name);
  const [lastName, setLastName] = useState(state.last_name);
  const [bankName, setBankName] = useState(state.bank_name);
  const [accountHolderName, setAccountHolderName] = useState(
    state.account_holder_name
  );
  const [accountNumber, setAccountNumber] = useState(state.account_number);

  const [isLoading, setIsLoading] = useState(false);

  const { t } = useTranslation();

  async function updateProfile() {
    if (firstName === "") {
      return Alert.alert("First Name is Required!");
    } else if (lastName === "") {
      return Alert.alert("Last Name is Required!");
    } else if (bankName === "") {
      return Alert.alert("Please Choose a Bank!");
    } else if (accountHolderName === "") {
      return Alert.alert("Account Holder Name is Required!");
    } else if (accountNumber === "") {
      return Alert.alert("Account Number is Required!");
    } else {
      try {
        setIsLoading(true);

        const request = await axios.post("/api/user/edit", {
          id: state.id,
          token: state.token,
          first_name: firstName,
          last_name: lastName,
          phone: state.phone,
          bank_name: bankName,
          account_holder_name: accountHolderName,
          account_number: accountNumber,
        });

        dispatch({
          type: actionTypes.UPDATE_USER,
          first_name: request.data.user.first_name,
          last_name: request.data.user.last_name,
          phone: request.data.user.phone,
          bank_name: request.data.user.bank_name,
          account_holder_name: request.data.user.account_holder_name,
          account_number: request.data.user.account_number,
        });

        setIsLoading(false);

        if (request.status == 200) {
          return navigation.navigate("Profile");
        }
      } catch (err) {
        setIsLoading(false);
        if (err.code === "ECONNABORTED") {
          return Alert.alert(err.message);
        }

        return Alert.alert(err.response.data.message);
      }
    }
  }

  return (
    <AppContainer>
      <AppToolbarBack navigation={navigation} text={t("editProfile")} />

      {isLoading === false ? (
        <KeyboardAwareScrollView>
          <View style={styles.container}>
            <AppTextInput
              placeholder="John"
              label={t("firstName")}
              labelStyle={{ marginTop: 16 }}
              setValue={(text) => {
                setFirstName(text);
              }}
              value={firstName}
            />

            <AppTextInput
              placeholder="Doe"
              label={t("lastName")}
              labelStyle={{ marginTop: 16 }}
              setValue={(text) => {
                setLastName(text);
              }}
              value={lastName}
            />

            <AppSelectDropdown
              data={banks}
              label={t("bankName")}
              labelStyle={{ marginTop: 16 }}
              setSelectedItem={(selectedItem) => setBankName(selectedItem)}
              defaultButtonText={t("selectAnOption")}
              defaultValue={bankName}
            />

            <AppTextInput
              placeholder="John Doe"
              label={t("accountHolderName")}
              labelStyle={{ marginTop: 16 }}
              setValue={(text) => {
                setAccountHolderName(text);
              }}
              value={accountHolderName}
            />

            <AppTextInput
              placeholder="1000XXXXXXXXX"
              label={t("accountNumber")}
              labelStyle={{ marginTop: 16 }}
              setValue={(text) => {
                setAccountNumber(text);
              }}
              value={accountNumber}
              keyboardType="number-pad"
            />

            <AppPrimaryButton
              style={{ marginTop: 16, marginBottom: 16 }}
              text={t("updateProfile")}
              onPress={() => updateProfile()}
              disabled={isLoading}
            />
          </View>
        </KeyboardAwareScrollView>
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

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    paddingLeft: 16,
    paddingRight: 16,
  },
});
