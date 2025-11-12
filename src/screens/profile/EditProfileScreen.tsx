import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { userData } from '../../data/userData';

type Props = NativeStackScreenProps<ProfileStackParamList, 'EditProfile'>;

export default function EditProfileScreen({ navigation }: Props) {
  const [name, setName] = useState(userData.name);
  const [email, setEmail] = useState(userData.email);
  const [phone, setPhone] = useState(userData.phone);
  const [address, setAddress] = useState(userData.address.street);
  const [city, setCity] = useState(userData.address.city);

  const handleSave = () => {
    Alert.alert('Success', 'Profile updated successfully!', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-5">
        {/* Avatar */}
        <View className="items-center mb-6">
          <Image
            source={{ uri: userData.avatar }}
            className="w-24 h-24 rounded-full mb-3"
          />
          <TouchableOpacity className="bg-primary px-4 py-2 rounded-lg">
            <Text className="text-white font-semibold">Change Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Form Fields */}
        <View className="mb-4">
          <Text className="text-gray-700 font-semibold mb-2">Full Name</Text>
          <TextInput
            className="bg-white p-4 rounded-lg border border-gray-200"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View className="mb-4">
          <Text className="text-gray-700 font-semibold mb-2">Email</Text>
          <TextInput
            className="bg-white p-4 rounded-lg border border-gray-200"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>

        <View className="mb-4">
          <Text className="text-gray-700 font-semibold mb-2">Phone</Text>
          <TextInput
            className="bg-white p-4 rounded-lg border border-gray-200"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View className="mb-4">
          <Text className="text-gray-700 font-semibold mb-2">Address</Text>
          <TextInput
            className="bg-white p-4 rounded-lg border border-gray-200"
            value={address}
            onChangeText={setAddress}
          />
        </View>

        <View className="mb-6">
          <Text className="text-gray-700 font-semibold mb-2">City</Text>
          <TextInput
            className="bg-white p-4 rounded-lg border border-gray-200"
            value={city}
            onChangeText={setCity}
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity
          onPress={handleSave}
          className="bg-primary py-4 rounded-xl items-center"
        >
          <Text className="text-white font-bold text-lg">Save Changes</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}