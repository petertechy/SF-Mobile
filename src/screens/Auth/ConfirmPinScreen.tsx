import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

const ConfirmPinScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { pin: createdPin } = route.params as { pin: string };
  const [pin, setPin] = useState<string>("");

  const handlePress = (num: string) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 4) {
        if (newPin === createdPin) {
          Alert.alert("Success", "PIN created successfully!");
          // Navigate to next screen (e.g., Home)
          // navigation.navigate("Home" as never);
          navigation.navigate("DeliveryHome" as never);
        } else {
          Alert.alert("Error", "PINs do not match. Please try again.");
          setPin("");
        }
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Image
                          source={require("../../../assets/images/padlock.png")}
                          style={styles.image}
                        />
        <Text style={styles.title}>Enter PIN to Confirm</Text>
        <Text style={styles.subtitle}>Confirm your personal 4-digit code. It will be used for secure and fast sign in.</Text>

        <View style={styles.pinDots}>
          {[0, 1, 2, 3].map((i) => (
            <View
              key={i}
              style={[styles.dot, i < pin.length && styles.dotFilled]}
            />
          ))}
        </View>

        <View style={styles.pad}>
          {[
            ["1", "2", "3"],
            ["4", "5", "6"],
            ["7", "8", "9"],
            ["", "0", "x"],
          ].map((row, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {row.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.key}
                  onPress={() =>
                    item === "x"
                      ? handleDelete()
                      : item !== "" && handlePress(item)
                  }
                >
                  <Text style={styles.keyText}>
                    {item === "x" ? "⌫" : item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default ConfirmPinScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
  },
  backText: {
    fontSize: 24,
  },
  content: {
    alignItems: "center",
    marginTop: 80,
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: "cover",
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1565D8",
    marginBottom: 8,
  },
  subtitle: {
    textAlign: "center",
    color: "#555",
    fontSize: 14,
    marginBottom: 30,
    paddingHorizontal: 40,
  },
  pinDots: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 30,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#D8D8D8",
    marginHorizontal: 6,
  },
  dotFilled: {
    backgroundColor: "#1565D8",
  },
  pad: {
    width: "80%",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  key: {
    width: 70,
    height: 70,
    backgroundColor: "#F4F6F8",
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
  },
  keyText: {
    fontSize: 24,
    fontWeight: "600",
  },
});
