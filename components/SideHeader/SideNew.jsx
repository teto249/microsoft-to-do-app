import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Colors, useThemeColors } from "../../constants/theme";
export default function SideNew() {
  const themeColors = useThemeColors();
  return (
    <View style={styles.container}>
      <View style={styles.mainTextContainer}>
        <Ionicons name="add-outline" size={26} color={Colors.dark.icon} />
        <Pressable>
          <Text style={[styles.textContainer, { color: themeColors.text }]}>
            New 
          </Text>
        </Pressable>
      </View>
      <View style={styles.iconContainer}>
        <Ionicons name="document-outline" size={24} color={Colors.dark.icon} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    padding: 3,
    width: "100%",
    height: "100%",
  },

  mainTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 10,
  },
  iconContainer: {
    padding: 5,
  },
  textContainer: {
    fontSize: 16,
  },
});
