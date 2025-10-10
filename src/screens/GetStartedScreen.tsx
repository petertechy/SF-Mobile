import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "GetStarted">;

const GetStartedScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <ImageBackground
      source={require("../../assets/getstarted-bg.png")}
      style={styles.background}
    >
      <View style={styles.overlay} />

      <View style={styles.content}>
        <Text style={styles.welcome}>Welcome to</Text>
        <Text style={styles.logoText}>SF</Text>
        <Text style={styles.subtitle}>
          where trusted professionals deliver quality{"\n"}
          services anytime, anywhere for you.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("AuthStart")}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default GetStartedScreen;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  welcome: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "600",
  },
  logoText: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#e5e5e5",
    fontSize: 14,
    marginTop: 8,
    lineHeight: 20,
  },
  button: {
    marginTop: 30,
    backgroundColor: "#fff",
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#007BFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
