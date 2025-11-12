import React from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../navigation/types';
import { products } from '../../data/products';
import { categories } from '../../data/categories';
import ProductCard from '../../components/ProductCard';
import { useCart } from '../../context/CartContext';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { addToCart } = useCart();

  const featuredProducts = products.slice(0, 4);

  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* Hero Banner */}
      <View className="bg-primary p-6 rounded-b-3xl">
        <Text className="text-white text-2xl font-bold mb-2">
          Welcome to ShopApp! 🛍️
        </Text>
        <Text className="text-blue-100 text-base">
          Discover amazing products at great prices
        </Text>
      </View>

      {/* Categories */}
      <View className="px-4 py-6">
        <Text className="text-xl font-bold mb-4">Shop by Category</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              className="bg-white rounded-xl p-4 mr-3 items-center shadow-sm"
              style={{ width: 100 }}
            >
              <View
                className="w-12 h-12 rounded-full items-center justify-center mb-2"
                style={{ backgroundColor: category.color + '20' }}
              >
                <Ionicons name={category.icon as any} size={24} color={category.color} />
              </View>
              <Text className="text-xs text-center font-semibold">
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Featured Products */}
      <View className="px-4 pb-6">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-bold">Featured Products</Text>
          <TouchableOpacity>
            <Text className="text-primary font-semibold">See All</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={featuredProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { product: item })}
              onAddToCart={() => addToCart(item)}
            />
          )}
        />
      </View>

      {/* All Products */}
      <View className="px-4 pb-6">
        <Text className="text-xl font-bold mb-4">All Products</Text>
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { product: item })}
              onAddToCart={() => addToCart(item)}
            />
          )}
        />
      </View>
    </ScrollView>
  );
}