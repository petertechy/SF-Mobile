import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Image,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "AuthStart">;

const AuthStartScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <ImageBackground
      source={require("../../assets/auth-bg.png")}
      style={styles.background}
    >
      {/* Dark overlay */}
      <View style={styles.overlay} />

      {/* Decorative overlay image */}
      <Image
        source={require("../../assets/images/overlay.png")}
        style={styles.overlayImage}
      />

      {/* Main content */}
      <View style={styles.content}>
        <Text style={styles.title}>Let’s get started</Text>
        <Text style={styles.subtitle}>
          Sign up or Log in to book trusted professionals
        </Text>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.loginText}>Log In</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signupButton}
          onPress={() => navigation.navigate("Signup")}
        >
          <Text style={styles.signupText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default AuthStartScreen;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "flex-end",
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
    resizeMode: "cover", // or "contain" depending on design
    opacity: 0.8,
  },
  content: {
    paddingHorizontal: 50,
    paddingBottom: 60,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 6,
    paddingLeft: 10,
  },
  subtitle: {
    paddingLeft: 10,
    color: "#e5e5e5",
    fontSize: 16,
    marginBottom: 24,
    lineHeight: 29
  },
  loginButton: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 15,
  },
  loginText: {
    color: "#007BFF",
    fontSize: 16,
    fontWeight: "600",
  },
  signupButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
  },
  signupText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
