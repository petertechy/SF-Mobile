import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ImageBackground, 
  Platform 
} from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import * as AppleAuthentication from "expo-apple-authentication";
import { useNavigation } from "@react-navigation/native";

WebBrowser.maybeCompleteAuthSession();

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Google Auth
  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: "<YOUR_IOS_CLIENT_ID>",
    androidClientId: "<YOUR_ANDROID_CLIENT_ID>",
    webClientId: "<YOUR_WEB_CLIENT_ID>",
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { authentication } = response;
      console.log("Google Auth success:", authentication);
    }
  }, [response]);

  const handleLogin = () => {
    console.log({ email, password });
    // Call your login API here
  };

  return (
    <ImageBackground
      source={require("../assets/login-bg.jpg")} // Replace with your background image
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>
          Log in to continue and connect with trusted professionals
        </Text>

        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          placeholderTextColor="#999"
        />

        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          secureTextEntry
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginText}>Log In</Text>
        </TouchableOpacity>

        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>or continue with</Text>
          <View style={styles.line} />
        </View>

        <TouchableOpacity
          style={styles.googleButton}
          onPress={() => promptAsync()}
        >
          <Text style={styles.googleText}>Continue with Google</Text>
        </TouchableOpacity>

        {Platform.OS === "ios" && (
          <AppleAuthentication.AppleAuthenticationButton
            buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
            buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
            cornerRadius={8}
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

        <TouchableOpacity
          style={styles.footerLink}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.footerText}>
            Don’t have an account? <Text style={styles.signUpText}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    color: "#eee",
    fontSize: 14,
    marginBottom: 24,
  },
  input: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: "#0A84FF",
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  loginText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },
  line: { flex: 1, height: 1, backgroundColor: "#ccc" },
  orText: { color: "#fff", marginHorizontal: 10 },
  googleButton: {
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 12,
  },
  googleText: { color: "#000", fontSize: 16, fontWeight: "500" },
  appleButton: {
    width: "100%",
    height: 50,
    borderRadius: 25,
    marginBottom: 15,
  },
  footerLink: { alignItems: "center", marginTop: 20 },
  footerText: { color: "#fff" },
  signUpText: { color: "#0A84FF", fontWeight: "600" },
});
