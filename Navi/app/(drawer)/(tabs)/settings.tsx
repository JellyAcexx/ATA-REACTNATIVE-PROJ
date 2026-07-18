import { View, Text } from "react-native";

export default function Settings() {
  return (
    <View
      style={{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
      }}
    >
      <Text style={{ fontSize: 30 }}> 🛠️ Settings Screen</Text>
       <Text>Welcome to the Settings Screen!</Text>
    </View>
  );
}