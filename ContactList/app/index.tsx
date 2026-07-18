import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  FlatList, Alert,
} from "react-native";
import axios from "axios";
import { MaterialIcons } from "@expo/vector-icons";

export default function HomeScreen() {
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [contacts, setContacts] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
const [editingId, setEditingId] = useState<number | null>(null);

  const API_URL = "https://fibrinous-lewdly-amia.ngrok-free.dev/contacts_api";

  const loadContacts = async () => {
    try {
      const response = await axios.get(`${API_URL}/getContacts.php`);
      setContacts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addContact = async () => {
     // Validation
  if (!fullname || !phone || !email) {
    alert("Please fill in all fields.");
    return;
  }

  if (phone.length !== 11) {
    alert("Phone number must be exactly 11 digits.");
    return;
  }

  if (!email.includes("@")) {
    alert("Please enter a valid email address.");
    return;
  }
  try {
    const formData = new FormData();

    formData.append("fullname", fullname);
    formData.append("phone", phone);
    formData.append("email", email);

    await axios.post(
      `${API_URL}/insertContact.php`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    setFullname("");
    setPhone("");
    setEmail("");

    loadContacts();
  } catch (error) {
    console.log(error);
  }
};
    const editContact = (item: any) => {
  setFullname(item.fullname);
  setPhone(item.phone);
  setEmail(item.email);

  setEditingId(item.id);
  setIsEditing(true);
};

    const updateContact = async () => {
        //validation
        if (!fullname || !phone || !email) {
  alert("Please fill in all fields.");
  return;
}

if (phone.length !== 11) {
  alert("Phone number must be exactly 11 digits.");
  return;
}

if (!email.includes("@")) {
  alert("Please enter a valid email address.");
  return;
}
  try {
    const formData = new FormData();

    formData.append("id", editingId?.toString() || "");
    formData.append("fullname", fullname);
    formData.append("phone", phone);
    formData.append("email", email);

    await axios.post(
      `${API_URL}/updateContact.php`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    setFullname("");
    setPhone("");
    setEmail("");

    setEditingId(null);
    setIsEditing(false);

    loadContacts();
  } catch (error) {
    console.log(error);
  }
};

   const deleteContact = async (id: number) => {
  Alert.alert(
    "Delete Contact",
    "Are you sure you want to delete this contact?",
    [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            const formData = new FormData();

            formData.append("id", id.toString());

            await axios.post(
              `${API_URL}/deleteContact.php`,
              formData,
              {
                headers: {
                  "Content-Type": "multipart/form-data",
                },
              }
            );

            loadContacts();
          } catch (error) {
            console.log(error);
          }
        },
      },
    ]
  );
};

  useEffect(() => {
    loadContacts();
  }, []);

 return (
  <SafeAreaView style={styles.container}>
    <FlatList
      data={contacts}
      keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={
        <>
          <View style={styles.header}>
            <MaterialIcons
              name="contacts"
              size={36}
              color="#1565C0"
            />
            <Text style={styles.title}>Contact List</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              placeholder="Enter full name"
              style={styles.input}
              value={fullname}
              onChangeText={setFullname}
            />

            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              placeholder="Enter phone number"
              keyboardType="number-pad"
              maxLength={11}
              style={styles.input}
              value={phone}
              onChangeText={(text) =>
                setPhone(text.replace(/[^0-9]/g, ""))
              }
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              placeholder="Enter email"
              keyboardType="email-address"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />

            <TouchableOpacity
              style={styles.addButton}
              onPress={() => {
                if (isEditing) {
                  updateContact();
                } else {
                  addContact();
                }
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <MaterialIcons
                  name={isEditing ? "edit" : "person-add"}
                  size={22}
                  color="#fff"
                />

                <Text
                  style={[
                    styles.buttonText,
                    { marginLeft: 8 },
                  ]}
                >
                  {isEditing
                    ? "Update Contact"
                    : "Add Contact"}
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          <Text style={styles.subtitle}>Saved Contacts</Text>
        </>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <MaterialIcons
              name="account-circle"
              size={28}
              color="#1565C0"
            />
            <Text style={styles.name}>{item.fullname}</Text>
          </View>

          <View style={styles.infoRow}>
            <MaterialIcons
              name="call"
              size={20}
              color="#555"
            />
            <Text style={styles.info}>{item.phone}</Text>
          </View>

          <View style={styles.infoRow}>
            <MaterialIcons
              name="alternate-email"
              size={20}
              color="#555"
            />
            <Text style={styles.info}>{item.email}</Text>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.updateButton}
              onPress={() => editContact(item)}
            >
              <MaterialIcons
                name="edit"
                size={20}
                color="#fff"
              />
              <Text
                style={[
                  styles.buttonText,
                  { marginLeft: 5 },
                ]}
              >
                Update
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => deleteContact(item.id)}
            >
              <MaterialIcons
                name="delete"
                size={20}
                color="#fff"
              />
              <Text
                style={[
                  styles.buttonText,
                  { marginLeft: 5 },
                ]}
              >
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    />
  </SafeAreaView>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
  },

  title: {
  fontSize: 30,
  fontWeight: "bold",
  color: "#1565C0",
  marginLeft: 10,
},
  header: {
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  marginTop: 30,
  marginBottom: 20,
},

infoRow: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 8,
},

  form: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 15,
    elevation: 4,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
  },

  addButton: {
    backgroundColor: "#1565C0",
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  subtitle: {
    fontSize: 22,
    fontWeight: "bold",
    margin: 20,
    color: "#333",
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 18,
    borderRadius: 15,
    elevation: 4,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  info: {
    fontSize: 16,
    marginBottom: 5,
    color: "#555",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },

  updateButton: {
    flex: 1,
    backgroundColor: "#FB8C00",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginRight: 10,
  },

  deleteButton: {
    flex: 1,
    backgroundColor: "#E53935",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});