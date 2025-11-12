import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CartStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatters';

type Props = NativeStackScreenProps<CartStackParamList, 'Payment'>;

export default function PaymentScreen({ navigation }: Props) {
  const { getTotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'cash'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const handlePlaceOrder = () => {
    if (paymentMethod === 'card') {
      if (!cardNumber || !cardHolder || !expiryDate || !cvv) {
        Alert.alert('Error', 'Please fill in all card details');
        return;
      }
    }

    // Generate order ID
    const orderId = `ORD-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    
    // Clear cart and navigate to confirmation
    clearCart();
    navigation.navigate('Confirmation', { orderId });
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-5">
        <Text className="text-2xl font-bold mb-6">Payment Method</Text>

        {/* Payment Method Selection */}
        <View className="mb-6">
          <TouchableOpacity
            onPress={() => setPaymentMethod('card')}
            className={`flex-row items-center p-4 rounded-lg mb-3 ${
              paymentMethod === 'card' ? 'bg-blue-50 border-2 border-primary' : 'bg-white border border-gray-200'
            }`}
          >
            <Ionicons
              name={paymentMethod === 'card' ? 'radio-button-on' : 'radio-button-off'}
              size={24}
              color={paymentMethod === 'card' ? '#3b82f6' : '#9ca3af'}
            />
            <Ionicons name="card-outline" size={24} color="#3b82f6" style={{ marginLeft: 12 }} />
            <Text className="ml-3 font-semibold">Credit/Debit Card</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setPaymentMethod('paypal')}
            className={`flex-row items-center p-4 rounded-lg mb-3 ${
              paymentMethod === 'paypal' ? 'bg-blue-50 border-2 border-primary' : 'bg-white border border-gray-200'
            }`}
          >
            <Ionicons
              name={paymentMethod === 'paypal' ? 'radio-button-on' : 'radio-button-off'}
              size={24}
              color={paymentMethod === 'paypal' ? '#3b82f6' : '#9ca3af'}
            />
            <Ionicons name="logo-paypal" size={24} color="#0070ba" style={{ marginLeft: 12 }} />
            <Text className="ml-3 font-semibold">PayPal</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setPaymentMethod('cash')}
            className={`flex-row items-center p-4 rounded-lg ${
              paymentMethod === 'cash' ? 'bg-blue-50 border-2 border-primary' : 'bg-white border border-gray-200'
            }`}
          >
            <Ionicons
              name={paymentMethod === 'cash' ? 'radio-button-on' : 'radio-button-off'}
              size={24}
              color={paymentMethod === 'cash' ? '#3b82f6' : '#9ca3af'}
            />
            <Ionicons name="cash-outline" size={24} color="#10b981" style={{ marginLeft: 12 }} />
            <Text className="ml-3 font-semibold">Cash on Delivery</Text>
          </TouchableOpacity>
        </View>

        {/* Card Details Form */}
        {paymentMethod === 'card' && (
          <View className="mb-6">
            <Text className="text-lg font-bold mb-4">Card Details</Text>

            <View className="mb-4">
              <Text className="text-gray-700 font-semibold mb-2">Card Number</Text>
              <TextInput
                className="bg-white p-4 rounded-lg border border-gray-200"
                placeholder="1234 5678 9012 3456"
                keyboardType="numeric"
                maxLength={19}
                value={cardNumber}
                onChangeText={setCardNumber}
              />
            </View>

            <View className="mb-4">
              <Text className="text-gray-700 font-semibold mb-2">Card Holder Name</Text>
              <TextInput
                className="bg-white p-4 rounded-lg border border-gray-200"
                placeholder="John Doe"
                value={cardHolder}
                onChangeText={setCardHolder}
              />
            </View>

            <View className="flex-row mb-4">
              <View className="flex-1 mr-2">
                <Text className="text-gray-700 font-semibold mb-2">Expiry Date</Text>
                <TextInput
                  className="bg-white p-4 rounded-lg border border-gray-200"
                  placeholder="MM/YY"
                  maxLength={5}
                  value={expiryDate}
                  onChangeText={setExpiryDate}
                />
              </View>

              <View className="flex-1 ml-2">
                <Text className="text-gray-700 font-semibold mb-2">CVV</Text>
                <TextInput
                  className="bg-white p-4 rounded-lg border border-gray-200"
                  placeholder="123"
                  keyboardType="numeric"
                  maxLength={3}
                  secureTextEntry
                  value={cvv}
                  onChangeText={setCvv}
                />
              </View>
            </View>
          </View>
        )}

        {/* Order Summary */}
        <View className="bg-white rounded-lg p-5 mb-6">
          <Text className="text-lg font-bold mb-4">Order Summary</Text>
          
          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-600">Subtotal</Text>
            <Text className="font-semibold">{formatCurrency(getTotal())}</Text>
          </View>
          
          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-600">Shipping</Text>
            <Text className="font-semibold text-green-600">Free</Text>
          </View>
          
          <View className="h-px bg-gray-200 my-3" />
          
          <View className="flex-row justify-between">
            <Text className="text-lg font-bold">Total</Text>
            <Text className="text-lg font-bold text-primary">
              {formatCurrency(getTotal())}
            </Text>
          </View>
        </View>

        {/* Place Order Button */}
        <TouchableOpacity
          onPress={handlePlaceOrder}
          className="bg-primary py-4 rounded-xl items-center"
        >
          <Text className="text-white font-bold text-lg">Place Order</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}