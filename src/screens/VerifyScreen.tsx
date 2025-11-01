import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

export default function VerifyScreen() {
  const navigation = useNavigation();
  const [otp, setOtp] = useState(["", "", "", ""]);

  const inputRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  const handleChange = (text: string, index: number) => {
    if (/^\d*$/.test(text)) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      // Move to next input automatically
      if (text && index < 3) {
        inputRefs[index + 1].current?.focus();
      }
       // When all 4 digits are entered, navigate automatically
      const joinedOtp = newOtp.join("");
      if (joinedOtp.length === 4 && !newOtp.includes("")) {
        setTimeout(() => {
          // Navigate to CreatePin screen
          navigation.navigate("CreatePin" as never);
        }, 300);
      }
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      {/* Header: Back Button + Title */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Verify your Email</Text>
      </View>

      {/* Content Section */}
      <View style={styles.content}>
        {/* Image */}
        <Image
          source={require("../../assets/images/email-verify.png")}
          style={styles.image}
        />

        {/* Text */}
        <Text style={styles.title}>Get your Code</Text>
        <Text style={styles.subtitle}>
          Please enter the 4 digit code sent to your email address
        </Text>

        {/* OTP Inputs */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={inputRefs[index]}
              style={styles.otpInput}
              keyboardType="numeric"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
            />
          ))}
        </View>

        {/* Resend */}
        <Text style={styles.resendText}>
          Didn’t receive any code?
          <Text style={styles.resendLink}> Resend</Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  backButton: {
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "500",
    color: "#000",
  },
  content: {
      alignItems: "center",
    marginTop: 120
  },
  image: {
    width: 70,
    height: 70,
    resizeMode: "contain",
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    color: "#1565D8",
    marginBottom: 12,
  },
  subtitle: {
    textAlign: "center",
    color: "#333332",
    fontSize: 16,
    marginBottom: 30,
    paddingHorizontal: 45,
    lineHeight: 24,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 25,
  },
  otpInput: {
    width: 55,
    height: 55,
    borderRadius: 10,
    backgroundColor: "#F2F2F2",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
    marginHorizontal: 8,
  },
  resendText: {
    textAlign: "center",
    color: "#555",
    fontSize: 14,
  },
  resendLink: {
    color: "#1565D8",
    fontWeight: "600",
  },
});
