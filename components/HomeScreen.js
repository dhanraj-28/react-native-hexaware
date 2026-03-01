
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import React, { useEffect } from "react";
import { sendLocalNotification } from "../services/Notification";

const featuredJobs = [
  {
    id: "1",
    title: "React Native Developer",
    company: "Tech Corp",
    image: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
  },
  {
    id: "2",
    title: "UI/UX Designer",
    company: "Creative Studio",
    image: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
  },
  {
    id: "3",
    title: "Backend Developer",
    company: "Startup Hub",
    image: "https://cdn-icons-png.flaticon.com/512/5968/5968672.png",
  },
];

const HomeScreen = () => {

  // 🔔 Example: Notification when screen loads
  useEffect(() => {
    sendLocalNotification(
      "Welcome 👋",
      "Check out the latest job opportunities!"
    );
  }, []);

  // 🔔 When Apply is pressed
  const handleApply = (jobTitle) => {
    sendLocalNotification(
      "Application Submitted ✅",
      `You applied for ${jobTitle}`
    );
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* Top Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Find Your Dream Job</Text>
        <Text style={styles.bannerSubtitle}>
          10,000+ jobs waiting for you
        </Text>
      </View>

      {/* Search Bar */}
      <TextInput
        placeholder="Search jobs, skills, companies..."
        style={styles.searchBar}
      />

      {/* Featured Section */}
      <Text style={styles.sectionTitle}>🔥 Recommended Jobs</Text>

      {featuredJobs.map((item) => (
        <TouchableOpacity key={item.id} style={styles.jobCard}>
          <Image source={{ uri: item.image }} style={styles.logo} />

          <View style={{ flex: 1 }}>
            <Text style={styles.jobTitle}>{item.title}</Text>
            <Text style={styles.company}>{item.company}</Text>
            <Text style={styles.location}>📍 Remote</Text>
          </View>

          <TouchableOpacity
            style={styles.applyButton}
            onPress={() => handleApply(item.title)}
          >
            <Text style={styles.applyText}>Apply</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6fa",
  },
  banner: {
    backgroundColor: "#1976d2",
    padding: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  bannerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  bannerSubtitle: {
    color: "#fff",
    marginTop: 5,
  },
  searchBar: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 12,
    borderRadius: 12,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 15,
    marginBottom: 10,
  },
  jobCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 15,
    borderRadius: 15,
    elevation: 4,
    alignItems: "center",
  },
  logo: {
    width: 50,
    height: 50,
    marginRight: 15,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  company: {
    color: "gray",
  },
  location: {
    color: "#555",
    marginTop: 3,
  },
  applyButton: {
    backgroundColor: "#ff9800",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  applyText: {
    color: "#fff",
    fontWeight: "bold",
  },
});