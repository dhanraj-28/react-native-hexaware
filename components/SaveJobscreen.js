import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SaveJobscreen = () => {
  const [savedJobs, setSavedJobs] = useState([]);

  // ✅ Load saved jobs from AsyncStorage
  useEffect(() => {
    loadSavedJobs();
  }, []);

  const loadSavedJobs = async () => {
    try {
      const storedJobs = await AsyncStorage.getItem("SAVED_JOBS");
      if (storedJobs !== null) {
        setSavedJobs(JSON.parse(storedJobs));
      }
    } catch (err) {
      console.log("Error loading saved jobs");
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text>Company: {item.company}</Text>
      <Text>Location: {item.location}</Text>
      <Text>Salary: {item.salary}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Saved Jobs ({savedJobs.length})
      </Text>

      {savedJobs.length === 0 ? (
        <Text>No Jobs Saved</Text>
      ) : (
        <FlatList
          data={savedJobs}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      )}
    </View>
  );
};

export default SaveJobscreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#f5f5f5" },
  heading: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: "bold" },
});