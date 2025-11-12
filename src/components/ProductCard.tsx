import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../types';
import { formatCurrency } from '../utils/formatters';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  onAddToCart: () => void;
}

export default function ProductCard({ product, onPress, onAddToCart }: ProductCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-xl shadow-md m-2 overflow-hidden"
      style={{ width: 170 }}
    >
      <Image
        source={{ uri: product.image }}
        className="w-full h-40"
        resizeMode="cover"
      />
      
      {!product.inStock && (
        <View className="absolute top-2 right-2 bg-red-500 px-2 py-1 rounded">
          <Text className="text-white text-xs font-bold">Out of Stock</Text>
        </View>
      )}

      <View className="p-3">
        <Text className="font-bold text-base mb-1" numberOfLines={2}>
          {product.name}
        </Text>
        
        <View className="flex-row items-center mb-2">
          <Ionicons name="star" size={14} color="#f59e0b" />
          <Text className="text-xs text-gray-600 ml-1">
            {product.rating} ({product.reviews})
          </Text>
        </View>

        <View className="flex-row justify-between items-center">
          <Text className="text-lg font-bold text-primary">
            {formatCurrency(product.price)}
          </Text>
          
          <TouchableOpacity
            onPress={onAddToCart}
            disabled={!product.inStock}
            className={`p-2 rounded-full ${
              product.inStock ? 'bg-primary' : 'bg-gray-300'
            }`}
          >
            <Ionicons name="cart" size={18} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}