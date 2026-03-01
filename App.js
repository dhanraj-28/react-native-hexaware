// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, ScrollView } from 'react-native';
// import { useFonts } from 'expo-font';

// import Hello from './components/Hello.js';

// import UserDataFlatList from './components/UserDataFlatList.js';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import Datatable from './components/Datatable.js';
// import FormScreen from './components/FormScreen.js';
// import CounterScreen from './components/CounterScreen.js';
// import { HelperText } from 'react-native-paper';
// import HomeScreen from './components/HomeScreen.js';
// import DetailsScreen from './components/DetailsScreen.js';
// import FormScreen from './components/FormScreen.js';

// export default function App() {

//   const Stack = createNativeStackNavigator();
//   <StatusBar style="auto" />
//   // const [fontLoaded] = useFonts({
//   //   Poppins: require('./assets/fonts/Poppins-Regular.ttf')
//   // });

//   // if (!fontLoaded) return null;

//   return (
    
//     <ScrollView style={styles.container}>
// {/* 
//       <Text style={styles.title}>Hellooooooooooo</Text>
    

//        <Hello
//         name="User 1"
//         image="https://images.unsplash.com/photo-1543466835-00a7907e9de1" />

//       <Hello
//         name="User 2"
//         image="https://images.unsplash.com/photo-1518717758536-85ae29035b6d" />

//       <Hello
//         name="User 3"
//         image="https://images.unsplash.com/photo-1507149833265-60c372daea22" /> 

//   <UserDataFlatList />
// <Datatable /> 
// <FormScreen />



// <CounterScreen /> */}
// <NavigationContainer>
//       <Stack.Navigator initialRouteName='FormScreen'>
//          <Stack.Screen name="FormScreen" component={FormScreen} />
//         <Stack.Screen name="Home" component={HomeScreen} />
//         <Stack.Screen name="Details" component={DetailsScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'pink',
//   },
//   title: {
//     color: "yellow",
//     fontSize: 25,
//     textAlign: 'center',
//     fontFamily: 'Poppins',
//   }
// });







// import React from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import { createDrawerNavigator } from "@react-navigation/drawer";

// import LoginScreen from "./components/LoginScreen";
// import HomeScreen from "./components/HomeScreen";
// import JobDetailsScreen from "./components/JobDetailsScreen";
// import ProfileScreen from "./components/ProfileScreen";

// import SaveJobscreen from "./components/SaveJobscreen";
// import RegisterScreen from "./components/RegisterScreen";
// const Stack = createNativeStackNavigator();
// const Drawer = createDrawerNavigator();

// function MainDrawer() {
//   return (
//     <Drawer.Navigator>
//       <Drawer.Screen name="HomeScreen" component={HomeScreen} />
//       <Drawer.Screen name="Job Details" component={JobDetailsScreen} />
//       <Drawer.Screen name="Profile" component={ProfileScreen} />
//       <Drawer.Screen name="SaveJobscreen" component={SaveJobscreen} />
//     </Drawer.Navigator>
//   );
// }

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName='RegisterScreen'>
//         <Stack.Screen name="Login" component={LoginScreen} />
//           <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
//         <Stack.Screen name="Main" component={MainDrawer} />
//         <Stack.Screen name="SaveJobscreen" component={SaveJobscreen} />
  
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }






import React from "react";
import { useEffect } from "react";
import { Alert } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";
import { registerForPushNotificationsAsync } from "./services/Notification";
import LoginScreen from "./components/LoginScreen";
import HomeScreen from "./components/HomeScreen";
import JobDetailsScreen from "./components/JobDetailsScreen";
import ProfileScreen from "./components/ProfileScreen";
import SaveJobscreen from "./components/SaveJobscreen";
import RegisterScreen from "./components/RegisterScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


// ✅ Bottom Tab Navigator
function MainTabs({ navigation }) {

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          onPress: async () => {
            await AsyncStorage.multiRemove([
              "USER_DATA",
              "PROFILE_IMAGE",
              "USER_RESUME"
            ]);

            navigation.reset({
              index: 0,
              routes: [{ name: "Login" }],
            });
          },
        },
      ]
    );
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerRight: () =>
          route.name === "Profile" ? (
            <Ionicons
              name="log-out-outline"
              size={24}
              color="red"
              style={{ marginRight: 15 }}
              onPress={handleLogout}
            />
          ) : null,
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = "home-outline";
          } else if (route.name === "Saved Jobs") {
            iconName = "bookmark-outline";
          } else if (route.name === "Profile") {
            iconName = "person-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#007bff",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Saved Jobs" component={SaveJobscreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Job Details" component={JobDetailsScreen} />
    </Tab.Navigator>
  );
}


// ✅ Main App
export default function App() {


  useEffect(() => {
    registerForPushNotificationsAsync();

    const subscription = Notifications.addNotificationReceivedListener(notification => {
      console.log("Notification Received:", notification);
    });

    return () => subscription.remove();
  }, []);
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="RegisterScreen">
        <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="RegisterScreen"
          component={RegisterScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Main"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="JobDetails"
          component={JobDetailsScreen}
        />
          <Stack.Screen
          name="SaveJobscreen"
          component={SaveJobscreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}