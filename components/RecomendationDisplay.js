import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import { Card } from 'react-native-paper';
import { recommendationStyles, globalStyles, colors } from '../styles';

const RecommendationDisplay = ({ recommendations, isLoading }) => {
  if (isLoading) {
    return (
      <View style={globalStyles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={globalStyles.loadingText}>Finding the perfect products for you...</Text>
      </View>
    );
  }

  if (!recommendations || !recommendations.recommendations) {
    return (
      <View style={globalStyles.placeholderContainer}>
        <Text style={globalStyles.placeholderText}>
          Enter a query above to get AI-powered product recommendations
        </Text>
      </View>
    );
  }

  const { recommendations: products, queryAnalysis } = recommendations;

  return (
    <View style={recommendationStyles.container}>
      {queryAnalysis && (
        <Card style={recommendationStyles.analysisCard}>
          <Text style={recommendationStyles.analysisTitle}>Query Analysis</Text>
          <Text style={recommendationStyles.analysisText}>{queryAnalysis}</Text>
        </Card>
      )}

      <Text style={recommendationStyles.resultsHeader}>
        Recommended Products ({products.length})
      </Text>

      {products.map((product, index) => (
        <Card key={index} style={recommendationStyles.productCard}>
          <View style={recommendationStyles.productHeader}>
            <View style={recommendationStyles.productTitleContainer}>
              <Text style={recommendationStyles.productName}>{product.product}</Text>
              <Text style={recommendationStyles.brandName}>{product.brand}</Text>
            </View>
            <View style={recommendationStyles.priceContainer}>
              <Text style={recommendationStyles.price}>₹{product.price.toLocaleString()}</Text>
              <View style={recommendationStyles.scoreContainer}>
                <Text style={recommendationStyles.score}>{product.relevanceScore}/10</Text>
              </View>
            </View>
          </View>

          <Text style={recommendationStyles.category}>{product.category}</Text>
          
          <Text style={recommendationStyles.description}>{product.description}</Text>

          <View style={recommendationStyles.matchSection}>
            <Text style={recommendationStyles.sectionTitle}>Why This Matches Your Needs:</Text>
            <Text style={recommendationStyles.matchReason}>{product.matchReason}</Text>
          </View>

          {product.keyFeatures && product.keyFeatures.length > 0 && (
            <View style={recommendationStyles.featuresSection}>
              <Text style={recommendationStyles.sectionTitle}>Key Features:</Text>
              {product.keyFeatures.map((feature, idx) => (
                <Text key={idx} style={recommendationStyles.feature}>• {feature}</Text>
              ))}
            </View>
          )}

        </Card>
      ))}
    </View>
  );
};

export default RecommendationDisplay;
