import React from 'react';
import { SafeAreaView, Text, View, StyleSheet } from 'react-native';
import { theme } from '../styles/globalStyles';

export default function SafeAreaViewExample() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>🛡️ SafeAreaView</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>✅ Área Segura</Text>
          <Text style={styles.cardText}>
            Este conteúdo está dentro de uma SafeAreaView, garantindo que não fique 
            sob o notch, barra de status ou indicadores de navegação.
          </Text>
        </View>
        <Text style={styles.tip}>
          💡 Especialmente importante em iPhones com notch
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#2196F3' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 30 },
  card: { backgroundColor: 'white', padding: 20, borderRadius: 15, width: '100%', maxWidth: 300 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 15, color: '#333' },
  cardText: { fontSize: 14, textAlign: 'center', color: '#666', lineHeight: 20 },
  tip: { fontSize: 12, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginTop: 30 },
});
