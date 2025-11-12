import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import HomeScreen from '../../screens/home/HomeScreen';
import ProductDetailScreen from '../../screens/home/ProductDetailScreen';
import ReviewsScreen from '../../screens/home/ReviewsScreen';
import { HomeStackParamList } from '../types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  const navigation = useNavigation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#3b82f6',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'ShopApp',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
              className="ml-2"
            >
              <Ionicons name="menu" size={28} color="white" />
            </TouchableOpacity>
          ),
        }}
      />
      
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{
          title: 'Product Details',
        }}
      />
      
      <Stack.Screen
        name="Reviews"
        component={ReviewsScreen}
        options={{
          title: 'Customer Reviews',
        }}
      />
    </Stack.Navigator>
  );
}