import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import { AppContainer } from "../components";
import { setItemToStorage } from "../utils";

const LanguageScreen = ({ navigation }) => {
  const { t, i18n } = useTranslation();

  const [languages] = useState([
    {
      id: 1,
      title: "English",
      code: "en",
      flag: require("../../assets/images/icons/ic-us-flag.png"),
    },
    {
      id: 2,
      title: "Amharic",
      code: "am",
      flag: require("../../assets/images/icons/ic-ethiopian-flag.png"),
    },
    {
      id: 3,
      title: "Affan Oromo",
      code: "om",
      flag: require("../../assets/images/icons/ic-oromo.png"),
    },
    {
      id: 4,
      title: "Wolayita",
      code: "wal",
      flag: require("../../assets/images/icons/ic-wolayita.png"),
    },
    {
      id: 5,
      title: "Tigrinya",
      code: "ti",
      flag: require("../../assets/images/icons/ic-tigray.png"),
    },
    {
      id: 6,
      title: "France",
      code: "fr",
      flag: require("../../assets/images/icons/ic-france-flag.png"),
    },
  ]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.languageContainer}
      onPress={async () => {
        await setItemToStorage("language", item.code);
        i18n.changeLanguage(item.code);
        navigation.navigate("Start");
      }}
    >
      <View
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image source={item.flag} style={styles.flag} />
        <Text style={styles.languageText}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <AppContainer style={styles.container}>
      <Image
        style={styles.image}
        source={require("../../assets/images/icons/logo.png")}
      />
      <Text style={styles.text}>Select Language</Text>

      <FlatList
        data={languages}
        renderItem={renderItem}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{
          justifyContent: "space-between",
        }}
      />
    </AppContainer>
  );
};

export default LanguageScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingLeft: 16,
    paddingRight: 16,
  },
  image: {
    width: 100,
    height: 100,
    marginTop: 30,
  },
  text: {
    fontSize: 24,
    marginTop: 8,
    fontFamily: "Poppins-Regular",
  },
  languageContainer: {
    width: "48%",
    height: 150,
    backgroundColor: "#f4f4f4",
    marginTop: 16,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#e5e5e5",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  flag: {
    width: 60,
    height: 60,
  },
  languageText: {
    fontSize: 18,
    marginTop: 8,
    fontFamily: "Poppins-Medium",
  },
});
