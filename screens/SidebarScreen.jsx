import { StyleSheet, View } from "react-native";
import SideHeader from "../components/SideHeader/SideHeader";
import SideMainList from "../components/SideHeader/SideMainList";
import SideNew from "../components/SideHeader/SideNew";
import GettingStarted from "../components/SideHeader/SideStarted";
import { useThemeColors } from "../constants/theme";

export default function SidebarScreen() {
  const themeColors = useThemeColors();

  return (
    <View
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      {/* Header Component  */}
      <View style={styles.headerContainer}>
        <SideHeader />
      </View>

      <View style={styles.mainListContainer}>
        {/* Side Main List Component  */}
        <SideMainList />
      </View>

      <View style={styles.gettingStartedContainer}>
        {/* Getting Started Component  */}
        <GettingStarted />
      </View>

      {/* Footer Section for new list  */}
      <View style={styles.newContainer}>
        <SideNew />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerContainer: {
    width: "100%",
    height: "8%",
  },
  mainListContainer: {
    width: "100%",

    height: "36%",
  },
  gettingStartedContainer: {
    overflow: "hidden",
    width: "100%",
    height: "48%",
  },
  newContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "8%",
  },
});
