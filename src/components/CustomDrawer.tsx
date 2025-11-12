import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView, DrawerItemList, DrawerContentComponentProps } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { userData } from '../data/userData';

export default function CustomDrawer(props: DrawerContentComponentProps) {
  return (
    <DrawerContentScrollView {...props} className="bg-gray-50">
      <View className="p-5 bg-primary items-center border-b border-gray-200">
        <Image
          source={{ uri: userData.avatar }}
          className="w-20 h-20 rounded-full mb-3"
        />
        <Text className="text-white font-bold text-lg">{userData.name}</Text>
        <Text className="text-blue-100 text-sm">{userData.email}</Text>
      </View>
      
      <View className="py-3">
        <DrawerItemList {...props} />
      </View>
      
      <View className="p-5 border-t border-gray-200">
        <TouchableOpacity className="flex-row items-center py-3">
          <Ionicons name="settings-outline" size={22} color="#666" />
          <Text className="ml-3 text-gray-700 text-base">Settings</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="flex-row items-center py-3">
          <Ionicons name="help-circle-outline" size={22} color="#666" />
          <Text className="ml-3 text-gray-700 text-base">Help & Support</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="flex-row items-center py-3">
          <Ionicons name="log-out-outline" size={22} color="#ef4444" />
          <Text className="ml-3 text-red-500 text-base">Logout</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
}