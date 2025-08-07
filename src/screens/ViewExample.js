import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { globalStyles, theme } from '../styles/globalStyles';

export default function ViewExample() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>📦 View Component</Text>
        <Text style={styles.description}>
          O View é o componente de container mais fundamental do React Native.
          É similar ao div no HTML.
        </Text>
      </View>

      <View style={styles.examplesContainer}>
        {/* Exemplo básico */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Básico</Text>
          <View style={styles.basicView}>
            <Text style={styles.basicText}>View básica com fundo cinza</Text>
          </View>
        </View>

        {/* Exemplo com flexbox */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Flexbox - Row</Text>
          <View style={styles.flexRowView}>
            <View style={[styles.flexItem, { backgroundColor: '#e74c3c' }]}>
              <Text style={styles.flexText}>1</Text>
            </View>
            <View style={[styles.flexItem, { backgroundColor: '#3498db' }]}>
              <Text style={styles.flexText}>2</Text>
            </View>
            <View style={[styles.flexItem, { backgroundColor: '#2ecc71' }]}>
              <Text style={styles.flexText}>3</Text>
            </View>
          </View>
        </View>

        {/* Exemplo com bordas e sombras */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Estilizada</Text>
          <View style={styles.styledView}>
            <Text style={styles.styledText}>
              View com bordas arredondadas, sombra e gradiente
            </Text>
          </View>
        </View>

        {/* Exemplo aninhado */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Views Aninhadas</Text>
          <View style={styles.nestedContainer}>
            <View style={styles.nestedParent}>
              <Text style={styles.nestedText}>View Pai</Text>
              <View style={styles.nestedChild}>
                <Text style={styles.nestedChildText}>View Filha</Text>
              </View>
            </View>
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  
  title: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: theme.colors.primary,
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
  
  basicView: {
    backgroundColor: '#ecf0f1',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
  },
  
  basicText: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.dark,
  },
  
  flexRowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 80,
  },
  
  flexItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
    borderRadius: theme.borderRadius.medium,
  },
  
  flexText: {
    color: 'white',
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
  },
  
  styledView: {
    backgroundColor: '#3498db',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.large,
    borderWidth: 2,
    borderColor: '#2980b9',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    alignItems: 'center',
  },
  
  styledText: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: '600',
    textAlign: 'center',
  },
  
  nestedContainer: {
    alignItems: 'center',
  },
  
  nestedParent: {
    backgroundColor: '#9b59b6',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    width: '80%',
    alignItems: 'center',
  },
  
  nestedText: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    marginBottom: theme.spacing.md,
  },
  
  nestedChild: {
    backgroundColor: '#8e44ad',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.small,
    width: '70%',
    alignItems: 'center',
  },
  
  nestedChildText: {
    color: 'white',
    fontSize: theme.fontSize.small,
  },
});
