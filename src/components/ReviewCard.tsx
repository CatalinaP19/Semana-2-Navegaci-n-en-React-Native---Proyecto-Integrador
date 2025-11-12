import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Review } from '../types';
import { formatDate } from '../utils/formatters';

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <View className="bg-white rounded-lg shadow-sm p-4 mb-3">
      <View className="flex-row justify-between items-start mb-2">
        <Text className="font-bold text-base">{review.userName}</Text>
        <Text className="text-gray-500 text-xs">{formatDate(review.date)}</Text>
      </View>
      
      <View className="flex-row mb-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <Ionicons
            key={star}
            name={star <= review.rating ? 'star' : 'star-outline'}
            size={16}
            color="#f59e0b"
          />
        ))}
      </View>
      
      <Text className="text-gray-700">{review.comment}</Text>
    </View>
  );
}