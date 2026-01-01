import { View, Text, StyleSheet } from "react-native";
import { useThemeColors } from "../../constants/theme";

export default function TitleHeader() {
  const themeColors = useThemeColors();
  return (
    <View style={styles.mainContainer}>
      <Text
        style={{ color: themeColors.icon, fontSize: 30, fontWeight: "bold" }}
      >
        My Day
      </Text>
      <Text
        style={{
          color: themeColors.icon,
          fontSize: 18,
          fontWeight: "600",
        }}
      >
        Wednesday, 31 December
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 15,
    gap: 5,
  },
});
