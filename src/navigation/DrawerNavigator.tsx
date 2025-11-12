import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import TabNavigator from './TabNavigator';
import CategoryScreen from '../screens/category/CategoryScreen';
import CustomDrawer from '../components/CustomDrawer';
import { RootDrawerParamList } from './types';

const Drawer = createDrawerNavigator<RootDrawerParamList>();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#3b82f6',
        drawerInactiveTintColor: '#666',
        drawerLabelStyle: { marginLeft: -20, fontSize: 15 },
      }}
    >
      <Drawer.Screen
        name="MainTabs"
        component={TabNavigator}
        options={{
          drawerLabel: 'Home',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="Electronics"
        component={CategoryScreen}
        initialParams={{ category: 'Electronics' }}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="laptop-outline" size={size} color={color} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="Clothing"
        component={CategoryScreen}
        initialParams={{ category: 'Clothing' }}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="shirt-outline" size={size} color={color} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="Books"
        component={CategoryScreen}
        initialParams={{ category: 'Books' }}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="book-outline" size={size} color={color} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="Sports"
        component={CategoryScreen}
        initialParams={{ category: 'Sports' }}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="basketball-outline" size={size} color={color} />
          ),
        }}
      />
      
      <Drawer.Screen
        name="HomeGarden"
        component={CategoryScreen}
        initialParams={{ category: 'Home & Garden' }}
        options={{
          drawerLabel: 'Home & Garden',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="leaf-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}