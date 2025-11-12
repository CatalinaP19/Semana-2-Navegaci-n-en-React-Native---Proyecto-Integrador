import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { orders } from '../../data/userData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<ProfileStackParamList, 'Orders'>;

export default function OrdersScreen({ navigation }: Props) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700';
      case 'shipped':
        return 'bg-blue-100 text-blue-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'checkmark-circle';
      case 'shipped':
        return 'car';
      case 'pending':
        return 'time';
      case 'cancelled':
        return 'close-circle';
      default:
        return 'information-circle';
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity className="bg-white rounded-lg p-4 mb-3 shadow-sm">
            <View className="flex-row justify-between items-start mb-3">
              <View>
                <Text className="font-bold text-lg">{item.id}</Text>
                <Text className="text-gray-500 text-sm">{formatDate(item.date)}</Text>
              </View>
              
              <View className={`px-3 py-1 rounded-full ${getStatusColor(item.status)}`}>
                <View className="flex-row items-center">
                  <Ionicons
                    name={getStatusIcon(item.status) as any}
                    size={14}
                    color={getStatusColor(item.status).includes('green') ? '#047857' : 
                           getStatusColor(item.status).includes('blue') ? '#1d4ed8' : 
                           getStatusColor(item.status).includes('yellow') ? '#b45309' : '#dc2626'}
                  />
                  <Text className={`ml-1 text-xs font-semibold capitalize ${getStatusColor(item.status).split(' ')[1]}`}>
                    {item.status}
                  </Text>
                </View>
              </View>
            </View>

            <View className="h-px bg-gray-200 my-3" />

            <View className="flex-row justify-between items-center">
              <Text className="text-gray-600">Total Amount</Text>
              <Text className="font-bold text-lg text-primary">
                {formatCurrency(item.total)}
              </Text>
            </View>

            <TouchableOpacity className="mt-3 bg-blue-50 py-2 rounded-lg items-center">
              <Text className="text-primary font-semibold">View Details</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View className="items-center justify-center py-20">
            <Ionicons name="receipt-outline" size={80} color="#d1d5db" />
            <Text className="text-gray-500 text-lg mt-4">No orders yet</Text>
          </View>
        }
      />
    </View>
  );
}