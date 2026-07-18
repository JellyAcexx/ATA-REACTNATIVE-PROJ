import React from "react";
import { View, Text, TextInput, Button, StyleSheet,} from "react-native";
import { router } from "expo-router";

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>Login</Text>

        <TextInput
          placeholder="Username"
          placeholderTextColor="#ffffff"
          style={styles.input}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#ffffff"
          secureTextEntry
          style={styles.input}
        />

        <Button
          title="Login"
          onPress={() => router.replace("/(drawer)/(tabs)")}
          color="#FC8094"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  Button: {
    backgroundColor: "#FC8094"
  },

  form: {
  width: "65%",
  backgroundColor: "#FFBCCD",
  padding: 25,
  borderRadius: 15,

  shadowColor: "#000",                                  
  shadowOffset: {
    width: 0,
    height: 4,
  },
  shadowOpacity: 0.2,
  shadowRadius: 6,
},

  title: {
    fontSize: 35,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
   

  input: {
    borderWidth: 1,
    borderColor: "#686666",
    borderRadius: 8,
    padding: 8,
    marginBottom: 5,
  
   
  },
});