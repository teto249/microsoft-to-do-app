import { Ionicons } from "@expo/vector-icons";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "expo-router";

import { useThemeColors } from "../../constants/theme";

function ListItem({ item, colors }) {
  const navigation = useNavigation();
  function handel(){
    navigation.navigate(item.route, {title: item.title} );
  }
  return (
    <Pressable
      style={styles.itemContainer}
      onPress={handel}
    >
      <Ionicons name={item.icon} size={22} color={item.color} />
      <Text style={[styles.itemText, { color: colors.text }]}>
        {item.title}
      </Text>
    </Pressable>
  );
}

const defaultItems = [
  { id: 1, title: "My Day", route: "my-day", icon: "sunny-outline", color: "yellow" },
  { id: 2, title: "Important", route: "important", icon: "star-outline", color: "red" },
  { id: 3, title: "Planned", route: "planned", icon: "calendar-outline", color: "lightblue" },
  {
    id: 4,
    title: "Assigned to Me",
    route: "assigned-to-me",
    icon: "person-outline",
    color: "lightgreen",
  },
  { id: 5, title: "Tasks", route: "tasks", icon: "sparkles-outline", color: "gray" },
];
export default function SideMainList({
  items = defaultItems,

}) {
  const themeColors = useThemeColors();


  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        renderItem={({ item }) => (
          <ListItem
           
            colors={themeColors}
            item={item}
          />
        )}
        keyExtractor={(item) => item.id?.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    paddingHorizontal: 5,

    gap: 5,
  },
  itemContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    margin: 3,
    padding: 5,
  },
  itemText: {
    marginLeft: 10,
    fontSize: 16,
  },
});
