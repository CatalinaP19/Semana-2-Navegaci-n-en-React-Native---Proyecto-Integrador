import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { userData } from '../../data/userData';

type Props = NativeStackScreenProps<ProfileStackParamList, 'Profile'>;

export default function ProfileScreen({ navigation }: Props) {
  const menuItems = [
    {
      icon: 'person-outline',
      title: 'Edit Profile',
      subtitle: 'Update your personal information',
      onPress: () => navigation.navigate('EditProfile'),
    },
    {
      icon: 'receipt-outline',
      title: 'My Orders',
      subtitle: 'View your order history',
      onPress: () => navigation.navigate('Orders'),
    },
    {
      icon: 'settings-outline',
      title: 'Settings',
      subtitle: 'App preferences and notifications',
      onPress: () => navigation.navigate('Settings'),
    },
    {
      icon: 'help-circle-outline',
      title: 'Help & Support',
      subtitle: 'Get help with your orders',
      onPress: () => {},
    },
    {
      icon: 'document-text-outline',
      title: 'Terms & Conditions',
      subtitle: 'Read our terms and policies',
      onPress: () => {},
    },
  ];

  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* Profile Header */}
      <View className="bg-primary p-6 items-center">
        <Image
          source={{ uri: userData.avatar }}
          className="w-24 h-24 rounded-full mb-3"
        />
        <Text className="text-white font-bold text-xl">{userData.name}</Text>
        <Text className="text-blue-100">{userData.email}</Text>
      </View>

      {/* Stats */}
      <View className="flex-row bg-white mx-4 -mt-6 rounded-xl shadow-sm p-4 mb-4">
        <View className="flex-1 items-center border-r border-gray-200">
          <Text className="text-2xl font-bold text-primary">12</Text>
          <Text className="text-gray-600 text-xs">Orders</Text>
        </View>
        <View className="flex-1 items-center border-r border-gray-200">
          <Text className="text-2xl font-bold text-primary">3</Text>
          <Text className="text-gray-600 text-xs">Wishlist</Text>
        </View>
        <View className="flex-1 items-center">
          <Text className="text-2xl font-bold text-primary">8</Text>
          <Text className="text-gray-600 text-xs">Reviews</Text>
        </View>
      </View>

      {/* Menu Items */}
      <View className="p-4">
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={item.onPress}
            className="bg-white rounded-lg p-4 mb-3 flex-row items-center shadow-sm"
          >
            <View className="bg-blue-50 p-3 rounded-full">
              <Ionicons name={item.icon as any} size={24} color="#3b82f6" />
            </View>
            
            <View className="flex-1 ml-4">
              <Text className="font-semibold text-base">{item.title}</Text>
              <Text className="text-gray-500 text-sm mt-1">{item.subtitle}</Text>
            </View>
            
            <Ionicons name="chevron-forward" size={24} color="#9ca3af" />
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout Button */}
      <TouchableOpacity className="bg-white rounded-lg p-4 mx-4 mb-6 flex-row items-center justify-center shadow-sm">
        <Ionicons name="log-out-outline" size={24} color="#ef4444" />
        <Text className="text-red-500 font-bold text-base ml-2">Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}