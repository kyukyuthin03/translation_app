import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet } from "react-native";
import { db } from "../firebaseConfig";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";

export default function HistoryScreen() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      const querySnapshot = await getDocs(collection(db, "translations"));
      const historyData = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setHistory(historyData);
      setLoading(false);
    }

    fetchHistory();
  }, []);

  // Function to handle item deletion
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "translations", id)); // Delete the document from Firestore
      setHistory(history.filter((item) => item.id !== id)); // Remove item from UI state
    } catch (error) {
      console.error("Error deleting translation:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Translation History</Text>
      {loading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.text}>Original: {item.original}</Text>
              <Text style={styles.text}>Translated: {item.translated}</Text>

              {/* Custom Delete Button */}
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f4f4f4" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, marginTop: 20, textAlign: "center" },
  item: { padding: 10, borderBottomWidth: 1, marginBottom: 10, backgroundColor: "#fff", borderRadius: 8 },
  text: { fontSize: 16, marginBottom: 5, color: "#333" },

  // Custom Delete Button
  deleteButton: {
    backgroundColor: "#FF4D4D", // Red color for delete button
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    width: 100,
    height: 35
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
