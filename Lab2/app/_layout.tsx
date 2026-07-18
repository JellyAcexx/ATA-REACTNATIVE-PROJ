import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, ScrollView, FlatList} from "react-native";

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const [meals, setMeals] = useState<any[]>([]);
  const [error, setError] = useState("");

  const searchMeal = async () => {  // Function para maghanap ng recipe gamit ang API
    if (search.trim() === "") {
      setError("Please enter a recipe.");
      setMeals([]);
      return;
    }

    setError("");

    try {
      const response = await fetch( // Kumukuha ng recipe mula sa TheMealDB API
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );

      const data = await response.json(); // Kino-convert ang response papuntang JSON

      if (data.meals) {
        setMeals(data.meals);
      } else {
        setMeals([]);
        setError("No recipe found.");
      }
    } catch (error) {
      console.log(error);
      setError("Something went wrong.");
    }
  };

  const clearSearch = () => {
  setSearch("");
  setMeals([]);
  setError("");
};

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>Tagahanap ng Resipi </Text>
        <Text style={styles.subtitle}>
            Hanapin mo na yang paborito mo, boi 
        </Text>
      <TextInput
        placeholder="DINI KA MAG TAYP"
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />

      <View style={styles.buttonContainer}>

        <TouchableOpacity
          style={styles.searchButton}
          onPress={searchMeal}
        >
          <Text style={styles.buttonText}>Search</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.clearButton}
          onPress={clearSearch}
        >
          <Text style={styles.buttonText}>Clear</Text>
        </TouchableOpacity>

      </View>
      <Text style={styles.popularTitle}>
  🔥 Popular Searches
</Text>

<View style={styles.popularContainer}>

  <TouchableOpacity
    style={styles.popularButton}
    onPress={() => {
      setSearch("Chicken");
    }}
  >
    <Text>🍗 Chicken</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.popularButton}
    onPress={() => {
      setSearch("Burger");
    }}
  >
    <Text>🍔 Burger</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.popularButton}
    onPress={() => {
      setSearch("Pasta");
    }}
  >
    <Text>🍝 Pasta</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.popularButton}
    onPress={() => {
      setSearch("Cake");
    }}
  >
    <Text>🍰 Cake</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.popularButton}
    onPress={() => {
      setSearch("Beef");
    }}
  >
    <Text>🥩 Beef</Text>
  </TouchableOpacity>
  
</View>
 
      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}
      
{meals.length === 0 && !error && (
  <Text style={styles.emptyText}>
    NAGUGUTOM KA?? MAG HANAP KA 
  </Text>
)}
      <FlatList /* Listahan ng mga recipe mula sa API */
  data={meals}
  keyExtractor={(item) => item.idMeal}
  renderItem={({ item }) => (
    <View style={styles.card}>

      <Image
        source={{ uri: item.strMealThumb }}
        style={styles.image}
      />

      <Text style={styles.mealName}>
        {item.strMeal}
      </Text>

      <Text style={styles.info}>
        🍴 Category: {item.strCategory}
      </Text>

      <Text style={styles.info}>
        🌍 Origin: {item.strArea}
      </Text>

    </View>
  )}
/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#f7f7f7",
    alignItems: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 50,
    marginBottom: 20,
  },
  emptyText: {
  marginTop: 50,
  textAlign: "center",
  fontSize: 50,
  fontWeight: "bold",
  color: "#000000",
  lineHeight: 40,
},

  subtitle:{
    fontSize: 16,
  color: "#666",
  marginBottom: 20,
  },
  popularTitle: {
  fontSize: 20,
  fontWeight: "bold",
  alignSelf: "flex-start",
  marginTop: 10,
  marginBottom: 10,
},

popularContainer: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  marginBottom: 20,
},
popularButton: {
  backgroundColor: "#fff",
  paddingVertical: 10,
  paddingHorizontal: 15,
  borderRadius: 20,
  margin: 5,
  borderWidth: 1,
  borderColor: "#ddd",
},
  input: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  buttonContainer: {
    flexDirection: "row",
    marginTop: 15,
    marginBottom: 20,
  },

  searchButton: {
    backgroundColor: "#ff7b54",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginRight: 10,
  },

  clearButton: {
    backgroundColor: "#777",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  card: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 15,
    padding: 15,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    marginBottom: 30,
  },

  image: {
    width: "100%",
    height: 230,
    borderRadius: 15,
    marginBottom: 15,
  },

  mealName: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },

  info: {
    fontSize: 16,
    marginBottom: 5,
  },
  error: {
    color: "red",
    marginTop: 15,
    fontSize: 16,
  },

});