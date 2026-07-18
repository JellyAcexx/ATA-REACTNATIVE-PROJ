import { View, Text } from "react-native";

export default function Contact() {
  return (
    <View
      style={{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
      }}
    >
      <Text style={{ fontSize: 30 }}>📞 Contact Screen</Text>
      <Text>Welcome to the Contact Screen!</Text>
    </View>
  );
}