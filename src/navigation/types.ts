import { NavigatorScreenParams } from '@react-navigation/native';
import { Product } from '../types';

export type RootDrawerParamList = {
  MainTabs: NavigatorScreenParams<TabParamList>;
  Electronics: undefined;
  Clothing: undefined;
  Books: undefined;
  Sports: undefined;
  HomeGarden: undefined;
};

export type TabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  CartTab: NavigatorScreenParams<CartStackParamList>;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
};

export type HomeStackParamList = {
  Home: undefined;
  ProductDetail: { product: Product };
  Reviews: { productId: string };
};

export type CartStackParamList = {
  Cart: undefined;
  Shipping: undefined;
  Payment: undefined;
  Confirmation: { orderId: string };
};

export type ProfileStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
  Orders: undefined;
  Settings: undefined;
};