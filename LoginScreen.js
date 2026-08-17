import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  email: yup
    .string()
    .email('Ingresa un correo válido')
    .required('El usuario/correo es obligatorio'),
  password: yup
    .string()
    .min(4, 'La contraseña debe tener al menos 4 caracteres')
    .required('La contraseña es obligatoria'),
});

export default function LoginScreen({ navigation }) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const [showPassword, setShowPassword] = React.useState(false);

  const onSubmit = (data) => {
    console.log('Login válido:', data);
    navigation.navigate('Dashboard', { email: data.email });
  };

  return (
    // Fondo claro, como en la captura (la tarjeta azul "flota" encima)
    <View style={styles.screen}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Tarjeta con degradado azul, como el card original */}
          <LinearGradient
            colors={['#0d47a1', '#1565c0']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            {/* Logo / título */}
            <View style={styles.logoContainer}>
              <Text style={styles.logoTitle}>S.I.G.A.P.</Text>
              <Text style={styles.logoSubtitle}>
                SISTEMA DE GESTIÓN DE{'\n'}ADMINISTRACIÓN PSIQUIATRICO
              </Text>
            </View>

            {/* Usuario */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Usuario / Correo institucional</Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={styles.input}
                    placeholder="usuario@correo.com"
                    placeholderTextColor="#7a8aa8"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoCapitalize="none"
                    keyboardType="email-address"
                  />
                )}
              />
              {errors.email && (
                <Text style={styles.errorText}>{errors.email.message}</Text>
              )}
            </View>

            {/* Contraseña */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Contraseña</Text>
              <View style={styles.passwordRow}>
                <Controller
                  control={control}
                  name="password"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[styles.input, styles.passwordInput]}
                      placeholder="••••••"
                      placeholderTextColor="#7a8aa8"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      secureTextEntry={!showPassword}
                    />
                  )}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color="#7a8aa8"
                  />
                </TouchableOpacity>
              </View>
              {errors.password && (
                <Text style={styles.errorText}>{errors.password.message}</Text>
              )}
            </View>

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>
                ¿Olvidaste tu contraseña?
              </Text>
            </TouchableOpacity>

            {/* Botón "Ingresar" como texto centrado, sutil, como el original */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleSubmit(onSubmit)}
            >
              <Text style={styles.loginButtonText}>Ingresar</Text>
            </TouchableOpacity>
          </LinearGradient>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#eef1f6', // fondo claro detrás de la tarjeta
  },
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 14,
    paddingVertical: 32,
    paddingHorizontal: 24,
    // sombra para que se vea "flotando" sobre el fondo claro
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 26,
  },
  logoTitle: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 6,
    letterSpacing: 1,
  },
  logoSubtitle: {
    color: '#cfe0ff',
    fontSize: 10,
    marginTop: 4,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  inputGroup: { marginBottom: 16 },
  label: {
    color: '#e3ecff',
    fontSize: 12,
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#f4f6fb',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#1a1a1a',
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4f6fb',
    borderRadius: 6,
  },
  passwordInput: { flex: 1, backgroundColor: 'transparent' },
  eyeIcon: { paddingHorizontal: 10 },
  errorText: { color: '#ffd0d0', fontSize: 11, marginTop: 4 },
  forgotPassword: { alignSelf: 'center', marginBottom: 18 },
  forgotPasswordText: {
    color: '#cfe0ff',
    fontSize: 11,
    textDecorationLine: 'underline',
  },
  loginButton: {
    alignSelf: 'center',
    paddingVertical: 6,
    paddingHorizontal: 20,
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.5,
  },
});