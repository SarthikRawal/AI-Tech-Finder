import { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
  ActivityIndicator
} from 'react-native';
import { productSearchStyles } from '../styles';

const ProductSearch = ({ onSearch, setIsLoading, searchQuery, setSearchQuery, productCatalog }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_API_KEY}`;

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      Alert.alert('Input Required', 'Please enter a search query');
      return;
    }

    setIsProcessing(true);
    setIsLoading(true);

    try {
      const prompt = `
        You are an AI product recommendation expert. Analyze the following user query and recommend the most suitable products from the provided catalog.

        User Query: "${searchQuery}"

        Product Catalog:
        ${JSON.stringify(productCatalog.slice(0, 20), null, 2)} // Limit for API size

        Instructions:
        1. Analyze the user's intent and needs
        2. Match requirements with suitable products
        3. Provide exactly 3-5 recommendations
        4. Return response in this exact JSON format:
        {
          "recommendations": [
            {
              "product": "Product Name",
              "brand": "Brand Name",
              "price": price_number,
              "category": "Category",
              "description": "Original description",
              "matchReason": "Why this matches the user's query",
              "keyFeatures": ["feature1", "feature2"],
              "relevanceScore": score_out_of_10
            }
          ],
          "queryAnalysis": "Brief analysis of user needs"
        }
      `;

      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      const data = await response.json();

      if (data.candidates && data.candidates[0]) {
        const text = data.candidates[0].content.parts[0].text;

        try {
          // Extract JSON from response
          const jsonStart = text.indexOf('{');
          const jsonEnd = text.lastIndexOf('}') + 1;
          const jsonStr = text.slice(jsonStart, jsonEnd);
          const parsedResponse = JSON.parse(jsonStr);

          onSearch(parsedResponse);
        } catch (parseError) {
          console.error('JSON Parse Error:', parseError);
          Alert.alert('Error', 'Failed to parse AI response. Please try again.');
        }
      } else {
        Alert.alert('Error', 'No response from AI. Please try again.');
      }

    } catch (error) {
      console.error('API Error:', error);
      Alert.alert('Error', 'Failed to get recommendations. Please check your connection and try again.');
    } finally {
      setIsProcessing(false);
      setIsLoading(false);
    }
  };

  return (
    <View style={productSearchStyles.container}>
      <Text style={productSearchStyles.label}>What are you looking for?</Text>
      <TextInput
        style={productSearchStyles.input}
        placeholder="e.g., I need a lightweight device for pain relief under ₹5000"
        value={searchQuery}
        onChangeText={setSearchQuery}
        multiline
        numberOfLines={3}
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={[
          productSearchStyles.searchButton,
          isProcessing && productSearchStyles.disabledButton
        ]}
        onPress={handleSearch}
        disabled={isProcessing}
      >
        {isProcessing ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={productSearchStyles.searchButtonText}>Find Products</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default ProductSearch;
