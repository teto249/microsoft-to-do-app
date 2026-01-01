import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

function CusButton({ label, color }) {
  return (
    <Pressable style={styles.button}>
      {label === "This Week" && (
        <Ionicons name="list-outline" size={14} color={color} />
      )}
      <Text style={{ fontSize: 12, fontWeight: "800", color: color }}>
        {label}
      </Text>
      {label === "By Due Date" && (
        <Ionicons name="close-outline" size={14} color={color} />
      )}
    </Pressable>
  );
}

export default function FastNav({ color }) {
  return (
    <View style={styles.container}>
      <CusButton color={color} label="This Week" />
      <CusButton color={color} label="By Due Date" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxHeight: 50,
    flexDirection: "row",
    flex: 1,
    paddingLeft: 15,
    justifyContent: "flex-start",
    gap: 10,
    alignItems: "center",
  },
  button: {
    flexDirection: "row",
    height: "70%",
    width: 100,
    alignItems: "center",
    backgroundColor: "#282828e4",
    justifyContent: "center",

    borderRadius: 10,
    gap: 10,
  },
});
