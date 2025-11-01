import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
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
      {/* Dark overlay */}
      <View style={styles.overlay} />

      {/* Overlay image (on top of dark overlay, but below content) */}
      <Image
        source={require("../../assets/images/overlay.png")} // 👈 replace with your overlay image
        style={styles.overlayImage}
      />

      {/* Main content */}
      <View style={styles.content}>
        <Text style={styles.welcome}>Welcome to</Text>

        <Image
          source={require("../../assets/images/sflogo.png")}
          style={styles.image}
        />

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
    paddingBottom: 30,
    paddingLeft: 30,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  overlayImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    resizeMode: "cover", // or "contain" depending on your overlay design
    opacity: 0.8, // adjust transparency
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  welcome: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "400",
    borderRadius: 5,
    backgroundColor: "#128bf4",
    width: "35%",
    padding: 3,
    textAlign: "center",
  },
  image: {
    width: 200,
    height: 80,
    resizeMode: "cover",
  },
  subtitle: {
    color: "#e5e5e5",
    fontSize: 15,
    lineHeight: 20,
  },
  button: {
    marginTop: 30,
    backgroundColor: "#fff",
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: "center",
    width: "70%",
  },
  buttonText: {
    color: "#2B7BEE",
    fontSize: 16,
    fontWeight: "600",
  },
});
