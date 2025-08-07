import React from 'react';
import { View, Text, Button, Alert, StyleSheet, ScrollView } from 'react-native';
import { theme } from '../styles/globalStyles';

export default function ButtonExample() {
  const showAlert = (type) => Alert.alert('Botão!', `Você clicou no botão ${type}`);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🔘 Button</Text>
        <Text style={styles.description}>Componente de botão nativo do React Native</Text>
      </View>

      <View style={styles.content}>
        <Button title="🔵 Botão Azul" onPress={() => showAlert('Azul')} />
        <View style={styles.spacing} />
        <Button title="🟢 Botão Verde" onPress={() => showAlert('Verde')} color="#4CAF50" />
        <View style={styles.spacing} />
        <Button title="🔴 Botão Vermelho" onPress={() => showAlert('Vermelho')} color="#F44336" />
        <View style={styles.spacing} />
        <Button title="🟡 Botão Amarelo" onPress={() => showAlert('Amarelo')} color="#FF9800" />
        <View style={styles.spacing} />
        <Button title="🟣 Botão Roxo" onPress={() => showAlert('Roxo')} color="#9C27B0" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.light },
  header: { backgroundColor: 'white', padding: theme.spacing.lg, elevation: 2 },
  title: { fontSize: theme.fontSize.xxlarge, fontWeight: 'bold', color: '#e74c3c', textAlign: 'center', marginBottom: theme.spacing.sm },
  description: { fontSize: theme.fontSize.medium, color: theme.colors.gray, textAlign: 'center' },
  content: { padding: theme.spacing.lg },
  spacing: { height: theme.spacing.md },
});
