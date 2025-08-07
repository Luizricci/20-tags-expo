import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';
import { theme } from '../styles/globalStyles';

export default function TextInputExample() {
  const [text, setText] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [multiline, setMultiline] = useState('');

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⌨️ TextInput</Text>
        <Text style={styles.description}>Componente para entrada de texto</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>Nome:</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          value={text}
          onChangeText={setText}
        />
        <Text style={styles.result}>Resultado: {text}</Text>

        <Text style={styles.label}>Email:</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Text style={styles.label}>Senha:</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Text style={styles.label}>Texto longo:</Text>
        <TextInput
          style={[styles.input, styles.multilineInput]}
          placeholder="Digite um texto longo..."
          value={multiline}
          onChangeText={setMultiline}
          multiline
          numberOfLines={4}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.light },
  header: { backgroundColor: 'white', padding: theme.spacing.lg, elevation: 2 },
  title: { fontSize: theme.fontSize.xxlarge, fontWeight: 'bold', color: '#34495e', textAlign: 'center', marginBottom: theme.spacing.sm },
  description: { fontSize: theme.fontSize.medium, color: theme.colors.gray, textAlign: 'center' },
  content: { padding: theme.spacing.lg },
  label: { fontSize: theme.fontSize.medium, fontWeight: 'bold', marginBottom: theme.spacing.sm, color: theme.colors.dark },
  input: { borderWidth: 2, borderColor: '#bdc3c7', borderRadius: theme.borderRadius.medium, padding: theme.spacing.md, marginBottom: theme.spacing.md, fontSize: theme.fontSize.medium, backgroundColor: 'white' },
  multilineInput: { height: 100, textAlignVertical: 'top' },
  result: { fontSize: theme.fontSize.medium, color: theme.colors.primary, marginBottom: theme.spacing.lg },
});
