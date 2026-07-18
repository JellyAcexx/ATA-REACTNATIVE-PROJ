import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";

export default function App() {  
  const showMessage = () => {    
    Alert.alert("Welcome!", "Your React Native app is working!");
  };  

  return (    
    <View style={styles.container}>      
      <Text style={styles.title}>Student Profile</Text>      
      <View style={styles.card}>        
        <Text style={styles.label}>Name</Text>        
        <Text style={styles.value}>Juan Dela Cruz</Text>        
        <Text style={styles.label}>Course</Text>        
        <Text style={styles.value}>BS Information Technology</Text>        
        <Text style={styles.label}>Year Level</Text>        
        <Text style={styles.value}>3rd Year</Text>      
      </View>      
      <TouchableOpacity style={styles.button} onPress={showMessage}>    
        <Text style={styles.buttonText}>Test App</Text>      
      </TouchableOpacity>    
    </View>  
  );
}

const styles = StyleSheet.create({  
  container: {    
    flex: 1,    
    backgroundColor: "#f5f7fa",    
    justifyContent: "center",    
    padding: 24,  
  },  
  title: {    
    fontSize: 32,    
    fontWeight: "bold",    
    textAlign: "center",    
    marginBottom: 24,  
  },  
  card: {    
    backgroundColor: "white",    
    padding: 24,    
    borderRadius: 16,    
    marginBottom: 20,  
  },  
  label: { 
    fontSize: 14,    
    color: "#666",    
    marginTop: 12,  
  },  
  value: {    
    fontSize: 18,    
    fontWeight: "600",  
  },  
  button: {    
    backgroundColor: "#007AFF",    
    padding: 16,    
    borderRadius: 12,    
    alignItems: "center", // Inayos mula sa "cennpmter" patungong "center"
  },  
  buttonText: {    
    color: "white",    
    fontSize: 18,    
    fontWeight: "bold",  
  },
});