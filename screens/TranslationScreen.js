import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, Button, StyleSheet, TouchableOpacity } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import RNPickerSelect from "react-native-picker-select"; // For dropdown
import { db } from "../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";

// Language options (expand as needed)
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

export default function TranslationScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { text, language } = route.params; // The "language" here will be the target language
  const [fromLanguage, setFromLanguage] = useState("en"); // Default from language (English)
  const [toLanguage, setToLanguage] = useState(language || "es"); // Default to language from params
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTranslation() {
      try {
        const response = await fetch(
          `https://api.mymemory.translated.net/get?q=${text}&langpair=${fromLanguage}|${toLanguage}`
        );
        const data = await response.json();
        const translated = data.responseData.translatedText;
        setTranslatedText(translated);

        // Save translation history to Firestore
        await addDoc(collection(db, "translations"), {
          original: text,
          translated,
          fromLanguage,
          toLanguage,
          timestamp: new Date(),
        });
      } catch (error) {
        console.error("Translation error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchTranslation();
  }, [text, fromLanguage, toLanguage]); // Re-run if languages or text change

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#4CAF50" />
      ) : (
        <>
          <Text style={styles.title}>From Language:</Text>
          <RNPickerSelect
            onValueChange={(value) => setFromLanguage(value)}
            value={fromLanguage}
            items={languageOptions}
            style={pickerStyles}
          />

          <Text style={styles.title}>To Language:</Text>
          <RNPickerSelect
            onValueChange={(value) => setToLanguage(value)}
            value={toLanguage}
            items={languageOptions}
            style={pickerStyles}
          />

          <Text style={styles.title}>Translated Text:</Text>
          <Text style={styles.text}>{translatedText}</Text>

          {/* Back to Home Button */}
          <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
            <Text style={styles.buttonText}>Back to Home</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const pickerStyles = {
  inputIOS: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingLeft: 15,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  inputAndroid: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingLeft: 15,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: "#fff",
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F1F1F1", // Soft background color
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#388E3C", // Green color
  },
  text: {
    fontSize: 18,
    marginVertical: 20,
    color: "#333", // Dark text color for better readability
    textAlign: "center",
    lineHeight: 24,
  },
  button: {
    backgroundColor: "#4CAF50",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 20,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});

