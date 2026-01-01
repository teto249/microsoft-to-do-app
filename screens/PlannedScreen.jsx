import { StyleSheet, Text, View } from "react-native";
import Nav from "../components/CustomeNav";
import AddTask from "../components/Myday/AddTask";
import TasksList from "../components/Myday/ListOfTaks";
import FastNav from "../components/important/FastNav";
import { useStore } from "../store/TasksStore";

import { useThemeColors } from "../constants/theme";
function TitleHeader({ color }) {
  return (
    <View style={{ margin: 10, width: "100%", paddingHorizontal: 20 }}>
      <Text
        style={{
          color: "rgba(166, 236, 216, 1)",
          fontSize: 33,
          fontWeight: "bold",
        }}
      >
        Planned
      </Text>
    </View>
  );
}
export default function PlannedScreen() {
  const themeColors = useThemeColors();
  const planned = useStore((state) => state.planned);
  return (
    <View
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      <Nav color="rgba(166, 236, 216, 1)" />
      <TitleHeader color={themeColors} />
      <FastNav color="rgba(166, 236, 216, 1)" />
      <AddTask
        placeholder="Add a Task"
        listName="planned"
        color="rgba(166, 236, 216, 1)"
      />
      <Text>Important Screen</Text>
      <TasksList tasks={planned} color="rgba(166, 236, 216, 1)" />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 10,
  },
});
