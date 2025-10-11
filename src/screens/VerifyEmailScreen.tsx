import React, { useState, useRef } from "react";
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
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const VerifyEmailScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [code, setCode] = useState(["", "", "", ""]);
  const inputRefs = useRef<TextInput[]>([]);

  const handleChange = (text: string, index: number) => {
    if (/^\d$/.test(text)) {
      const newCode = [...code];
      newCode[index] = text;
      setCode(newCode);

      if (index < 3) {
        inputRefs.current[index + 1].focus();
      }
    } else if (text === "") {
      const newCode = [...code];
      newCode[index] = "";
      setCode(newCode);
    }
  };

  const handleVerify = () => {
    const otp = code.join("");
    console.log("Verifying code:", otp);
    // API call to verify OTP goes here
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Verify your Email</Text>
      </View>

      {/* Illustration */}
      <Image
        source={require("../assets/email_verify.png")} // Replace with your image
        style={styles.image}
        resizeMode="contain"
      />

      {/* Title and Instruction */}
      <Text style={styles.title}>Get your Code</Text>
      <Text style={styles.subText}>
        Please enter the 4 digit code sent to your email address
      </Text>

      {/* OTP Inputs */}
      <View style={styles.otpContainer}>
        {code.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              if (ref) inputRefs.current[index] = ref;
            }}
            style={styles.otpInput}
            keyboardType="numeric"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={({ nativeEvent }) => {
              if (
                nativeEvent.key === "Backspace" &&
                !code[index] &&
                index > 0
              ) {
                inputRefs.current[index - 1].focus();
              }
            }}
          />
        ))}
      </View>

      {/* Resend Link */}
      <Text style={styles.resendText}>
        Didn’t receive any code?{" "}
        <Text
          style={styles.resendLink}
          onPress={() => console.log("Resend code")}
        >
          Resend
        </Text>
      </Text>

      {/* Verify Button */}
      <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
        <Text style={styles.verifyText}>Verify</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

export default VerifyEmailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginBottom: 40,
  },
  headerText: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 10,
    color: "#000",
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 30,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2E6CF6",
    marginBottom: 8,
  },
  subText: {
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 20,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginBottom: 25,
  },
  otpInput: {
    width: 55,
    height: 55,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    textAlign: "center",
    fontSize: 22,
    fontWeight: "600",
    color: "#000",
    backgroundColor: "#f5f5f5",
  },
  resendText: {
    color: "#555",
    fontSize: 14,
    marginBottom: 30,
  },
  resendLink: {
    color: "#2E6CF6",
    fontWeight: "600",
  },
  verifyButton: {
    backgroundColor: "#2E6CF6",
    width: "100%",
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: "center",
  },
  verifyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
