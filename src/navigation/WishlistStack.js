import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WishlistScreen from '../screens/wishlist/WishlistScreen';
import ProductDetailScreen from '../screens/home/ProductDetailScreen';

const Stack = createNativeStackNavigator();

export default function WishlistStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="WishlistHome"
        component={WishlistScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Detail Produk' }}
      />
    </Stack.Navigator>
  );
}
