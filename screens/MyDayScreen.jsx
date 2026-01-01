import { ImageBackground, StyleSheet, View } from "react-native";
import { useStore } from "../store/TasksStore";
import AddTask from "../components/Myday/AddTask";
import TitleHeader from "../components/Myday/TitleHeader";
import { useThemeColors } from "../constants/theme";
import TasksList from "../components/Myday/ListOfTaks";
import Nav from "../components/CustomeNav";
const image = require("../assets/images/asphalt-road-curve-forest_1031776-51014.jpg");
export default function MyDayScreen() {
  const themeColors = useThemeColors();
  const myDay = useStore((state) => state.myDay);
  return (
    <ImageBackground source={image} resizeMode="cover" style={styles.image}>
      <View style={styles.container}>
        <Nav color={themeColors.text} />
        <TitleHeader color={themeColors.text} />
        <AddTask placeholder="New Task" listName="myDay" color={themeColors.text} />
        <TasksList color={themeColors.text} tasks={myDay} />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
    alignItems: "center",

    paddingTop: 10,
    paddingBottom: 40,
  },

  image: {
    flex: 1,
    justifyContent: "center",
  },
});
