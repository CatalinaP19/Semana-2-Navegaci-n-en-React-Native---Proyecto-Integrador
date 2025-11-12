import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../navigation/types';
import { reviews } from '../../data/reviews';
import ReviewCard from '../../components/ReviewCard';

type Props = NativeStackScreenProps<HomeStackParamList, 'Reviews'>;

export default function ReviewsScreen({ route }: Props) {
  const { productId } = route.params;
  const productReviews = reviews.filter((r) => r.productId === productId);

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={productReviews}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => <ReviewCard review={item} />}
        ListEmptyComponent={
          <View className="items-center justify-center py-20">
            <Text className="text-gray-500 text-lg">No reviews yet</Text>
            <Text className="text-gray-400 text-sm mt-2">
              Be the first to review this product!
            </Text>
          </View>
        }
      />
    </View>
  );
}