import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import LottieView from "lottie-react-native";
import { useTranslation } from "react-i18next";

import { AppContainer, AppToolbar } from "../components";
import { axios } from "../utils";
import { useStateValue } from "../context";
import { API_BASE_URL } from "../config";

const HomeScreen = ({ navigation }) => {
  const { t } = useTranslation();

  const [isLoading, setIsLoading] = useState(false);
  const [ad, setAd] = useState();
  const [rounds, setRounds] = useState();
  const [state] = useStateValue();

  useEffect(() => {
    setIsLoading(true);
    getAd();
    getRounds();
    setIsLoading(false);
  }, []);

  async function getAd() {
    try {
      const request = await axios.post("/api/ads", {
        id: state.id,
        token: state.token,
      });

      if (request.status == 200) {
        setAd(API_BASE_URL + "/public/uploads/ad/" + request.data[0].image);
      }
    } catch (err) {
      if (err.code === "ECONNABORTED") {
        return Alert.alert(err.message);
      }

      return Alert.alert(err.response.data.message);
    }
  }

  async function getRounds() {
    try {
      const request = await axios.post("/api/rounds", {
        id: state.id,
        token: state.token,
      });

      if (request.status == 200) {
        setRounds(request.data);
      }
    } catch (err) {
      if (err.code === "ECONNABORTED") {
        return Alert.alert(err.message);
      }

      return Alert.alert(err.response.data.message);
    }
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.rounds}
      onPress={() => {
        pay(item.price, item.id, item.return, item.commissionAmount);
      }}
    >
      <View>
        <Text style={styles.roundTitle}>
          {item.title}
          {/* {t("round")} */}
        </Text>
        <Text style={styles.roundReturn}>
          {t("return")} {item.return}
        </Text>
      </View>
      <Text style={styles.roundPrice}>{item.price} BR</Text>
    </TouchableOpacity>
  );

  function pay(price, round, returnVal, commissionAmount) {
    if (parseInt(state.id) < 8) {
      return Alert.alert("Error", "You cannot pay");
    }

    if (parseInt(state.round) == 0 && parseInt(round) != 1) {
      return Alert.alert("Error", "You Need To Finish Round 1 First");
    }

    if (parseInt(round) == parseInt(state.round)) {
      return Alert.alert("Error", "You are currently at round " + round);
    }

    if (state.hasFinishedCurrentRound != "true" && parseInt(state.round) != 0) {
      return Alert.alert(
        "Error",
        "You need to finish Your current round first!"
      );
    }

    if (state.hasFinishedCurrentRound == "true") {
      function getRound() {
        if (parseInt(state.round) < 3) {
          return parseInt(state.round) + 1;
        } else if (parseInt(state.round) == 3) {
          return 1;
        }
      }

      const nextRound = getRound();

      if (parseInt(round) != nextRound) {
        return Alert.alert(
          "Error",
          "You need to finish round " + nextRound + " first!"
        );
      }
    }

    return navigation.navigate("Payment", {
      price: price,
      round: round,
      returnVal: returnVal,
      commissionAmount: commissionAmount,
    });
  }
  return (
    <AppContainer>
      <AppToolbar text={t("newBeginning")} navigation={navigation} />

      {isLoading === true && ad == undefined && rounds == undefined ? (
        <>
          <View
            style={{
              flex: 1,
              alignContent: "center",
              justifyContent: "center",
            }}
          >
            <LottieView
              autoPlay
              loop
              source={require("../../assets/animations/loading.json")}
              style={{ width: "100%" }}
            />
          </View>
        </>
      ) : (
        <View style={styles.container}>
          <Image style={styles.ad} source={{ uri: ad }} />
          <Text
            style={{
              paddingLeft: 16,
              paddingTop: 16,
              fontSize: 18,
              fontFamily: "Poppins-Regular",
            }}
          >
            {t("choosePackage")}
          </Text>
          <FlatList
            data={rounds}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 16 }}
          />
        </View>
      )}
    </AppContainer>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    // paddingLeft: 16,
    // paddingRight: 16,
  },
  ad: {
    width: "90%",
    height: 180,
    marginTop: 16,
    backgroundColor: "#999",
    borderRadius: 10,
    marginLeft: 16,
    marginRight: 16,
  },
  rounds: {
    width: "90%",
    // height: 60,
    marginTop: 16,
    borderRadius: 10,
    elevation: 10,
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    backgroundColor: "#FFF",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 8,
    paddingRight: 8,
    paddingTop: 15,
    paddingBottom: 15,
    marginLeft: 16,
    marginRight: 16,
  },
  roundTitle: {
    fontSize: 18,
    color: "#000",
    fontFamily: "Poppins-Bold",
  },
  roundReturn: {
    fontSize: 14,
    color: "#2FB75C",
    fontFamily: "Poppins-Medium",
  },
  roundPrice: {
    fontSize: 22,
    fontFamily: "Poppins-Bold",
    color: "#2FB75C",
  },
});
