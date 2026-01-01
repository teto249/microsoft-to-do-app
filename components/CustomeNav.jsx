import { Ionicons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useThemeColors } from "../constants/theme";
export default function Nav({ color }) {
  const navigation = useNavigation();
  const themeColors = useThemeColors();
  const router = useRoute();
  function handelBackPress() {
    navigation.goBack();
  }
  return (
    <View style={[styles.container, { backgroundColor: themeColors.card }]}>
      <View style={styles.subOne}>
        <Pressable
          onPress={handelBackPress}
          style={({ pressed }) => [{ opacity: pressed ? 0.5 : 1 }]}
        >
          <Ionicons
            name="chevron-back-outline"
            size={30}
            color={themeColors.text}
          />
        </Pressable>

        <Text
          style={{
            fontSize: 18,
            color: themeColors.text,
            fontWeight: "500",
          }}
        >
          Lists
        </Text>
      </View>

      <View style={styles.subTwo}>
        {router.params.title === "My Day" && (
          <Ionicons
            name="prism-outline"
            size={25}
            color={themeColors.background}
          />
        )}

        <Ionicons
          name="ellipsis-vertical-outline"
          size={25}
          color={themeColors.text}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 5,
    marginVertical: 10,
    borderRadius: 20,
    width: "90%",
    height: 70,
    maxHeight: 100,
    alignItems: "center",
  },

  subOne: {
    flexDirection: "row",
    alignItems: "center",
  },
  subTwo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
