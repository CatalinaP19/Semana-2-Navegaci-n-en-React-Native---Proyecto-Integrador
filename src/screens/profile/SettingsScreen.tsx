import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<ProfileStackParamList, 'Settings'>;

export default function SettingsScreen({ navigation }: Props) {
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promotions, setPromotions] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    value, 
    onValueChange,
    showArrow = false,
    onPress 
  }: {
    icon: string;
    title: string;
    subtitle?: string;
    value?: boolean;
    onValueChange?: (value: boolean) => void;
    showArrow?: boolean;
    onPress?: () => void;
  }) => (
    <TouchableOpacity
      onPress={onPress}
      disabled={!showArrow && !onPress}
      className="bg-white rounded-lg p-4 mb-3 flex-row items-center shadow-sm"
    >
      <View className="bg-blue-50 p-3 rounded-full">
        <Ionicons name={icon as any} size={24} color="#3b82f6" />
      </View>
      
      <View className="flex-1 ml-4">
        <Text className="font-semibold text-base">{title}</Text>
        {subtitle && (
          <Text className="text-gray-500 text-sm mt-1">{subtitle}</Text>
        )}
      </View>
      
      {value !== undefined && onValueChange && (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#d1d5db', true: '#93c5fd' }}
          thumbColor={value ? '#3b82f6' : '#f3f4f6'}
        />
      )}
      
      {showArrow && (
        <Ionicons name="chevron-forward" size={24} color="#9ca3af" />
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-4">
        {/* Notifications Section */}
        <Text className="text-lg font-bold mb-3 px-2">Notifications</Text>
        
        <SettingItem
          icon="notifications-outline"
          title="Push Notifications"
          subtitle="Receive push notifications"
          value={notifications}
          onValueChange={setNotifications}
        />
        
        <SettingItem
          icon="mail-outline"
          title="Email Updates"
          subtitle="Get updates via email"
          value={emailUpdates}
          onValueChange={setEmailUpdates}
        />
        
        <SettingItem
          icon="cart-outline"
          title="Order Updates"
          subtitle="Notifications about your orders"
          value={orderUpdates}
          onValueChange={setOrderUpdates}
        />
        
        <SettingItem
          icon="pricetag-outline"
          title="Promotions & Offers"
          subtitle="Receive promotional emails"
          value={promotions}
          onValueChange={setPromotions}
        />

        {/* Appearance Section */}
        <Text className="text-lg font-bold mb-3 mt-6 px-2">Appearance</Text>
        
        <SettingItem
          icon="moon-outline"
          title="Dark Mode"
          subtitle="Enable dark theme"
          value={darkMode}
          onValueChange={setDarkMode}
        />

        {/* Account Section */}
        <Text className="text-lg font-bold mb-3 mt-6 px-2">Account</Text>
        
        <SettingItem
          icon="key-outline"
          title="Change Password"
          subtitle="Update your password"
          showArrow
          onPress={() => {}}
        />
        
        <SettingItem
          icon="language-outline"
          title="Language"
          subtitle="English"
          showArrow
          onPress={() => {}}
        />
        
        <SettingItem
          icon="card-outline"
          title="Payment Methods"
          subtitle="Manage payment methods"
          showArrow
          onPress={() => {}}
        />
        
        <SettingItem
          icon="location-outline"
          title="Saved Addresses"
          subtitle="Manage delivery addresses"
          showArrow
          onPress={() => {}}
        />

        {/* Privacy Section */}
        <Text className="text-lg font-bold mb-3 mt-6 px-2">Privacy & Security</Text>
        
        <SettingItem
          icon="shield-checkmark-outline"
          title="Privacy Policy"
          showArrow
          onPress={() => {}}
        />
        
        <SettingItem
          icon="document-text-outline"
          title="Terms of Service"
          showArrow
          onPress={() => {}}
        />
        
        <SettingItem
          icon="lock-closed-outline"
          title="Data & Privacy"
          subtitle="Control your data"
          showArrow
          onPress={() => {}}
        />

        {/* Support Section */}
        <Text className="text-lg font-bold mb-3 mt-6 px-2">Support</Text>
        
        <SettingItem
          icon="help-circle-outline"
          title="Help Center"
          showArrow
          onPress={() => {}}
        />
        
        <SettingItem
          icon="chatbubble-outline"
          title="Contact Support"
          subtitle="Get help from our team"
          showArrow
          onPress={() => {}}
        />
        
        <SettingItem
          icon="star-outline"
          title="Rate Our App"
          subtitle="Share your feedback"
          showArrow
          onPress={() => {}}
        />

        {/* App Info */}
        <View className="bg-white rounded-lg p-4 mb-6 mt-6 items-center shadow-sm">
          <Text className="text-gray-500 text-sm mb-1">ShopApp</Text>
          <Text className="text-gray-400 text-xs">Version 1.0.0</Text>
        </View>

        {/* Delete Account */}
        <TouchableOpacity className="bg-red-50 rounded-lg p-4 mb-6 items-center">
          <Text className="text-red-600 font-bold">Delete Account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}