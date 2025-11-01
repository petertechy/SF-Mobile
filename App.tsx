import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OnboardingScreen from "./src/screens/OnboardingScreen";
import GetStartedScreen from "./src/screens/GetStartedScreen";
import AuthStartScreen from "./src/screens/AuthStartScreen";
import SignupScreen from "./src/screens/SignupScreen";
import CreatePinScreen from "./src/screens/Auth/CreatePinScreen";
import ConfirmPinScreen from "./src/screens/Auth/ConfirmPinScreen";
import LoginScreen from "./src/screens/LoginScreen";
import VerifyScreen from "./src/screens/VerifyScreen";
import DeliveryHomeScreen from "./src/screens/DeliveryHomeScreen";
// import DeliveryDetailsScreen from "./src/screens/DeliveryDetailsScreen";

export type RootStackParamList = {
  Onboarding: undefined;
  GetStarted: undefined;
  AuthStart: undefined;
  Login: undefined;
  Signup: undefined;
  CreatePin: undefined;
  ConfirmPin: undefined;
  Verify: undefined;
  DeliveryHome: undefined;
  DeliveryDetails: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="GetStarted" component={GetStartedScreen} />
        <Stack.Screen name="AuthStart" component={AuthStartScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="CreatePin" component={CreatePinScreen} />
        <Stack.Screen name="ConfirmPin" component={ConfirmPinScreen} />
        <Stack.Screen name="Verify" component={VerifyScreen} />
        <Stack.Screen name="DeliveryHome" component={DeliveryHomeScreen}/>
        {/* <Stack.Screen name="DeliveryDetails" component={DeliveryDetailsScreen} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
