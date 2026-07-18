import { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet,} from "react-native";
import axios from "axios";

export default function Index() {
  const [products, setProducts] = useState<any[]>([]);
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [selectedId, setSelectedId] = useState("");

  const API = "http://192.168.0.112/inventory_api";

  const getProducts = async () => {
    try {
      const response = await axios.get(`${API}/getProducts.php`);

      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addProduct = async () => {
    if (!productName || !quantity || !price) {
      console.log("Please fill in all fields.");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("product_name", productName);
      formData.append("quantity", quantity);
      formData.append("price", price);

      const response = await axios.post(
        `${API}/insertProduct.php`,
        formData
      );

      if (response.data.success) {

        setProductName("");
        setQuantity("");
        setPrice("");

        getProducts();
      }
    } catch (error) {
      console.log(error);
    }
  };
  const editProduct = (item: any) => {
  setSelectedId(item.id);
  setProductName(item.product_name);
  setQuantity(item.quantity);
  setPrice(item.price);

  setIsEditing(true);
};
const updateProduct = async () => {
  try {
    const formData = new FormData();

    formData.append("id", selectedId);
    formData.append("product_name", productName);
    formData.append("quantity", quantity);
    formData.append("price", price);

    const response = await axios.post(
      `${API}/updateProduct.php`,
      formData
    );

    if (response.data.success) {
      setProductName("");
      setQuantity("");
      setPrice("");

      setSelectedId("");
      setIsEditing(false);

      getProducts();
    }
  } catch (error) {
    console.log(error);
  }
};

const deleteProduct = async (id: string) => {
  const formData = new FormData();
  formData.append("id", id);

  const response = await axios.post(
    `${API}/deleteProduct.php`,
    formData
  );

  if (response.data.success) {
    getProducts();
  }
};
  useEffect(() => {
    getProducts();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📦 Product Inventory</Text>

      <TextInput
        style={styles.input}
        placeholder="Product Name"
        value={productName}
        onChangeText={setProductName}
      />

      <TextInput
        style={styles.input}
        placeholder="Quantity"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />

      <TextInput
        style={styles.input}
        placeholder="Price"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

     <TouchableOpacity
  style={styles.addButton}
  onPress={() => {
    if (isEditing) {
      updateProduct();
    } else {
      addProduct();
    }
  }}
>
  <Text style={styles.buttonText}>
    {isEditing ? "Update Product" : "Add Product"}
  </Text>
</TouchableOpacity>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.product}>{item.product_name}</Text>
            <Text>Quantity: {item.quantity}</Text>
            <Text>Price: ₱{item.price}</Text>

     <View style={styles.buttonContainer}>
  <TouchableOpacity
    style={styles.updateButton}
    onPress={() => editProduct(item)}
  >
    <Text style={styles.buttonText}>Update</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.deleteButton}
    onPress={() => deleteProduct(item.id)}
  >
    <Text style={styles.buttonText}>Delete</Text>
  </TouchableOpacity>
</View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
buttonContainer: {
  flexDirection: "row",
  gap: 10,
  marginTop: 10,
},
updateButton: {
  flex: 1,
  backgroundColor: "orange",
  padding: 10,
  borderRadius: 8,
  alignItems: "center",
},
deleteButton: {
  flex: 1,
  backgroundColor: "#EF4444",
  padding: 10,
  borderRadius: 8,
  alignItems: "center",
},
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },

  addButton: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
  },

  product: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});