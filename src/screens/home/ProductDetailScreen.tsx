import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatters';
import { reviews } from '../../data/reviews';

type Props = NativeStackScreenProps<HomeStackParamList, 'ProductDetail'>;

export default function ProductDetailScreen({ route, navigation }: Props) {
  const { product } = route.params;
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const productReviews = reviews.filter((r) => r.productId === product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    Alert.alert('Success', `${quantity} item(s) added to cart!`);
  };

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Product Image */}
      <Image
        source={{ uri: product.image }}
        className="w-full h-96"
        resizeMode="cover"
      />

      <View className="p-5">
        {/* Product Name */}
        <Text className="text-2xl font-bold mb-2">{product.name}</Text>

        {/* Rating */}
        <View className="flex-row items-center mb-4">
          <View className="flex-row mr-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons
                key={star}
                name={star <= Math.floor(product.rating) ? 'star' : 'star-outline'}
                size={18}
                color="#f59e0b"
              />
            ))}
          </View>
          <Text className="text-gray-600">
            {product.rating} ({product.reviews} reviews)
          </Text>
        </View>

        {/* Price */}
        <Text className="text-3xl font-bold text-primary mb-4">
          {formatCurrency(product.price)}
        </Text>

        {/* Stock Status */}
        <View className="flex-row items-center mb-4">
          <Ionicons
            name={product.inStock ? 'checkmark-circle' : 'close-circle'}
            size={20}
            color={product.inStock ? '#10b981' : '#ef4444'}
          />
          <Text className={`ml-2 font-semibold ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </Text>
        </View>

        {/* Description */}
        <Text className="text-base text-gray-700 mb-6 leading-6">
          {product.description}
        </Text>

        {/* Quantity Selector */}
        <View className="mb-6">
          <Text className="text-lg font-bold mb-3">Quantity</Text>
          <View className="flex-row items-center bg-gray-100 rounded-lg self-start">
            <TouchableOpacity
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-3"
            >
              <Ionicons name="remove" size={24} color="#666" />
            </TouchableOpacity>
            
            <Text className="px-6 text-lg font-bold">{quantity}</Text>
            
            <TouchableOpacity
              onPress={() => setQuantity(quantity + 1)}
              className="p-3"
            >
              <Ionicons name="add" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Reviews Section */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-bold">Customer Reviews</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Reviews', { productId: product.id })}>
              <Text className="text-primary font-semibold">See All</Text>
            </TouchableOpacity>
          </View>
          
          {productReviews.length > 0 ? (
            <View className="bg-gray-50 rounded-lg p-4">
              <View className="flex-row items-center mb-2">
                <Text className="font-bold mr-2">{productReviews[0].userName}</Text>
                <View className="flex-row">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Ionicons
                      key={star}
                      name={star <= productReviews[0].rating ? 'star' : 'star-outline'}
                      size={14}
                      color="#f59e0b"
                    />
                  ))}
                </View>
              </View>
              <Text className="text-gray-700">{productReviews[0].comment}</Text>
            </View>
          ) : (
            <Text className="text-gray-500">No reviews yet</Text>
          )}
        </View>

        {/* Add to Cart Button */}
        <TouchableOpacity
          onPress={handleAddToCart}
          disabled={!product.inStock}
          className={`${
            product.inStock ? 'bg-primary' : 'bg-gray-300'
          } py-4 rounded-xl flex-row items-center justify-center`}
        >
          <Ionicons name="cart" size={24} color="white" />
          <Text className="text-white font-bold text-lg ml-2">
            Add to Cart
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}