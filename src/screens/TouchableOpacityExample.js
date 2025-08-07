import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, Animated, ScrollView } from 'react-native';
import { globalStyles, theme } from '../styles/globalStyles';

export default function TouchableOpacityExample() {
  const [pressCount, setPressCount] = useState(0);
  const [scaleValue] = useState(new Animated.Value(1));

  const handleSimplePress = () => {
    Alert.alert('Clicou!', 'TouchableOpacity funcionando!');
  };

  const handleCountPress = () => {
    setPressCount(count => count + 1);
  };

  const handleAnimatedPress = () => {
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    Alert.alert('Animação!', 'Botão com animação personalizada');
  };

  const resetCount = () => {
    setPressCount(0);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>👆 TouchableOpacity</Text>
        <Text style={styles.description}>
          Componente que responde ao toque com feedback visual de opacidade.
          Ideal para criar botões e elementos interativos.
        </Text>
      </View>

      <View style={styles.examplesContainer}>
        
        {/* Exemplo básico */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Básico com Alert</Text>
          <TouchableOpacity 
            style={styles.basicButton}
            onPress={handleSimplePress}
            activeOpacity={0.7}
          >
            <Text style={styles.basicButtonText}>Toque para mostrar alert</Text>
          </TouchableOpacity>
        </View>

        {/* Contador */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Contador de Toques</Text>
          <View style={styles.counterContainer}>
            <Text style={styles.counterText}>Toques: {pressCount}</Text>
            <View style={styles.counterButtons}>
              <TouchableOpacity 
                style={styles.countButton}
                onPress={handleCountPress}
                activeOpacity={0.8}
              >
                <Text style={styles.countButtonText}>+1</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.resetButton}
                onPress={resetCount}
                activeOpacity={0.8}
              >
                <Text style={styles.resetButtonText}>Reset</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Diferentes estilos */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Estilos Diferentes</Text>
          <View style={styles.buttonsGrid}>
            <TouchableOpacity 
              style={[styles.colorButton, { backgroundColor: '#e74c3c' }]}
              onPress={() => Alert.alert('Vermelho', 'Botão vermelho pressionado!')}
              activeOpacity={0.6}
            >
              <Text style={styles.colorButtonText}>🔴 Vermelho</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.colorButton, { backgroundColor: '#2ecc71' }]}
              onPress={() => Alert.alert('Verde', 'Botão verde pressionado!')}
              activeOpacity={0.6}
            >
              <Text style={styles.colorButtonText}>🟢 Verde</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.colorButton, { backgroundColor: '#f39c12' }]}
              onPress={() => Alert.alert('Laranja', 'Botão laranja pressionado!')}
              activeOpacity={0.6}
            >
              <Text style={styles.colorButtonText}>🟠 Laranja</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.colorButton, { backgroundColor: '#9b59b6' }]}
              onPress={() => Alert.alert('Roxo', 'Botão roxo pressionado!')}
              activeOpacity={0.6}
            >
              <Text style={styles.colorButtonText}>🟣 Roxo</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Botão com animação */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Com Animação</Text>
          <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
            <TouchableOpacity 
              style={styles.animatedButton}
              onPress={handleAnimatedPress}
              activeOpacity={1}
            >
              <Text style={styles.animatedButtonText}>✨ Botão Animado</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>

        {/* Botão desabilitado */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Estado Desabilitado</Text>
          <TouchableOpacity 
            style={styles.disabledButton}
            disabled={true}
            activeOpacity={0.3}
          >
            <Text style={styles.disabledButtonText}>🚫 Botão Desabilitado</Text>
          </TouchableOpacity>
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  
  title: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: theme.colors.secondary,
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
    marginBottom: theme.spacing.lg,
  },
  
  exampleTitle: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.dark,
    marginBottom: theme.spacing.sm,
  },
  
  basicButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  
  basicButtonText: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  
  counterContainer: {
    backgroundColor: 'white',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
    elevation: 2,
  },
  
  counterText: {
    fontSize: theme.fontSize.xlarge,
    fontWeight: 'bold',
    color: theme.colors.dark,
    marginBottom: theme.spacing.md,
  },
  
  counterButtons: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  
  countButton: {
    backgroundColor: theme.colors.secondary,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.round,
    elevation: 2,
  },
  
  countButtonText: {
    color: 'white',
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
  },
  
  resetButton: {
    backgroundColor: theme.colors.danger,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.round,
    elevation: 2,
  },
  
  resetButtonText: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
  },
  
  buttonsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  
  colorButton: {
    width: '48%',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    marginBottom: theme.spacing.sm,
  },
  
  colorButtonText: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  
  animatedButton: {
    backgroundColor: '#8e44ad',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.large,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    alignItems: 'center',
  },
  
  animatedButtonText: {
    color: 'white',
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
  },
  
  disabledButton: {
    backgroundColor: theme.colors.lightGray,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
  },
  
  disabledButtonText: {
    color: theme.colors.gray,
    fontSize: theme.fontSize.medium,
    textAlign: 'center',
  },
});
