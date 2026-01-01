import { Ionicons } from "@expo/vector-icons";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useThemeColors } from "../../constants/theme";
import { useStore } from "../../store/TasksStore";


function SideNew({ item, color }) {
  const themeColors = useThemeColors();
  const toggleTaskCompletion = useStore((state) => state.toggleTaskCompletion);
  
  const iconStyle = item.isCompleted
    ? { name: "checkmark-done-circle-outline", color: color }
    : { name: "ellipse-outline", color: color };

  function toggleCompletion() {
    toggleTaskCompletion(item.id);
  }
  
  return (
    <View style={[styles.listItemContainer,{     backgroundColor: themeColors.card,}]}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Pressable onPress={toggleCompletion} style={styles.iconContainer} >
          <Ionicons name={iconStyle.name} size={26} color={iconStyle.color} />
        </Pressable>
        <Text style={[styles.textContainer, { color: themeColors.text }]}>
          {item.title}
        </Text>
      </View>
    </View>
  );
}

export default function TasksList({ color, tasks }) {
  if (tasks.length === 0) {
    return (
      <View style={styles.mainContainer}>
        <Text
          style={{
            color: "white",
            fontSize: 16,
            textAlign: "center",
            marginTop: 20,
          }}
        >
          No tasks for today! Add some tasks.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.mainContainer}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <SideNew color={color} item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    width: "100%",
    paddingVertical: 5,
    justifyContent: "center",
    paddingHorizontal: 15,
  },

  listItemContainer: {
    marginVertical: 3,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
    gap: 10,
    borderRadius: 8,
    minHeight: 50,
    minWidth: "100%",
  },
  iconContainer: {
    padding: 5,
  },
  textContainer: {
    fontSize: 16,
  },
});
