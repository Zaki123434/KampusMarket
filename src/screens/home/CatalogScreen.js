import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProductCard from '../../components/ProductCard';
import SearchBar from '../../components/SearchBar';
import CategoryFilter from '../../components/CategoryFilter';
import StatusView from '../../components/StatusView';
import useProducts from '../../hooks/useProducts';
import useDebounce from '../../hooks/useDebounce';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { colors, radius, spacing } from '../../theme/theme';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 11) return 'Selamat Pagi';
  if (hour < 15) return 'Selamat Siang';
  if (hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

export default function CatalogScreen({ navigation }) {
  const { user } = useAuth();
  const { products, status, errorMessage, reload } = useProducts();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const debouncedQuery = useDebounce(searchQuery, 300);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        selectedCategory === 'Semua' || p.customCategory === selectedCategory;
      const matchesQuery = p.title
        .toLowerCase()
        .includes(debouncedQuery.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [products, selectedCategory, debouncedQuery]);

  // Produk unggulan untuk hero banner: rating tertinggi dari data yang sudah termuat
  const featuredProduct = useMemo(() => {
    if (!products.length) return null;
    return [...products].sort((a, b) => b.rating - a.rating)[0];
  }, [products]);

  const renderContent = () => {
    if (status === 'loading' || status === 'error') {
      return <StatusView status={status} errorMessage={errorMessage} onRetry={reload} />;
    }

    if (filteredProducts.length === 0) {
      return (
        <StatusView
          status="empty"
          emptyText="Produk tidak ditemukan. Coba kata kunci atau kategori lain."
        />
      );
    }

    return (
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            onToggleWishlist={() => toggleWishlist(item)}
            isWishlisted={isInWishlist(item.id)}
          />
        )}
      />
    );
  };

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={{ uri: user?.image || 'https://dummyjson.com/icon/user/128' }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.greetingEyebrow}>{getGreeting().toUpperCase()}</Text>
            <Text style={styles.greetingName}>{user?.firstName || 'Mahasiswa'}</Text>
          </View>
        </View>
        <View style={styles.headerIcons}>
          <Pressable
            style={styles.iconBtn}
            onPress={() => navigation.navigate('Wishlist')}
          >
            <Ionicons name="heart-outline" size={18} color={colors.textPrimary} />
          </Pressable>
        </View>
      </View>

      {status === 'loading' && products.length === 0 ? (
        <StatusView status="loading" />
      ) : (
        <>
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

          {featuredProduct && (
            <Pressable
              style={styles.hero}
              onPress={() =>
                navigation.navigate('ProductDetail', { productId: featuredProduct.id })
              }
            >
              <ImageBackground
                source={{ uri: featuredProduct.thumbnail }}
                style={styles.heroImage}
                imageStyle={styles.heroImageRadius}
              >
                <View style={styles.heroOverlay} />
                <View style={styles.heroBadge}>
                  <Text style={styles.heroBadgeText}>${featuredProduct.price} • PILIHAN</Text>
                </View>
                <Text style={styles.heroTitle}>Koleksi Barang{'\n'}Bekas Terbaik</Text>
                <Text style={styles.heroSubtitle} numberOfLines={2}>
                  Barang berkualitas dari sesama mahasiswa, harga bersahabat.
                </Text>
                <View style={styles.heroButton}>
                  <Text style={styles.heroButtonText}>Lihat Produk</Text>
                  <Ionicons name="arrow-forward" size={14} color={colors.primary} />
                </View>
              </ImageBackground>
            </Pressable>
          )}

          <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />

          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>UNTUK KAMU</Text>
              <Text style={styles.sectionTitle}>Rekomendasi</Text>
            </View>
          </View>

          <View style={styles.flex}>{renderContent()}</View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surfaceMuted,
    marginRight: spacing.md,
  },
  greetingEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.6,
  },
  greetingName: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.textPrimary,
    marginTop: 2,
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 100,
  },
  hero: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: 210,
    justifyContent: 'flex-end',
    padding: spacing.lg,
  },
  heroImageRadius: {
    borderRadius: radius.lg,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
  },
  heroBadge: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    backgroundColor: colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  heroBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.primary,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
    lineHeight: 27,
  },
  heroSubtitle: {
    fontSize: 12,
    color: '#EDEAE0',
    marginTop: 6,
    marginBottom: 14,
  },
  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: radius.pill,
  },
  heroButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
    marginRight: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  sectionEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.6,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
    marginTop: 2,
  },
});