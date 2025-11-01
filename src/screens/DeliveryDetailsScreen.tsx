import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

type DeliveryDetailsProps = {
  route: {
    params: {
      job: {
        id: string;
        route: string;
        fare: string;
        time: string;
        status?: string;
        driver?: string;
        pickup?: string;
        dropoff?: string;
        date?: string;
      };
    };
  };
  navigation: any;
};

export default function DeliveryDetailsScreen({ route, navigation }: DeliveryDetailsProps) {
  const { job } = route.params;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Delivery Details</Text>
      </View>

      {/* Content */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.detailCard}>
          <Text style={styles.label}>Route</Text>
          <Text style={styles.value}>{job.route}</Text>

          <Text style={styles.label}>Fare</Text>
          <Text style={styles.value}>{job.fare}</Text>

          <Text style={styles.label}>Estimated Time</Text>
          <Text style={styles.value}>{job.time}</Text>

          {job.status && (
            <>
              <Text style={styles.label}>Status</Text>
              <Text style={styles.value}>{job.status}</Text>
            </>
          )}

          {job.driver && (
            <>
              <Text style={styles.label}>Driver</Text>
              <Text style={styles.value}>{job.driver}</Text>
            </>
          )}

          {job.pickup && (
            <>
              <Text style={styles.label}>Pickup Location</Text>
              <Text style={styles.value}>{job.pickup}</Text>
            </>
          )}

          {job.dropoff && (
            <>
              <Text style={styles.label}>Dropoff Location</Text>
              <Text style={styles.value}>{job.dropoff}</Text>
            </>
          )}

          {job.date && (
            <>
              <Text style={styles.label}>Date</Text>
              <Text style={styles.value}>{job.date}</Text>
            </>
          )}
        </View>

        {/* Action Buttons */}
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>Start Delivery</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, styles.cancelButton]}>
          <Text style={styles.cancelText}>Cancel Delivery</Text>
        </TouchableOpacity>
      </ScrollView>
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
    alignItems: "center",
    marginBottom: 25,
  },
  backButton: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    borderRadius: 10,
    marginRight: 10,
  },
  backArrow: {
    fontSize: 18,
    color: "#333",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1565D8",
  },
  detailCard: {
    backgroundColor: "#F8F8F8",
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
  },
  label: {
    fontSize: 15,
    color: "#888",
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    marginTop: 4,
  },
  actionButton: {
    backgroundColor: "#1565D8",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 15,
  },
  actionText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  cancelButton: {
    backgroundColor: "#eee",
  },
  cancelText: {
    color: "#333",
    fontWeight: "700",
    fontSize: 16,
  },
});
