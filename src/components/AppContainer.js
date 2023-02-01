import { SafeAreaView, StatusBar, StyleSheet, View } from "react-native";
import React from "react";

const MyStatusBar = ({ backgroundColor, ...props }) => (
  <View style={[styles.statusBar, { backgroundColor }]}>
    <SafeAreaView>
      <StatusBar translucent backgroundColor={backgroundColor} {...props} />
    </SafeAreaView>
  </View>
);

const AppContainer = ({ style, children }) => {
  return (
    <View style={[styles.container, style]}>
      <MyStatusBar backgroundColor="#FFF" barStyle="dark-content" />

      {children}
    </View>
  );
};

export default AppContainer;

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  statusBar: {
    height: STATUSBAR_HEIGHT,
  },
});
