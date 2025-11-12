import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartItem as CartItemType } from '../types';
import { formatCurrency } from '../utils/formatters';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <View className="bg-white rounded-lg shadow-sm p-4 mb-3 flex-row">
      <Image
        source={{ uri: item.product.image }}
        className="w-20 h-20 rounded-lg"
        resizeMode="cover"
      />
      
      <View className="flex-1 ml-3">
        <Text className="font-bold text-base mb-1" numberOfLines={2}>
          {item.product.name}
        </Text>
        
        <Text className="text-primary font-bold text-lg mb-2">
          {formatCurrency(item.product.price)}
        </Text>
        
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center bg-gray-100 rounded-lg">
            <TouchableOpacity
              onPress={() => onUpdateQuantity(item.quantity - 1)}
              className="p-2"
            >
              <Ionicons name="remove" size={18} color="#666" />
            </TouchableOpacity>
            
            <Text className="px-3 font-bold">{item.quantity}</Text>
            
            <TouchableOpacity
              onPress={() => onUpdateQuantity(item.quantity + 1)}
              className="p-2"
            >
              <Ionicons name="add" size={18} color="#666" />
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity onPress={onRemove} className="p-2">
            <Ionicons name="trash-outline" size={20} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}