import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, View } from "react-native";
import { Colors, useThemeColors } from "../../constants/theme";

export default function SideHeader({ imageuri, name }) {
  const themeColors = useThemeColors();
  return (
    <View style={styles.container}>
      <View style={styles.profileContainer}>
        <View>
          <Image
            source={require("../../assets/images/icon.png")}
            style={styles.profileImage}
          />
        </View>
        <Text style={[styles.profileName, { color: themeColors.text }]}>
          Altayeb Mustafa Ibrahim
        </Text>
      </View>
      <View style={styles.iconContainer}>
        <Ionicons name="search-outline" size={24} color={themeColors.text} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  profileName: {
    fontSize: 14,
    fontWeight: "bold",
    color: Colors.dark.text,
  },
  iconContainer: {
    padding: 5,
  },
});
