import { View, Text, StyleSheet } from "react-native";
import Nav from "../components/CustomeNav";
import { useThemeColors } from "../constants/theme";
import { Ionicons } from "@expo/vector-icons";

function TitleHeader({ color }) {
  return (
    <View
      style={{
        width: "100%",
        paddingHorizontal: 20,
      }}
    >
      <Text style={styles.titleText}>Assigned To Me</Text>
    </View>
  );
}

export default function AssignedScreen() {
  const themeColors = useThemeColors();

  const content = (
    <View style={styles.embContainer}>
      <Ionicons name="at-circle" size={150} color="rgba(166, 236, 216, 1)" />
      <Text style={styles.text}>
        Tasks assigned to you in To Do or Planner show up here.
      </Text>
    </View>
  );

  return (
    <View
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      <Nav color="rgba(166, 236, 216, 1)" />
      <TitleHeader color={themeColors} />
      {content}
      {/* <TasksList color="rgba(166, 236, 216, 1)" /> */}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",

    paddingTop: 10,
  },
  embContainer: {
    flex: 1,
    width: "70%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",

    paddingTop: 10,
  },
  titleText: {
    color: "rgba(166, 236, 216, 1)",
    fontSize: 33,
    fontWeight: "bold",
    fontFamily: "ui-serif",
    fontStyle: "italic",
  },
  text: {
    color: "rgba(166, 236, 216, 1)",
    fontSize: 14,
    textAlign: "center",
  },
});
