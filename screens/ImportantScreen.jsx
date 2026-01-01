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
        Important
      </Text>
    </View>
  );
}
export default function ImportantScreen() {
  const important = useStore((state) => state.important);
  const themeColors = useThemeColors();
  return (
    <View
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      <Nav color="#b16838ff" />
      <TitleHeader color={themeColors} />
      <AddTask
        placeholder="Add a Task"
        listName="important"
        color="#b16838ff"
      />
      <Text>Important Screen</Text>
      <TasksList color="#b16838ff" tasks={important} />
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
