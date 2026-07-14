import React, { useMemo } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useWishlist } from '../../context/WishlistContext';
import { colors, radius, spacing } from '../../theme/theme';

export default function WishlistScreen({ navigation }) {
  const { items, removeFromWishlist } = useWishlist();

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + (item.price || 0), 0),
    [items]
  );

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wishlist</Text>
        <Text style={styles.headerSubtitle}>{items.length} barang disimpan</Text>
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🤍</Text>
          <Text style={styles.emptyText}>Wishlist kamu masih kosong.</Text>
          <Text style={styles.emptyTextSub}>
            Tap ikon hati pada produk di Katalog untuk menyimpannya di sini.
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <Pressable
                style={styles.card}
                onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
              >
                <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
                <View style={styles.cardInfo}>
                  <Text style={styles.brand} numberOfLines={1}>
                    {(item.brand || item.customCategory || '').toUpperCase()}
                  </Text>
                  <Text style={styles.title} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.price}>${item.price}</Text>
                </View>
                <Pressable
                  style={styles.removeBtn}
                  onPress={() => removeFromWishlist(item.id)}
                  hitSlop={8}
                >
                  <Ionicons name="trash-outline" size={18} color={colors.danger} />
                </Pressable>
              </Pressable>
            )}
          />

          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total ({items.length} barang)</Text>
              <Text style={styles.summaryValue}>${totalPrice}</Text>
            </View>
            <Text style={styles.summaryNote}>
              Estimasi harga. Hubungi penjual langsung untuk transaksi.
            </Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.sm,
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  thumb: {
    width: 68,
    height: 68,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
  },
  cardInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  brand: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.4,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 2,
  },
  price: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textPrimary,
    marginTop: 6,
  },
  removeBtn: {
    padding: spacing.sm,
  },
  summary: {
    backgroundColor: colors.primary,
    marginHorizontal: spacing.lg,
    marginBottom: 100,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 13,
    color: '#E7E5DA',
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '800',
  },
  summaryNote: {
    fontSize: 11,
    color: '#C9C6B8',
    marginTop: 6,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 36,
    marginBottom: spacing.sm,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  emptyTextSub: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
  },
});