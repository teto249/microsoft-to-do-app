import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import Nav from "../components/CustomeNav";
import AddTask from "../components/Myday/AddTask";
import TasksList from "../components/Myday/ListOfTaks";
import { useThemeColors } from "../constants/theme";
import { useStore } from "../store/TasksStore";
function TitleHeader({ color }) {
  return (
    <View style={{ margin: 10, width: "100%", paddingHorizontal: 20 }}>
      <Text style={{ color: "#b16838ff", fontSize: 33, fontWeight: "bold" }}>
        Tasks
      </Text>
    </View>
  );
}
export default function AllTasksScreen() {
  const themeColors = useThemeColors();
  // Get each list separately
  const myDay = useStore((state) => state.myDay);
  const important = useStore((state) => state.important);
  const planned = useStore((state) => state.planned);
  const assignedMe = useStore((state) => state.assignedMe);

  // Combine them with useMemo to prevent unnecessary re-renders
  const allTasks = useMemo(
    () => [...myDay, ...important, ...planned, ...assignedMe],
    [myDay, important, planned, assignedMe]
  );

  return (
    <View
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      <Nav color="#b16838ff" />
      <TitleHeader color={themeColors} />
      {/* AllTasks screen shows all tasks, so we can default to adding to myDay */}
      <AddTask placeholder="Add a Task" listName="myDay" color="#b16838ff" />
      <Text>All Tasks Screen</Text>
      <TasksList tasks={allTasks} color="#b16838ff" />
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
