// import { Stack } from 'expo-router';
import { createStackNavigator } from "@react-navigation/stack";
import { StatusBar } from "expo-status-bar";
import {
  Dimensions,
  Platform,
  StatusBar as RNStatusBar,
  StyleSheet,
  View,
} from "react-native";
import "react-native-reanimated";
import AllTasksScreen from "../screens/AllTasksScreen";
import AssignedScreen from "../screens/AssidnedScreen";
import PlannedScreen from "../screens/PlannedScreen";

import { Colors, useThemeColors } from "@/constants/theme";
import ImportantScreen from "../screens/ImportantScreen";
import MyDayScreen from "../screens/MyDayScreen";
import SidebarScreen from "../screens/SidebarScreen";

const Stack = createStackNavigator();
const screen = Dimensions.get("window");
function MyStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="side-bar"
        options={{
          title: "Settings",
          headerShown: false,
        }}
        component={SidebarScreen}
      />
      <Stack.Screen
        name="my-day"
        options={{
          title: "My Day",
          headerShown: false,
        }}
        component={MyDayScreen}
      />
      <Stack.Screen
        name="important"
        options={{
          title: "Important",
          headerShown: false,
        }}
        component={ImportantScreen}
      />
      <Stack.Screen
        name="planned"
        options={{
          title: "Planned",
          headerShown: false,
        }}
        component={PlannedScreen}
      />
      <Stack.Screen
        name="assigned-to-me"
        options={{
          title: "Assigned",
          headerShown: false,
        }}
        component={AssignedScreen}
      />
      <Stack.Screen
        name="tasks"
        options={{
          title: "Tasks",
          headerShown: false,
        }}
        component={AllTasksScreen}
      />
    </Stack.Navigator>
  );
}

export default function RootLayout() {
  const themeColors = useThemeColors();
  
  return (
    <View style={styles.container}>
      <StatusBar
        style={themeColors.mode === "dark" ? "dark" : "light"}
        backgroundColor={themeColors.background}
        translucent={true}
        hidden={false}
      />
      <MyStack />
      {/* <SidebarScreen /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.dark.background,
    height: screen.height,
    width: screen.width,
    ...Platform.select({
      android: {
        paddingTop: RNStatusBar.currentHeight || 0,
        paddingBottom: screen.width / 8,
      },
      ios: {
        paddingTop: 0,
        paddingBottom: screen.width / 8,
      },
    }),
  },
});
