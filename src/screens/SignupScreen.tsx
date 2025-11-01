import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import * as AppleAuthentication from "expo-apple-authentication";
import RNPickerSelect from "react-native-picker-select";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

WebBrowser.maybeCompleteAuthSession();

const RegisterScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const [selectedRole, setSelectedRole] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Google Sign-In
  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: "<YOUR_IOS_CLIENT_ID>",
    androidClientId: "<YOUR_ANDROID_CLIENT_ID>",
    webClientId: "<YOUR_WEB_CLIENT_ID>",
  });

  useEffect(() => {
    if (response?.type === "success") {
      console.log("Google sign-in success:", response.authentication);
    }
  }, [response]);

  const handleRegister = () => {
    console.log({ selectedRole, fullName, phone, email, password });
    // Add your API registration logic here

    navigation.navigate("Verify" as never);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <Text style={styles.header}>Register</Text>
        <Text style={styles.subText}>
          Fill in your details to register an account with us ...
        </Text>

        {/* Role Dropdown */}
        <View style={styles.inputWrapper}>
          <RNPickerSelect
            onValueChange={(value) => setSelectedRole(value)}
            placeholder={{ label: "I'm a service provider", value: "" }}
            items={[
              { label: "Service Provider", value: "provider" },
              { label: "Customer", value: "customer" },
            ]}
            style={{
              inputAndroid: styles.dropdown,
              inputIOS: styles.dropdown,
              placeholder: { color: "#999" },
            }}
          />
        </View>

        {/* Full Name */}
        <View style={styles.inputWrapper}>
          <Ionicons name="person-outline" size={20} color="#999" style={styles.icon} />
          <TextInput
            placeholder="Full name"
            value={fullName}
            onChangeText={setFullName}
            style={styles.input}
            placeholderTextColor="#999"
          />
        </View>

        {/* Phone Number */}
        <View style={styles.inputWrapper}>
          <Ionicons name="call-outline" size={20} color="#999" style={styles.icon} />
          <TextInput
            placeholder="+234 123456789"
            value={phone}
            onChangeText={setPhone}
            style={styles.input}
            keyboardType="phone-pad"
            placeholderTextColor="#999"
          />
        </View>

        {/* Email */}
        <View style={styles.inputWrapper}>
          <Ionicons name="mail-outline" size={20} color="#999" style={styles.icon} />
          <TextInput
            placeholder="service@gmail.com"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            placeholderTextColor="#999"
          />
        </View>

        {/* Password */}
        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={20} color="#999" style={styles.icon} />
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            style={styles.input}
            placeholderTextColor="#999"
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={20}
              color="#999"
            />
          </TouchableOpacity>
        </View>

        {/* Register Button */}
        <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
          <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>

        {/* Social Buttons */}
        <TouchableOpacity style={styles.socialButton} onPress={() => promptAsync()}>
          <Ionicons name="logo-google" size={20} color="#000" />
          <Text style={styles.socialText}>Register with Google</Text>
        </TouchableOpacity>

        {Platform.OS === "ios" && (
          <AppleAuthentication.AppleAuthenticationButton
            buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
            buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE}
            cornerRadius={25}
            style={styles.appleButton}
            onPress={async () => {
              try {
                const credential = await AppleAuthentication.signInAsync({
                  requestedScopes: [
                    AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
                    AppleAuthentication.AppleAuthenticationScope.EMAIL,
                  ],
                });
                console.log("Apple Auth success:", credential);
              } catch (e: any) {
                if (e.code === "ERR_CANCELED") return;
                console.error(e);
              }
            }}
          />
        )}

        {/* Log In Link */}
        <View style={styles.bottomTextContainer}>
          <Text style={styles.bottomText}>
            Already have an account?{" "}
            <Text
              style={styles.loginLink}
              onPress={() => navigation.navigate("Login")}
            >
              Log in
            </Text>
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 25,
    paddingVertical: 40,
  },
  content: { width: "100%" },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#2E6CF6",
    marginBottom: 8,
  },
  subText: {
    color: "#6b6b6b",
    fontSize: 14,
    marginBottom: 25,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 15,
  },
  dropdown: {
    fontSize: 16,
    color: "#000",
    paddingVertical: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    color: "#000",
  },
  icon: {
    marginRight: 8,
  },
  registerButton: {
    backgroundColor: "#2E6CF6",
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 18,
  },
  registerText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f2f2f2",
    borderRadius: 25,
    paddingVertical: 14,
    marginBottom: 12,
    gap: 8,
  },
  socialText: {
    color: "#000",
    fontSize: 15,
    fontWeight: "500",
  },
  appleButton: {
    width: "100%",
    height: 50,
    borderRadius: 25,
    marginBottom: 20,
  },
  bottomTextContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  bottomText: {
    color: "#555",
  },
  loginLink: {
    color: "#2E6CF6",
    fontWeight: "600",
  },
});
