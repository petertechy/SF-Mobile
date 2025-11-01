import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Animated,
} from "react-native";

type Job = {
  id: string;
  route: string;
  fare: string;
  time: string;
};

type TabKey = "Available" | "Active" | "Completed";

export default function DeliveryHomeScreen() {
  const [activeTab, setActiveTab] = useState<TabKey>("Available");
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const jobsData: Record<TabKey, Job[]> = {
    Available: [
      { id: "1", route: "Camp > Onikoko", fare: "₦4,500", time: "7 min" },
      { id: "2", route: "Camp > Onikoko", fare: "₦4,500", time: "7 min" },
      { id: "3", route: "Camp > Onikoko", fare: "₦4,500", time: "7 min" },
    ],
    Active: [
      { id: "4", route: "Asero > Panseke", fare: "₦3,200", time: "10 min" },
    ],
    Completed: [
      { id: "5", route: "Isale Igbein > Camp", fare: "₦5,000", time: "Yesterday" },
    ],
  };

  const animateFade = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleTabChange = (tab: TabKey) => {
    if (tab !== activeTab) {
      setActiveTab(tab);
      animateFade();
    }
  };

  const renderJob = ({ item }: { item: Job }) => (
    <View style={styles.jobCard}>
      <View>
        <Text style={styles.routeText}>{item.route}</Text>
        <Text style={styles.priceText}>{item.fare}</Text>
      </View>
      <View style={styles.rightSection}>
        <Text style={styles.timeText}>{item.time}</Text>
        <TouchableOpacity style={styles.acceptButton}>
          <Text style={styles.acceptText}>Accept</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello David,</Text>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {(["Available", "Active", "Completed"] as TabKey[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => handleTabChange(tab)}
            style={[
              styles.tabItem,
              activeTab === tab && styles.activeTabItem,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Animated Job List */}
      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
        <FlatList
          data={jobsData[activeTab]}
          renderItem={renderJob}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </Animated.View>

      {/* New Job Button */}
      <TouchableOpacity style={styles.newJobButton}>
        <Text style={styles.newJobText}>+ New Delivery Job</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1565D8",
  },
  menuButton: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    borderRadius: 10,
  },
  menuIcon: {
    fontSize: 18,
  },
  tabs: {
    flexDirection: "row",
    marginTop: 25,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  tabItem: {
    marginRight: 20,
    paddingBottom: 8,
  },
  tabText: {
    fontSize: 16,
    color: "#888",
  },
  activeTabItem: {
    borderBottomWidth: 2,
    borderBottomColor: "#1565D8",
  },
  activeTabText: {
    color: "#1565D8",
    fontWeight: "600",
  },
  jobCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#F8F8F8",
    borderRadius: 16,
    padding: 16,
    marginTop: 15,
  },
  routeText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  priceText: {
    fontSize: 15,
    color: "#333",
    marginTop: 4,
  },
  rightSection: {
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  timeText: {
    fontSize: 13,
    color: "#555",
  },
  acceptButton: {
    backgroundColor: "#1565D8",
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 16,
  },
  acceptText: {
    color: "#fff",
    fontWeight: "600",
  },
  newJobButton: {
    backgroundColor: "#1565D8",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 15,
  },
  newJobText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
