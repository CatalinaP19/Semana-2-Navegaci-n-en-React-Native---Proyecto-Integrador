import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { RootDrawerParamList } from '../../navigation/types';
import { products } from '../../data/products';
import ProductCard from '../../components/ProductCard';
import { useCart } from '../../context/CartContext';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../navigation/types';

type Props = DrawerScreenProps<RootDrawerParamList, 'Electronics' | 'Clothing' | 'Books' | 'Sports' | 'HomeGarden'>;

export default function CategoryScreen({ route, navigation }: Props) {
  const { addToCart } = useCart();
  
  // Get category from route params
  const category = route.params?.category || route.name.replace('HomeGarden', 'Home & Garden');
  
  // Filter products by category
  const categoryProducts = products.filter(
    (product) => product.category === category
  );

  const handleProductPress = (product: any) => {
    // Navigate to HomeTab -> ProductDetail
    navigation.navigate('MainTabs', {
      screen: 'HomeTab',
      params: {
        screen: 'ProductDetail',
        params: { product },
      },
    });
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-primary p-6">
        <Text className="text-white text-2xl font-bold">{category}</Text>
        <Text className="text-blue-100 mt-1">
          {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}
        </Text>
      </View>

      {/* Products List */}
      {categoryProducts.length > 0 ? (
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={{ padding: 16 }}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => handleProductPress(item)}
              onAddToCart={() => addToCart(item)}
            />
          )}
        />
      ) : (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-gray-400 text-6xl mb-4">📦</Text>
          <Text className="text-xl font-bold text-gray-700 mb-2">
            No products found
          </Text>
          <Text className="text-gray-500 text-center">
            We're working on adding products to this category. Check back soon!
          </Text>
        </View>
      )}
    </View>
  );
}