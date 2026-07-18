import { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from "expo-router";

export default function LoginScreen() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = () => {
        if (username === "admin" && password === "1234") {
            setError('');

            router.replace('/(drawer)/(tabs)/home');
        } else {
            setError('Invalid username or password');
        }   
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>CampusGram</Text>
            <TextInput
                style={styles.input}
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                />

            {error ? <Text style={styles.error}>{error}</Text> : null}

           <TouchableOpacity
    style={styles.button}
    onPress={handleLogin}
>
    <Text style={styles.buttonText}>
        LOGIN
    </Text>
</TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',   
        padding: 20,
        backgroundColor: '#F3F4F6',
    },
    title: {
        fontSize: 32,   
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#EC4899',
    },  
    input: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
button: {
    backgroundColor: "#EC4899",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginTop: 10,
},

buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
},
  error: {
    color: "red",
    textAlign: "center",
    marginBottom: 15,
  },

});