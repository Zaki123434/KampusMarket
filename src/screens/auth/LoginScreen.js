import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AppButton from '../../components/AppButton';
import InputField from '../../components/InputField';
import { useAuth } from '../../context/AuthContext';
import { validateLoginForm, isFormValid } from '../../utils/validators';
import { colors, radius, spacing } from '../../theme/theme';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(null);

  const handleSubmit = async () => {
    const validation = validateLoginForm({ username, password });
    setErrors(validation);
    setServerError(null);
    if (!isFormValid(validation)) return;

    setLoading(true);
    try {
      await login({ username: username.trim(), password });
    } catch (err) {
      setServerError(err.message || 'Username atau password salah');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.brand}>KampusMarket</Text>
          <Text style={styles.subtitle}>Komunitas jual-beli mahasiswa</Text>

          <InputField
            label="Username atau Email"
            placeholder="cth: emilys atau nama@kampus.ac.id"
            value={username}
            onChangeText={setUsername}
            keyboardType="email-address"
            leftIcon="person-outline"
            error={errors.username}
          />

          <View style={styles.passwordLabelRow}>
            <Text style={styles.passwordLabel}>PASSWORD</Text>
            <Text
              style={styles.forgotLink}
              onPress={() =>
                Alert.alert('Lupa Password', 'Fitur ini belum tersedia pada versi MVP ini.')
              }
            >
              Lupa?
            </Text>
          </View>
          <InputField
            placeholder="Masukkan password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            leftIcon="lock-closed-outline"
            error={errors.password}
          />

          {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}

          <AppButton label="Masuk" onPress={handleSubmit} loading={loading} />

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>ATAU</Text>
            <View style={styles.dividerLine} />
          </View>

          <Text style={styles.hint}>
            Demo akun: <Text style={styles.bold}>emilys</Text> /{' '}
            <Text style={styles.bold}>emilyspass</Text>
          </Text>

          <Text style={styles.footerText}>
            Belum punya akun?{' '}
            <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
              Daftar
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 40,
  },
  card: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.xl,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  brand: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 28,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  passwordLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.6,
  },
  forgotLink: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  serverError: {
    color: colors.danger,
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    fontSize: 11,
    color: colors.textMuted,
    marginHorizontal: 10,
    fontWeight: '700',
  },
  hint: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 16,
  },
  bold: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  footerText: {
    fontSize: 13,
    color: colors.textPrimary,
    textAlign: 'center',
    marginTop: 20,
  },
  link: {
    color: colors.primary,
    fontWeight: '700',
  },
});