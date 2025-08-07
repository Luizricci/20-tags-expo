import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { theme } from '../styles/globalStyles';

export default function TextExample() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📝 Text Component</Text>
        <Text style={styles.description}>Componente para exibir texto</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.blueText}>✨ Texto azul com tamanho 18</Text>
        <Text style={styles.redText}>🔴 Texto vermelho e negrito</Text>
        <Text style={styles.greenText}>🟢 Texto verde em itálico</Text>
        <Text style={styles.centerText}>🧡 Texto centralizado e sublinhado</Text>
        <Text style={styles.blockText}>
          📝 Este é um texto com fundo colorido, padding e bordas arredondadas. 
          Demonstra como aplicar múltiplos estilos ao componente Text.
        </Text>
        <Text style={styles.shadowText}>🌟 Texto com sombra</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.light },
  header: { backgroundColor: 'white', padding: theme.spacing.lg, elevation: 2 },
  title: { fontSize: theme.fontSize.xxlarge, fontWeight: 'bold', color: '#95a5a6', textAlign: 'center', marginBottom: theme.spacing.sm },
  description: { fontSize: theme.fontSize.medium, color: theme.colors.gray, textAlign: 'center' },
  content: { padding: theme.spacing.lg },
  blueText: { fontSize: 18, color: 'blue', marginBottom: 15 },
  redText: { fontSize: 16, color: 'red', fontWeight: 'bold', marginBottom: 15 },
  greenText: { fontSize: 14, color: 'green', fontStyle: 'italic', marginBottom: 15 },
  centerText: { fontSize: 20, color: '#ff6b35', textAlign: 'center', textDecorationLine: 'underline', marginBottom: 15 },
  blockText: { fontSize: 12, color: '#666', backgroundColor: '#ffffcc', padding: 10, borderRadius: 5, textAlign: 'justify', lineHeight: 18, marginBottom: 15 },
  shadowText: { fontSize: 18, color: '#2c3e50', fontWeight: 'bold', textShadowColor: 'rgba(0,0,0,0.3)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 2 },
});
