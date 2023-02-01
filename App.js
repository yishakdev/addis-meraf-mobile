import { useEffect, useCallback } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { NavigationContainer } from "@react-navigation/native";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import firebase from "firebase/compat/app";
import "firebase/compat/auth";

import RootNavigator from "./src/navigation/RootNavigator";
import { getItemFromStorage } from "./src/utils";
import { en, am, om, wal, ti, fr } from "./src/languages";
import { firebaseConfig } from "./src/config";
import { reducer, initialState, StateProvider } from "./src/context";

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default function App() {
  const [fontsLoaded] = useFonts({
    "Poppins-Black": require("./assets/fonts/Poppins-Black.ttf"),
    "Poppins-BlackItalic": require("./assets/fonts/Poppins-BlackItalic.ttf"),
    "Poppins-Bold": require("./assets/fonts/Poppins-Bold.ttf"),
    "Poppins-BoldItalic": require("./assets/fonts/Poppins-BoldItalic.ttf"),
    "Poppins-ExtraBold": require("./assets/fonts/Poppins-ExtraBold.ttf"),
    "Poppins-ExtraBoldItalic": require("./assets/fonts/Poppins-ExtraBoldItalic.ttf"),
    "Poppins-ExtraLight": require("./assets/fonts/Poppins-ExtraLight.ttf"),
    "Poppins-ExtraLightItalic": require("./assets/fonts/Poppins-ExtraLightItalic.ttf"),
    "Poppins-Italic": require("./assets/fonts/Poppins-Italic.ttf"),
    "Poppins-Light": require("./assets/fonts/Poppins-Light.ttf"),
    "Poppins-LightItalic": require("./assets/fonts/Poppins-LightItalic.ttf"),
    "Poppins-Medium": require("./assets/fonts/Poppins-Medium.ttf"),
    "Poppins-MediumItalic": require("./assets/fonts/Poppins-MediumItalic.ttf"),
    "Poppins-Regular": require("./assets/fonts/Poppins-Regular.ttf"),
    "Poppins-SemiBold": require("./assets/fonts/Poppins-SemiBold.ttf"),
    "Poppins-SemiBoldItalic": require("./assets/fonts/Poppins-SemiBoldItalic.ttf"),
    "Poppins-Thin": require("./assets/fonts/Poppins-Thin.ttf"),
    "Poppins-ThinItalic": require("./assets/fonts/Poppins-ThinItalic.ttf"),

    "PTSansNarrow-Bold": require("./assets/fonts/PTSansNarrow-Bold.ttf"),
  });

  useEffect(() => {
    async function prepare() {
      await SplashScreen.preventAutoHideAsync();
    }
    prepare();

    async function initLanguage() {
      const language = await getItemFromStorage("language");

      i18n.use(initReactI18next).init({
        compatibilityJSON: "v3",
        resources: {
          en: {
            translation: en,
          },
          am: {
            translation: am,
          },
          om: {
            translation: om,
          },
          wal: {
            translation: wal,
          },
          ti: {
            translation: ti,
          },
          fr: {
            translation: fr,
          },
        },
        lng: language,
        fallbackLng: "en",

        interpolation: {
          escapeValue: false,
        },
      });
    }
    initLanguage();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container} onLayout={onLayoutRootView}>
      <StateProvider initialState={initialState} reducer={reducer}>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </StateProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
