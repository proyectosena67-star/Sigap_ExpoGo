import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DashboardScreen({ route, navigation }) {
  const { email } = route.params || {};

  return (
    <View style={styles.container}>
      <Ionicons name="checkmark-circle-outline" size={64} color="#0b3d91" />
      <Text style={styles.title}>¡Bienvenido!</Text>
      <Text style={styles.subtitle}>Sesión iniciada como:</Text>
      <Text style={styles.email}>{email}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.buttonText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6fb',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: { fontSize: 24, fontWeight: '700', color: '#0b3d91', marginTop: 16 },
  subtitle: { fontSize: 14, color: '#555', marginTop: 8 },
  email: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0b3d91',
    marginTop: 4,
    marginBottom: 32,
  },
  button: {
    backgroundColor: '#0b3d91',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 32,
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});