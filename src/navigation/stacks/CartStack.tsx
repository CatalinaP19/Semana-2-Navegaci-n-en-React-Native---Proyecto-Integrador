import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CartScreen from '../../screens/cart/CartScreen';
import ShippingScreen from '../../screens/cart/ShippingScreen';
import PaymentScreen from '../../screens/cart/PaymentScreen';
import ConfirmationScreen from '../../screens/cart/ConfirmationScreen';
import { CartStackParamList } from '../types';

const Stack = createNativeStackNavigator<CartStackParamList>();

export default function CartStack() {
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
        name="Cart"
        component={CartScreen}
        options={{
          title: 'Shopping Cart',
        }}
      />
      
      <Stack.Screen
        name="Shipping"
        component={ShippingScreen}
        options={{
          title: 'Shipping Information',
        }}
      />
      
      <Stack.Screen
        name="Payment"
        component={PaymentScreen}
        options={{
          title: 'Payment Method',
        }}
      />
      
      <Stack.Screen
        name="Confirmation"
        component={ConfirmationScreen}
        options={{
          title: 'Order Confirmed',
          headerLeft: () => null,
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
}