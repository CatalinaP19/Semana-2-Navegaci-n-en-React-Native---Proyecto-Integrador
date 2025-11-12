import 'react-native-gesture-handler';
import "./global.css";
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import DrawerNavigator from './src/navigation/DrawerNavigator';
import { CartProvider } from './src/context/CartContext';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <CartProvider>
        <NavigationContainer>
          <DrawerNavigator />
          <StatusBar style="auto" />
        </NavigationContainer>
      </CartProvider>
    </GestureHandlerRootView>
  );
}