import React from 'react';
import { Platform, Text, View, StyleSheet } from 'react-native';
import { theme } from '../styles/globalStyles';

export default function PlatformExample() {
  const getPlatformIcon = () => {
    switch(Platform.OS) {
      case 'ios': return '📱';
      case 'android': return '🤖';
      case 'web': return '🌐';
      default: return '💻';
    }
  };

  const getPlatformName = () => {
    switch(Platform.OS) {
      case 'ios': return 'iOS';
      case 'android': return 'Android';
      case 'web': return 'Web';
      default: return 'Desconhecido';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📱 Platform</Text>
        <Text style={styles.description}>Detecção de plataforma</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.icon}>{getPlatformIcon()}</Text>
          <Text style={styles.platformText}>Plataforma: {getPlatformName()}</Text>
          <Text style={styles.detailText}>OS: {Platform.OS}</Text>
          {Platform.Version && (
            <Text style={styles.detailText}>Versão: {Platform.Version}</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.light },
  header: { backgroundColor: 'white', padding: theme.spacing.lg, elevation: 2 },
  title: { fontSize: theme.fontSize.xxlarge, fontWeight: 'bold', color: '#d35400', textAlign: 'center', marginBottom: theme.spacing.sm },
  description: { fontSize: theme.fontSize.medium, color: theme.colors.gray, textAlign: 'center' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  card: { backgroundColor: 'white', padding: 30, borderRadius: 15, alignItems: 'center', elevation: 5, minWidth: 250 },
  icon: { fontSize: 48, marginBottom: 20 },
  platformText: { fontSize: 20, fontWeight: 'bold', color: '#2196F3', marginBottom: 15 },
  detailText: { fontSize: 14, color: '#666', marginBottom: 5 },
});
