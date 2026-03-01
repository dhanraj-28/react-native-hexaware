import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  SafeAreaView,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

const ProfileScreen = ({ navigation }) => {
  const [image, setImage] = useState(null);
  const [resume, setResume] = useState(null);

  useEffect(() => {
    loadUserData();
  }, []);

  // ✅ Load saved image and resume
  const loadUserData = async () => {
    try {
      const savedImage = await AsyncStorage.getItem("PROFILE_IMAGE");
      if (savedImage) setImage(savedImage);

      const savedResume = await AsyncStorage.getItem("USER_RESUME");
      if (savedResume) {
        setResume(JSON.parse(savedResume));
      }
    } catch (e) {
      console.log("Failed to load data");
    }
  };

  // ✅ Pick image (Existing Function)
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required to access gallery");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      setImage(imageUri);
      await AsyncStorage.setItem("PROFILE_IMAGE", imageUri);
    }
  };

  // ✅ New Function: Pick Resume (PDF/Doc)
  const pickResume = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf", // You can use "*/*" for all files
        copyToCacheDirectory: true,
      });

      if (result.canceled) {
        return;
      }

      // result.assets[0] contains the file info (uri, name, size, etc.)
      const file = result.assets[0];
      
      setResume(file);
      
      // Save resume details to AsyncStorage
      // Note: We save the JSON object as a string
      await AsyncStorage.setItem("USER_RESUME", JSON.stringify(file));
      
      Alert.alert("Success", `Resume "${file.name}" uploaded!`);

    } catch (error) {
      console.error("Error picking document:", error);
      Alert.alert("Error", "Failed to pick document");
    }
  };

  const handleLogout = async () => {
    navigation.replace("LoginScreen");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.title}>My Profile</Text>
          <Text style={styles.subtitle}>Manage your professional details</Text>
        </View>

        {/* Profile Image Section */}
        <View style={styles.imageContainer}>
          <TouchableOpacity onPress={pickImage}>
            <Image
              source={
                image
                  ? { uri: image }
                  : require("../assets/Profile.png") // Ensure this asset exists
              }
              style={styles.profileImage}
            />
            <View style={styles.cameraIconContainer}>
              <Ionicons name="camera" size={18} color="#fff" />
            </View>
          </TouchableOpacity>
          <Text style={styles.changePhoto}>Tap to change photo</Text>
        </View>

        {/* Resume Upload Section - NEW UI */}
        <View style={styles.sectionCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="document-text" size={24} color="#4a90e2" />
            <Text style={styles.cardTitle}>Resume / CV</Text>
          </View>

          <TouchableOpacity style={styles.uploadArea} onPress={pickResume}>
            {resume ? (
              <View style={styles.fileInfoContainer}>
                <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                <View style={styles.fileDetails}>
                  <Text style={styles.fileName} numberOfLines={1}>
                    {resume.name}
                  </Text>
                  <Text style={styles.fileSize}>
                    {resume.size ? `${(resume.size / 1024).toFixed(2)} KB` : "File Ready"}
                  </Text>
                </View>
                <Ionicons name="repeat" size={20} color="#aaa" />
              </View>
            ) : (
              <View style={styles.placeholderContainer}>
                <Ionicons name="cloud-upload-outline" size={40} color="#bbb" />
                <Text style={styles.uploadText}>Tap to Upload Resume</Text>
                <Text style={styles.uploadSubtext}>PDF format preferred</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color="#fff" style={{marginRight: 8}} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },
  imageContainer: {
    alignItems: "center",
    marginVertical: 25,
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "#e0e0e0",
    borderWidth: 3,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cameraIconContainer: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#4a90e2",
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  changePhoto: {
    marginTop: 12,
    color: "#4a90e2",
    fontWeight: "600",
    fontSize: 14,
  },
  
  /* Styles for Resume Card */
  sectionCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    paddingBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginLeft: 10,
  },
  uploadArea: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderStyle: "dashed",
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderContainer: {
    alignItems: "center",
  },
  uploadText: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
    color: "#4a90e2",
  },
  uploadSubtext: {
    marginTop: 4,
    fontSize: 12,
    color: "#999",
  },
  
  /* Styles when file is uploaded */
  fileInfoContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  fileDetails: {
    flex: 1,
    marginLeft: 10,
  },
  fileName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },
  fileSize: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },

  /* Logout Button */
  logoutButton: {
    marginTop: 20,
    marginHorizontal: 20,
    backgroundColor: "#ff4d6a",
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#ff4d6a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});