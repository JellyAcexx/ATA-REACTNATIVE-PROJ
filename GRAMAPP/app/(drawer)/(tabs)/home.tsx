import { View, Text, FlatList, StyleSheet } from "react-native";

import StoryCard from "../../../components/StoryCard";
import { stories } from "../../../data/stories";
import { posts } from "../../../data/posts";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <>
          <Text style={styles.title}>Stories</Text>

          <FlatList
            data={stories}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <StoryCard username={item.username} />
            )}
          />
        </>
      }
      renderItem={({ item }) => (
        <View style={styles.post}>

          <Text style={styles.username}>
            {item.username}
          </Text>

          <View style={styles.imagePlaceholder}>
            <Text>Post Image</Text>
          </View>

          <View style={styles.iconContainer}>
  <Ionicons name="heart-outline" size={28} color="black" />

  <Ionicons
    name="chatbubble-outline"
    size={28}
    color="black"
    style={styles.icon}
  />

  <Ionicons
    name="paper-plane-outline"
    size={28}
    color="black"
    style={styles.icon}
  />

  <View style={{ flex: 1 }} />

  <Ionicons
    name="bookmark-outline"
    size={28}
    color="black"
  />
</View>

          <Text style={styles.likes}>
            {item.likes} likes
          </Text>

          <Text>
            <Text style={{ fontWeight: "bold" }}>
              {item.username}
            </Text>{" "}
            {item.caption}
          </Text>

          <Text style={styles.time}>
            {item.time}
          </Text>

        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({

  title: {
    fontSize: 22,
    fontWeight: "bold",
    margin: 15,
  },

  post: {
    marginTop: 20,
    paddingHorizontal: 15,
  },

  username: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 10,
  },

  imagePlaceholder: {
    height: 250,
    backgroundColor: "#DDD",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },

  iconContainer: {
  flexDirection: "row",
  alignItems: "center",
  marginTop: 10,
},

icon: {
  marginLeft: 15,
},

  likes: {
    fontWeight: "bold",
    marginTop: 10,
  },

  time: {
    color: "gray",
    marginTop: 5,
    marginBottom: 20,
  },

});