import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing } from '../theme/theme';

const ICONS = {
  Home: 'home',
  Wishlist: 'heart',
  Profil: 'person',
};

const LABELS = {
  Home: 'Home',
  Wishlist: 'Wishlist',
  Profil: 'Profil',
};

/**
 * Floating bottom tab bar bergaya pill gelap, mengikuti referensi desain.
 * Tab aktif ditampilkan sebagai pill terang dengan ikon + label,
 * tab non-aktif hanya ikon polos.
 */
export default function CustomTabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();

  const focusedRoute = state.routes[state.index];
  const nestedRouteName = getFocusedRouteNameFromRoute(focusedRoute) ?? focusedRoute.name;

  // Sembunyikan tab bar saat di halaman Detail Produk supaya tidak tabrakan
  // dengan sticky bottom bar "Tambah ke Wishlist" di layar itu.
  if (nestedRouteName === 'ProductDetail') return null;

  return (
    <View style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={[styles.tabItem, isFocused && styles.tabItemActive]}
            >
              <Ionicons
                name={isFocused ? ICONS[route.name] : `${ICONS[route.name]}-outline`}
                size={18}
                color={isFocused ? colors.primaryDark : '#D8D6CB'}
              />
              {isFocused && <Text style={styles.tabLabel}>{LABELS[route.name]}</Text>}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.primaryDark,
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radius.pill,
    marginHorizontal: 4,
  },
  tabItemActive: {
    backgroundColor: colors.accent,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primaryDark,
    marginLeft: 6,
  },
});