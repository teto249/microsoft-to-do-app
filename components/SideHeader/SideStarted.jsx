import { Ionicons } from "@expo/vector-icons";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { useThemeColors } from "../../constants/theme";

const defaultItems = [
  { id: 1, title: "Groceries", icon: "card-outline", color: "lightgray" },
  {
    id: 2,
    title: "Final Sem",
    icon: "file-tray-stacked-outline",
    color: "lightgray",
  },
  { id: 3, title: "Planned", icon: "calendar-outline", color: "lightblue" },
  {
    id: 4,
    title: "Assigned to Me",
    icon: "person-outline",
    color: "lightgreen",
  },
  { id: 5, title: "Tasks", color: "gray" },
  { id: 6, title: "Personal", color: "#f39c12" },
  { id: 7, title: "Work", color: "#2980b9" },
  { id: 8, title: "Shopping", color: "#27ae60" },
  { id: 9, title: "Travel", color: "#8e44ad" },
  { id: 10, title: "Fitness", color: "#e67e22" },
  { id: 11, title: "Reading", color: "#16a085" },
  { id: 12, title: "Movies", color: "#c0392b" },
  { id: 13, title: "Wishlist", color: "#e84393" },
  { id: 14, title: "Finance", color: "#2d3436" },
];

function ListItem({ item, textColor }) {
  return (
    <View style={styles.itemContainer}>
      <Ionicons name="list-outline" size={22} color={item.color} />
      <Text style={[styles.itemText, { color: textColor }]}>{item.title}</Text>
    </View>
  );
}

export default function GettingStarted({ item = defaultItems }) {
  const themeColors = useThemeColors();
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.titleContainer,
          { backgroundColor: themeColors.background },
        ]}
      >
        <Ionicons name="hand-left-outline" size={22} color="#e8e816ff" />
        <Text style={[styles.title, { color: themeColors.text }]}>
          Getting Started
        </Text>
      </View>

      <View style={styles.listContainer}>
        <FlatList
          data={item}
          renderItem={({ item }) => (
            <ListItem item={item} textColor={themeColors.text} />
          )}
          keyExtractor={(item) => item.id?.toString()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 5,
    paddingHorizontal: 5,
    width: "100%",
    height: "90%",
  },

  listContainer: {
    flex: 1,
    paddingHorizontal: 5,
    paddingVertical: 5,
    margin: 5,
  },
  titleContainer: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    paddingHorizontal: 5,
    maxHeight: 30,
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  itemText: {
    marginLeft: 10,
    fontSize: 16,
  },
});
