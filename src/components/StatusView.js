import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import AppButton from './AppButton';
import { colors, spacing } from '../theme/theme';

/**
 * Komponen reusable untuk menampilkan status loading / error / empty
 * secara konsisten di semua screen yang melakukan fetch API.
 */
export default function StatusView({ status, errorMessage, onRetry, emptyText }) {
  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.text}>Sedang memuat data...</Text>
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.center}>
        <Text style={styles.icon}>⚠️</Text>
        <Text style={styles.title}>Gagal memuat data</Text>
        <Text style={styles.text}>{errorMessage || 'Terjadi kesalahan, coba lagi.'}</Text>
        {onRetry && (
          <View style={styles.retryWrapper}>
            <AppButton label="Coba Lagi" onPress={onRetry} variant="secondary" />
          </View>
        )}
      </View>
    );
  }

  if (status === 'empty') {
    return (
      <View style={styles.center}>
        <Text style={styles.icon}>🔍</Text>
        <Text style={styles.text}>{emptyText || 'Data tidak ditemukan'}</Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  icon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  text: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  retryWrapper: {
    marginTop: spacing.lg,
    width: 160,
  },
});