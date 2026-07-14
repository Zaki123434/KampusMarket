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
import { validateRegisterForm, isFormValid } from '../../utils/validators';
import { colors, radius, spacing } from '../../theme/theme';

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(null);

  const handleSubmit = async () => {
    const validation = validateRegisterForm({ name, email, password, confirmPassword });
    setErrors(validation);
    setServerError(null);
    if (!isFormValid(validation)) return;

    setLoading(true);
    try {
      await register({ name: name.trim(), email: email.trim(), password });
      Alert.alert(
        'Pendaftaran Berhasil',
        'Akun kamu berhasil dibuat (simulasi via DummyJSON). Silakan login menggunakan akun demo yang tersedia.',
        [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
      );
    } catch (err) {
      setServerError(err.message || 'Gagal mendaftar, coba lagi');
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
          <Text style={styles.title}>Buat Akun</Text>
          <Text style={styles.subtitle}>Daftar untuk mulai jualan barang bekasmu</Text>

          <InputField
            label="Nama Lengkap"
            placeholder="Masukkan nama lengkap"
            value={name}
            onChangeText={setName}
            leftIcon="person-outline"
            error={errors.name}
          />
          <InputField
            label="Email"
            placeholder="nama@kampus.ac.id"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            leftIcon="mail-outline"
            error={errors.email}
          />
          <InputField
            label="Password"
            placeholder="Minimal 6 karakter"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            leftIcon="lock-closed-outline"
            error={errors.password}
          />
          <InputField
            label="Konfirmasi Password"
            placeholder="Ulangi password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            leftIcon="lock-closed-outline"
            error={errors.confirmPassword}
          />

          {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}

          <AppButton label="Daftar" onPress={handleSubmit} loading={loading} />

          <Text style={styles.footerText}>
            Sudah punya akun?{' '}
            <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
              Masuk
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
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 24,
  },
  serverError: {
    color: colors.danger,
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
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