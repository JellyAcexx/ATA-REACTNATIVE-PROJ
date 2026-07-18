import { View, Text, StyleSheet } from "react-native";

type StoryProps = {
  username: string;
};

export default function StoryCard({ username }: StoryProps) {
  return (
    <View style={styles.container}>
      <View style={styles.circle} />

      <Text style={styles.username}>
        {username}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginRight: 15,
  },

  circle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#EC4899",
  },

  username: {
    marginTop: 5,
    fontSize: 12,
  },
});