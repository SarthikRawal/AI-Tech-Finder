import React, { useState } from 'react';
import { 
  Text, 
  SafeAreaView, 
  View, 
  ScrollView,
  StatusBar 
} from 'react-native';
import { Card } from 'react-native-paper';
import ProductSearch from './components/ProductSearch';
import RecommendationDisplay from './components/RecomendationDisplay';
import { PRODUCT_CATALOG } from './data/productCatalog';
import { globalStyles, appStyles, colors } from './styles';

export default function App() {
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <SafeAreaView style={globalStyles.container}>
        <ScrollView style={globalStyles.scrollView}>
          <View style={appStyles.header}>
            <Text style={appStyles.title}>Smart Tech Finder</Text>
            <Text style={appStyles.subtitle}>
              Discover the perfect tech products for your needs
            </Text>
          </View>
          
          <Card style={appStyles.searchCard}>
            <ProductSearch
              onSearch={setRecommendations}
              setIsLoading={setIsLoading}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              productCatalog={PRODUCT_CATALOG}
            />
          </Card>

          <RecommendationDisplay
            recommendations={recommendations}
            isLoading={isLoading}
            searchQuery={searchQuery}
          />
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
