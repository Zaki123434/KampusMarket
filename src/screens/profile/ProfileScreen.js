import React from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import AppButton from '../../components/AppButton';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { colors, radius, spacing } from '../../theme/theme';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { items } = useWishlist();

  const handleLogout = () => {
    Alert.alert('Keluar', 'Yakin ingin keluar dari akun ini?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <Image
          source={{ uri: user?.image || 'https://dummyjson.com/icon/user/128' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>
          {user?.firstName} {user?.lastName}
        </Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{items.length}</Text>
          <Text style={styles.statLabel}>WISHLIST</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{user?.username}</Text>
          <Text style={styles.statLabel}>USERNAME</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <AppButton label="Keluar" variant="secondary" icon="log-out-outline" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  header: {
    alignItems: 'center',
    paddingTop: 48,
    paddingBottom: spacing.xl,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.surfaceMuted,
    marginBottom: spacing.md,
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  email: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  statBox: {
    flex: 1,
    maxWidth: 160,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    marginHorizontal: spacing.sm,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.5,
    marginTop: 4,
  },
  footer: {
    marginTop: 'auto',
    padding: spacing.xl,
    paddingBottom: 110,
  },
});