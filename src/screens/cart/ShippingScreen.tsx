import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CartStackParamList } from '../../navigation/types';
import { ShippingInfo } from '../../types';

type Props = NativeStackScreenProps<CartStackParamList, 'Shipping'>;

export default function ShippingScreen({ navigation }: Props) {
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
  });

  const handleContinue = () => {
    // Validate fields
    if (!shippingInfo.fullName || !shippingInfo.address || !shippingInfo.city) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    navigation.navigate('Payment');
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-5">
        <Text className="text-2xl font-bold mb-6">Shipping Address</Text>

        <View className="mb-4">
          <Text className="text-gray-700 font-semibold mb-2">Full Name *</Text>
          <TextInput
            className="bg-white p-4 rounded-lg border border-gray-200"
            placeholder="John Doe"
            value={shippingInfo.fullName}
            onChangeText={(text) => setShippingInfo({ ...shippingInfo, fullName: text })}
          />
        </View>

        <View className="mb-4">
          <Text className="text-gray-700 font-semibold mb-2">Address *</Text>
          <TextInput
            className="bg-white p-4 rounded-lg border border-gray-200"
            placeholder="123 Main Street"
            value={shippingInfo.address}
            onChangeText={(text) => setShippingInfo({ ...shippingInfo, address: text })}
          />
        </View>

        <View className="flex-row mb-4">
          <View className="flex-1 mr-2">
            <Text className="text-gray-700 font-semibold mb-2">City *</Text>
            <TextInput
              className="bg-white p-4 rounded-lg border border-gray-200"
              placeholder="New York"
              value={shippingInfo.city}
              onChangeText={(text) => setShippingInfo({ ...shippingInfo, city: text })}
            />
          </View>

          <View className="flex-1 ml-2">
            <Text className="text-gray-700 font-semibold mb-2">State *</Text>
            <TextInput
              className="bg-white p-4 rounded-lg border border-gray-200"
              placeholder="NY"
              value={shippingInfo.state}
              onChangeText={(text) => setShippingInfo({ ...shippingInfo, state: text })}
            />
          </View>
        </View>

        <View className="mb-4">
          <Text className="text-gray-700 font-semibold mb-2">ZIP Code *</Text>
          <TextInput
            className="bg-white p-4 rounded-lg border border-gray-200"
            placeholder="10001"
            keyboardType="numeric"
            value={shippingInfo.zipCode}
            onChangeText={(text) => setShippingInfo({ ...shippingInfo, zipCode: text })}
          />
        </View>

        <View className="mb-6">
          <Text className="text-gray-700 font-semibold mb-2">Phone Number *</Text>
          <TextInput
            className="bg-white p-4 rounded-lg border border-gray-200"
            placeholder="+1 234 567 8900"
            keyboardType="phone-pad"
            value={shippingInfo.phone}
            onChangeText={(text) => setShippingInfo({ ...shippingInfo, phone: text })}
          />
        </View>

        <TouchableOpacity
          onPress={handleContinue}
          className="bg-primary py-4 rounded-xl items-center"
        >
          <Text className="text-white font-bold text-lg">Continue to Payment</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}