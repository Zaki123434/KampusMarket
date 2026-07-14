import React, { useCallback, useEffect, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppButton from '../../components/AppButton';
import StatusView from '../../components/StatusView';
import { fetchProductById } from '../../services/api';
import { mapToCustomCategory } from '../../utils/categoryMap';
import { useWishlist } from '../../context/WishlistContext';
import { colors, radius, spacing } from '../../theme/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const { isInWishlist, toggleWishlist } = useWishlist();
  const insets = useSafeAreaInsets();

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const load = useCallback(async () => {
    setStatus('loading');
    setErrorMessage(null);
    try {
      const data = await fetchProductById(productId);
      setProduct({ ...data, customCategory: mapToCustomCategory(data.category) });
      setStatus('success');
    } catch (err) {
      setErrorMessage(err.message || 'Gagal memuat detail produk');
      setStatus('error');
    }
  }, [productId]);

  useEffect(() => {
    load();
  }, [load]);

  if (status !== 'success') {
    return (
      <View style={styles.flex}>
        <View style={[styles.topBar, { top: insets.top + 8 }]}>
          <Pressable style={styles.topBarBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
          </Pressable>
        </View>
        <StatusView status={status} errorMessage={errorMessage} onRetry={load} />
      </View>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const images = product.images && product.images.length ? product.images : [product.thumbnail];

  return (
    <View style={styles.flex}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.imageSection}>
          <FlatList
            data={images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, idx) => String(idx)}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
              setActiveImage(index);
            }}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.image} resizeMode="cover" />
            )}
          />

          <View style={[styles.topBar, { top: insets.top + 8 }]}>
            <Pressable style={styles.topBarBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
            </Pressable>
            <Text style={styles.topBarTitle}>PRODUK</Text>
            <Pressable style={styles.topBarBtn} onPress={() => toggleWishlist(product)}>
              <Ionicons
                name={wishlisted ? 'heart' : 'heart-outline'}
                size={18}
                color={wishlisted ? colors.danger : colors.textPrimary}
              />
            </Pressable>
          </View>

          {product.stock <= 0 && (
            <View style={styles.soldOutBadge}>
              <Text style={styles.soldOutText}>STOK HABIS</Text>
            </View>
          )}

          {images.length > 1 && (
            <View style={styles.dotsRow}>
              {images.map((_, idx) => (
                <View
                  key={idx}
                  style={[styles.dot, idx === activeImage && styles.dotActive]}
                />
              ))}
            </View>
          )}
        </View>

        <View style={styles.body}>
          <Text style={styles.brand}>
            {(product.brand || product.customCategory).toUpperCase()}
          </Text>
          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Ionicons
                key={i}
                name={i <= Math.round(product.rating) ? 'star' : 'star-outline'}
                size={14}
                color={colors.accent}
                style={{ marginRight: 2 }}
              />
            ))}
            <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price}</Text>
            {product.discountPercentage ? (
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>
                  -{Math.round(product.discountPercentage)}%
                </Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.categoryTag}>{product.customCategory}</Text>

          <Text style={styles.sectionTitle}>Deskripsi</Text>
          <Text style={styles.description}>{product.description}</Text>

          <Text style={styles.sectionTitle}>Info Produk</Text>
          <View style={styles.infoCard}>
            <InfoRow label="Stok" value={product.stock > 0 ? `${product.stock} unit` : 'Habis'} />
            <InfoRow label="Status" value={product.availabilityStatus || '-'} />
            <InfoRow label="Garansi" value={product.warrantyInformation || '-'} />
            <InfoRow label="Pengiriman" value={product.shippingInformation || '-'} />
            <InfoRow label="Pengembalian" value={product.returnPolicy || '-'} isLast />
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing.md }]}>
        <View>
          <Text style={styles.totalLabel}>TOTAL</Text>
          <Text style={styles.totalPrice}>${product.price}</Text>
        </View>
        <View style={styles.bottomButton}>
          <AppButton
            label={wishlisted ? 'Di Wishlist' : 'Tambah ke Wishlist'}
            icon={wishlisted ? 'heart' : 'heart-outline'}
            onPress={() => toggleWishlist(product)}
          />
        </View>
      </View>
    </View>
  );
}

function InfoRow({ label, value, isLast }) {
  return (
    <View style={[infoStyles.row, isLast && infoStyles.rowLast]}>
      <Text style={infoStyles.label}>{label}</Text>
      <Text style={infoStyles.value} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

const infoStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  label: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  value: {
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '600',
    maxWidth: '60%',
    textAlign: 'right',
  },
});

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingBottom: 40 },
  imageSection: {
    position: 'relative',
  },
  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
    backgroundColor: colors.surfaceMuted,
  },
  topBar: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topBarBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topBarTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 1,
  },
  soldOutBadge: {
    position: 'absolute',
    top: 60,
    left: spacing.lg,
    backgroundColor: colors.dangerSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  soldOutText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.danger,
  },
  dotsRow: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    flexDirection: 'row',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.6)',
    marginHorizontal: 3,
  },
  dotActive: {
    backgroundColor: '#fff',
    width: 16,
  },
  body: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  brand: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  ratingText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 4,
    fontWeight: '600',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },
  price: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.textPrimary,
    marginRight: 10,
  },
  discountBadge: {
    backgroundColor: colors.dangerSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.sm,
  },
  discountText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.danger,
  },
  categoryTag: {
    marginTop: 10,
    alignSelf: 'flex-start',
    backgroundColor: colors.accentSoft,
    color: colors.primaryDark,
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 20,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
    elevation: 6,
  },
  totalLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.6,
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.textPrimary,
    marginTop: 2,
  },
  bottomButton: {
    width: '58%',
  },
});