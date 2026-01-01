import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { Colors, useThemeColors } from "../../constants/theme";
import { useStore } from "../../store/TasksStore";
export default function AddTask({ placeholder, color, listName = "myDay" }) {
  const themeColors = useThemeColors();
  const [text, setText] = useState("");

  const addTask = useStore((state) => state.addTask);

  function addTaskHandler() {
    if (text.trim()) {
      console.log("Adding task to list:", listName);
      addTask({
        id: Date.now().toString(),
        title: text,
        isCompleted: false,
        isImportant: false,
        description: "",
        list: listName,
      });
      setText(""); // Clear input after adding
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: themeColors.card }]}>
      <View style={styles.mainTextContainer}>
        <Ionicons name="add-outline" size={26} color={color} />
        <TextInput
          maxLength={40}
          style={[styles.textContainer]}
          placeholder={placeholder}
          placeholderTextColor={themeColors.text + "99"}
          onChangeText={(text) => setText(text)}
          onSubmitEditing={addTaskHandler}
          value={text}
        />
      </View>
      <Pressable onPress={addTaskHandler} style={styles.addButton}>
        <Ionicons name="checkmark" size={24} color={color} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 8,
    alignItems: "center",
    padding: 3,
    width: "90%",
    height: 50,
    maxHeight: "10%",
    overflow: "hidden",
  },

  mainTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    gap: 10,
  },
  iconContainer: {
    padding: 5,
  },
  textContainer: {
    width: "100%",
    color: Colors.dark.text,
    fontSize: 14,
    fontWeight: "900",
  },
  addButton: {
    marginLeft: "auto",
    padding: 8,
  },
});
