// src/components/LoadingSpinner.tsx

import React from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';

/*
 * EXPLICAÇÃO:
 * Componente reutilizável de loading
*/

interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinner({ message = 'Carregando...' }: LoadingSpinnerProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#007AFF" />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
});