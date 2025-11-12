import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CartStackParamList } from '../../navigation/types';
import { useCart } from '../../context/CartContext';
import CartItem from '../../components/CartItem';
import { formatCurrency } from '../../utils/formatters';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<CartStackParamList, 'Cart'>;

export default function CartScreen({ navigation }: Props) {
  const { items, updateQuantity, removeFromCart, getTotal } = useCart();

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart first');
      return;
    }
    navigation.navigate('Shipping');
  };

  if (items.length === 0) {
    return (
      <View className="flex-1 bg-gray-50 items-center justify-center px-6">
        <Ionicons name="cart-outline" size={100} color="#d1d5db" />
        <Text className="text-2xl font-bold text-gray-800 mt-4">
          Your cart is empty
        </Text>
        <Text className="text-gray-500 text-center mt-2">
          Start shopping to add items to your cart
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onUpdateQuantity={(quantity) => updateQuantity(item.product.id, quantity)}
            onRemove={() => removeFromCart(item.product.id)}
          />
        )}
      />

      {/* Summary */}
      <View className="bg-white p-5 border-t border-gray-200">
        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-600">Subtotal</Text>
          <Text className="font-semibold">{formatCurrency(getTotal())}</Text>
        </View>
        
        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-600">Shipping</Text>
          <Text className="font-semibold">Free</Text>
        </View>
        
        <View className="h-px bg-gray-200 my-3" />
        
        <View className="flex-row justify-between mb-4">
          <Text className="text-lg font-bold">Total</Text>
          <Text className="text-lg font-bold text-primary">
            {formatCurrency(getTotal())}
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleCheckout}
          className="bg-primary py-4 rounded-xl items-center"
        >
          <Text className="text-white font-bold text-lg">
            Proceed to Checkout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}