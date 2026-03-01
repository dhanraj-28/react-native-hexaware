import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Switch,
  Button,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const JobDetailsScreen = () => {
  const navigation = useNavigation();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedJobs, setSelectedJobs] = useState([]);

  // ✅ Load saved jobs from storage when app starts
  useEffect(() => {
    loadSavedJobs();
    fetchJobs();
  }, []);

  const loadSavedJobs = async () => {
    try {
      const storedJobs = await AsyncStorage.getItem("SAVED_JOBS");
      if (storedJobs !== null) {
        setSelectedJobs(JSON.parse(storedJobs));
      }
    } catch (err) {
      console.log("Error loading saved jobs");
    }
  };

  const fetchJobs = async () => {
    try {
      const response = await axios.get(
        "https://remotive.com/api/remote-jobs"
      );

      const formattedJobs = response.data.jobs.slice(0, 10).map((job) => ({
        id: job.id.toString(),
        title: job.title,
        company: job.company_name,
        location: job.candidate_required_location,
        salary: job.salary || "Not Mentioned",
      }));

      setJobs(formattedJobs);
    } catch (err) {
      setError("Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Toggle + Save Permanently
  const toggleJobSelection = async (job) => {
    let updatedJobs;

    const alreadySelected = selectedJobs.find(
      (item) => item.id === job.id
    );

    if (alreadySelected) {
      updatedJobs = selectedJobs.filter(
        (item) => item.id !== job.id
      );
    } else {
      updatedJobs = [...selectedJobs, job];
    }

    setSelectedJobs(updatedJobs);

    // ✅ Save to AsyncStorage
    try {
      await AsyncStorage.setItem(
        "SAVED_JOBS",
        JSON.stringify(updatedJobs)
      );
    } catch (err) {
      console.log("Error saving jobs");
    }
  };

  const renderItem = ({ item }) => {
    const isSelected = selectedJobs.some(
      (job) => job.id === item.id
    );

    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.title}>{item.title}</Text>
          <Switch
            value={isSelected}
            onValueChange={() => toggleJobSelection(item)}
          />
        </View>

        <Text>Company: {item.company}</Text>
        <Text>Location: {item.location}</Text>
        <Text>Salary: {item.salary}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading Jobs...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      <View style={styles.selectedContainer}>
        <Text style={styles.selectedTitle}>
          Saved Jobs: {selectedJobs.length}
        </Text>

        <Button
          title="Go To Saved Jobs"
          onPress={() => navigation.navigate("SaveJobscreen")}
        />
      </View>
    </View>
  );
};

export default JobDetailsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#f5f5f5" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
  },
  title: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectedContainer: {
    padding: 10,
    backgroundColor: "#e0f7fa",
    borderRadius: 10,
  },
  selectedTitle: { fontWeight: "bold", marginBottom: 10 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});