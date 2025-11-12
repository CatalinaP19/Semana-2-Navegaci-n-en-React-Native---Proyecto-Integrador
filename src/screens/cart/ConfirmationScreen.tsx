import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CartStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { CommonActions } from '@react-navigation/native';

type Props = NativeStackScreenProps<CartStackParamList, 'Confirmation'>;

export default function ConfirmationScreen({ route, navigation }: Props) {
  const { orderId } = route.params;

  const handleContinueShopping = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Cart' }],
      })
    );
    navigation.navigate('Cart');
  };

  return (
    <View className="flex-1 bg-gray-50 items-center justify-center px-6">
      {/* Success Icon */}
      <View className="bg-green-100 rounded-full p-6 mb-6">
        <Ionicons name="checkmark-circle" size={80} color="#10b981" />
      </View>

      {/* Success Message */}
      <Text className="text-3xl font-bold text-gray-800 mb-2 text-center">
        Order Confirmed!
      </Text>
      
      <Text className="text-gray-600 text-center mb-6">
        Your order has been placed successfully
      </Text>

      {/* Order ID */}
      <View className="bg-white rounded-lg p-5 w-full mb-6 shadow-sm">
        <Text className="text-gray-600 text-center mb-2">Order ID</Text>
        <Text className="text-2xl font-bold text-primary text-center">
          {orderId}
        </Text>
      </View>

      {/* Info Box */}
      <View className="bg-blue-50 rounded-lg p-4 w-full mb-8">
        <View className="flex-row items-start">
          <Ionicons name="information-circle" size={24} color="#3b82f6" />
          <View className="flex-1 ml-3">
            <Text className="text-gray-700 leading-5">
              You will receive an email confirmation shortly with your order details and tracking information.
            </Text>
          </View>
        </View>
      </View>

      {/* Buttons */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Cart')}
        className="bg-primary py-4 rounded-xl w-full items-center mb-3"
      >
        <Text className="text-white font-bold text-lg">View Order Details</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleContinueShopping}
        className="bg-white border-2 border-primary py-4 rounded-xl w-full items-center"
      >
        <Text className="text-primary font-bold text-lg">Continue Shopping</Text>
      </TouchableOpacity>
    </View>
  );
}