import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme/theme';

/**
 * Kartu produk reusable dipakai di FlatList Katalog & Wishlist.
 * Badge "BARU" murni dekoratif (diturunkan dari id produk, karena DummyJSON
 * tidak punya field "is_new"), badge "HABIS" berdasarkan stock asli dari API.
 */
export default function ProductCard({ product, onPress, onToggleWishlist, isWishlisted }) {
  const isSoldOut = product.stock <= 0;
  const isNew = product.id % 4 === 0 && !isSoldOut;
  const brandLabel = (product.brand || product.customCategory || product.category || '').toUpperCase();

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />

        {isNew && (
          <View style={styles.badgeNew}>
            <Text style={styles.badgeNewText}>BARU</Text>
          </View>
        )}
        {isSoldOut && (
          <View style={styles.badgeSoldOut}>
            <Text style={styles.badgeSoldOutText}>HABIS</Text>
          </View>
        )}

        {onToggleWishlist && (
          <Pressable style={styles.wishlistBtn} onPress={onToggleWishlist} hitSlop={8}>
            <Ionicons
              name={isWishlisted ? 'heart' : 'heart-outline'}
              size={16}
              color={isWishlisted ? colors.danger : colors.textPrimary}
            />
          </Pressable>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.brand} numberOfLines={1}>
          {brandLabel}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.price}>${product.price}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    margin: 6,
    overflow: 'hidden',
  },
  imageWrapper: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.surfaceMuted,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeNew: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  badgeNewText: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.primaryDark,
    letterSpacing: 0.4,
  },
  badgeSoldOut: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: colors.dangerSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  badgeSoldOutText: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.danger,
    letterSpacing: 0.4,
  },
  wishlistBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: radius.pill,
    padding: 6,
  },
  info: {
    padding: spacing.md,
  },
  brand: {
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: '700',
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  title: {
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '600',
    minHeight: 34,
  },
  price: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textPrimary,
    marginTop: 8,
  },
});