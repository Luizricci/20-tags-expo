import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { globalStyles, theme } from '../styles/globalStyles';

export default function UseEffectExample() {
  const [time, setTime] = useState(new Date());
  const [counter, setCounter] = useState(0);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Effect para relógio
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Effect para counter automático
  useEffect(() => {
    const interval = setInterval(() => {
      setCounter(prev => prev + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Effect para simular fetch de dados
  useEffect(() => {
    const timeout = setTimeout(() => {
      setData('Dados carregados com sucesso! 🎉');
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⏰ useEffect Hook</Text>
        <Text style={styles.description}>
          Hook para efeitos colaterais como timers, fetch de dados, subscriptions, etc.
        </Text>
      </View>

      <View style={styles.examplesContainer}>
        
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Relógio em Tempo Real</Text>
          <View style={styles.clockContainer}>
            <Text style={styles.timeText}>
              {time.toLocaleTimeString()}
            </Text>
            <Text style={styles.dateText}>
              {time.toLocaleDateString('pt-BR')}
            </Text>
          </View>
        </View>

        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Contador Automático</Text>
          <View style={styles.counterContainer}>
            <Text style={styles.counterText}>{counter}</Text>
            <Text style={styles.counterLabel}>Incrementa a cada 2 segundos</Text>
          </View>
        </View>

        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Simulação de Fetch</Text>
          <View style={styles.dataContainer}>
            {loading ? (
              <Text style={styles.loadingText}>Carregando dados...</Text>
            ) : (
              <Text style={styles.dataText}>{data}</Text>
            )}
          </View>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.light,
  },
  header: {
    backgroundColor: 'white',
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    elevation: 2,
  },
  title: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: '#1abc9c',
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  description: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.gray,
    textAlign: 'center',
    lineHeight: 22,
  },
  examplesContainer: {
    padding: theme.spacing.md,
  },
  example: {
    marginBottom: theme.spacing.xl,
  },
  exampleTitle: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.dark,
    marginBottom: theme.spacing.md,
  },
  clockContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.lg,
    alignItems: 'center',
    elevation: 3,
  },
  timeText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#64B5F6',
    fontFamily: 'monospace',
  },
  dateText: {
    fontSize: theme.fontSize.medium,
    color: '#81C784',
    marginTop: theme.spacing.sm,
  },
  counterContainer: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.lg,
    alignItems: 'center',
    elevation: 2,
  },
  counterText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  counterLabel: {
    fontSize: theme.fontSize.small,
    color: theme.colors.gray,
    marginTop: theme.spacing.sm,
  },
  dataContainer: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.lg,
    alignItems: 'center',
    elevation: 2,
  },
  loadingText: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.gray,
  },
  dataText: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.secondary,
    fontWeight: 'bold',
  },
});
