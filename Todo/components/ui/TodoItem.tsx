import React from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
} from "react-native";

type Props = {
  task: string;
  onDelete: () => void;
};

export default function TodoItem({
  task,
  onDelete,
}: Props) {
  return (
    <View style={styles.item}>
      <Text style={styles.text}>
        {task}
      </Text>

      <Button
        title="DELETE"
        onPress={onDelete}
        color="red"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#5f9abd",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  text: {
    fontSize: 18,
    color: "black",
  },
});