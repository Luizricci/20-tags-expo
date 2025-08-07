import React, { useState } from 'react';
import { View, Text, ActivityIndicator, Button, StyleSheet } from 'react-native';
import { theme } from '../styles/globalStyles';

export default function ActivityIndicatorExample() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const simulateLoading = () => {
    setLoading(true);
    setData(null);
    setTimeout(() => {
      setData('Dados carregados com sucesso! 🎉');
      setLoading(false);
    }, 3000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⏳ ActivityIndicator</Text>
        <Text style={styles.description}>Indicador de carregamento</Text>
      </View>

      <View style={styles.content}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#2196F3" />
            <Text style={styles.loadingText}>Carregando...</Text>
            <ActivityIndicator size="small" color="#FF9800" style={{ marginTop: 20 }} />
          </View>
        ) : (
          <View style={styles.resultContainer}>
            {data ? (
              <View style={styles.successContainer}>
                <Text style={styles.successText}>{data}</Text>
              </View>
            ) : (
              <Text style={styles.instructionText}>
                Clique no botão para simular carregamento
              </Text>
            )}
            <Button title="🔄 Simular Carregamento" onPress={simulateLoading} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.light },
  header: { backgroundColor: 'white', padding: theme.spacing.lg, elevation: 2 },
  title: { fontSize: theme.fontSize.xxlarge, fontWeight: 'bold', color: '#f1c40f', textAlign: 'center', marginBottom: theme.spacing.sm },
  description: { fontSize: theme.fontSize.medium, color: theme.colors.gray, textAlign: 'center' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingContainer: { alignItems: 'center' },
  loadingText: { marginTop: 20, fontSize: 16, color: '#666' },
  resultContainer: { alignItems: 'center', width: '100%' },
  successContainer: { backgroundColor: '#e8f5e8', padding: 20, borderRadius: 10, marginBottom: 30, width: '100%' },
  successText: { fontSize: 16, textAlign: 'center', color: '#2e7d32' },
  instructionText: { fontSize: 16, textAlign: 'center', marginBottom: 30, color: '#666' },
});
