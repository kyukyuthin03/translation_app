import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import RNPickerSelect from "react-native-picker-select"; // For dropdown

// Language options with improved structure
const languageOptions = [
  { label: "English", value: "en" },
  { label: "Spanish", value: "es" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Chinese", value: "zh" },
  { label: "Arabic", value: "ar" },
  { label: "Japanese", value: "ja" },
  { label: "Korean", value: "ko" },
];

export default function HomeScreen() {
  const [text, setText] = useState(""); // Text input
  const [fromLanguage, setFromLanguage] = useState("en"); // Default: English
  const [toLanguage, setToLanguage] = useState("es"); // Default: Spanish
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Language Translator</Text>
      <Text style={styles.content}>Student ID - 6631503063</Text>
      <Text style={styles.content}>Name - Kyu Kyu Thin</Text>

      {/* From Language Picker */}
      <Text style={styles.label}>From Language:</Text>
      <RNPickerSelect
        onValueChange={(value) => setFromLanguage(value)}
        value={fromLanguage}
        items={languageOptions}
        style={pickerStyles}
      />

      {/* To Language Picker */}
      <Text style={styles.label}>To Language:</Text>
      <RNPickerSelect
        onValueChange={(value) => setToLanguage(value)}
        value={toLanguage}
        items={languageOptions}
        style={pickerStyles}
      />

      {/* Text input for translation */}
      <Text style={styles.label}>Enter text to translate:</Text>
      <TextInput
        style={styles.input}
        placeholder="Type your text here"
        value={text}
        onChangeText={setText}
        multiline
        placeholderTextColor="#A0A0A0"
      />

      {/* Translate Button */}
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Translate", { text, fromLanguage, toLanguage })}>
        <Text style={styles.buttonText}>Translate</Text>
      </TouchableOpacity>

      {/* View History Button */}
      <TouchableOpacity style={[styles.button, styles.historyButton]} onPress={() => navigation.navigate("History")}>
        <Text style={styles.buttonText}>View Translation History</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F9FAFB", // Light gray background
  },
  content:{
    fontSize: 16,
  },
  title: {
    marginTop: 20,
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 30,
    color: "#4CAF50", // Green color
    textAlign: "center",
  },
  label: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  input: {
    width: "100%",
    height: 120,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 20,
    textAlignVertical: "top", // Align text to the top for multiline input
  },
  button: {
    backgroundColor: "#4CAF50",
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  historyButton: {
    backgroundColor: "#388E3C",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});

const pickerStyles = {
  inputIOS: {
    height: 60,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingLeft: 15,
    fontSize: 14,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  inputAndroid: {
    height: 60,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingLeft: 15,
    fontSize: 14,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  placeholder: {
    color: "#A0A0A0", // Lighter color for placeholder
  },
  iconContainer: {
    top: 12,
    right: 10,
  },
};
