import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet,} from "react-native";

import TodoItem from "../../components/ui/TodoItem";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([
    'App Dev Class'
  ]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index: number) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <View style={styles.bg}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>
            React Native To-Do List
          </Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Add new task"
              value={task}
              onChangeText={setTask}
            />

            <Button
              title="ADD"
              onPress={addTask}
            />
            
          </View>

          <FlatList
            data={tasks}
            keyExtractor={(item, index) =>
              index.toString()
            }
            renderItem={({ item, index }) => (
              <TodoItem
                task={item}
                onDelete={() => deleteTask(index)}
              />
            )}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: "lightblue",
  },

  container: {
    flex: 1,
    alignItems: "center",
    padding: 25,
  },

  card: {
    flex: 1,
    width: "100%",
    //maxWidth: 450,
    backgroundColor: "#89cbea",
    borderRadius: 20,
    padding: 20,
  
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#555",
    padding: 10,
    borderRadius: 10,
    marginRight: 10,
  },
});