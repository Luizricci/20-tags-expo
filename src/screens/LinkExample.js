import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, Alert, ScrollView, Linking, TouchableOpacity } from 'react-native';
import { theme } from '../styles/globalStyles';

export default function LinkExample() {
  const [linkStatus, setLinkStatus] = useState('');

  const openWebsite = async (url) => {
    try {
      const supported = await Linking.canOpenURL(url);
      
      if (supported) {
        await Linking.openURL(url);
        setLinkStatus(`✅ Link aberto: ${url}`);
      } else {
        setLinkStatus(`❌ Não é possível abrir: ${url}`);
        Alert.alert('Erro', `Não é possível abrir o link: ${url}`);
      }
    } catch (error) {
      setLinkStatus(`❌ Erro ao abrir: ${url}`);
      Alert.alert('Erro', `Erro ao tentar abrir o link: ${error.message}`);
    }
  };

  const makePhoneCall = async (phoneNumber) => {
    try {
      const url = `tel:${phoneNumber}`;
      const supported = await Linking.canOpenURL(url);
      
      if (supported) {
        await Linking.openURL(url);
        setLinkStatus(`📞 Ligando para: ${phoneNumber}`);
      } else {
        setLinkStatus(`❌ Não é possível ligar para: ${phoneNumber}`);
        Alert.alert('Erro', 'Seu dispositivo não suporta chamadas telefônicas.');
      }
    } catch (error) {
      setLinkStatus(`❌ Erro ao ligar: ${phoneNumber}`);
      Alert.alert('Erro', `Erro ao tentar fazer a ligação: ${error.message}`);
    }
  };

  const sendEmail = async (email) => {
    try {
      const url = `mailto:${email}`;
      const supported = await Linking.canOpenURL(url);
      
      if (supported) {
        await Linking.openURL(url);
        setLinkStatus(`📧 Enviando email para: ${email}`);
      } else {
        setLinkStatus(`❌ Não é possível enviar email para: ${email}`);
        Alert.alert('Erro', 'Seu dispositivo não tem um cliente de email configurado.');
      }
    } catch (error) {
      setLinkStatus(`❌ Erro ao enviar email: ${email}`);
      Alert.alert('Erro', `Erro ao tentar enviar email: ${error.message}`);
    }
  };

  const openMaps = async (address) => {
    try {
      const url = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
      const supported = await Linking.canOpenURL(url);
      
      if (supported) {
        await Linking.openURL(url);
        setLinkStatus(`🗺️ Abrindo mapa para: ${address}`);
      } else {
        setLinkStatus(`❌ Não é possível abrir mapa para: ${address}`);
        Alert.alert('Erro', 'Não é possível abrir o mapa.');
      }
    } catch (error) {
      setLinkStatus(`❌ Erro ao abrir mapa: ${address}`);
      Alert.alert('Erro', `Erro ao tentar abrir o mapa: ${error.message}`);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🔗 Linking</Text>
        <Text style={styles.description}>
          Abra links externos, faça ligações, envie emails e mais
        </Text>
      </View>

      <View style={styles.content}>
        {linkStatus ? (
          <View style={styles.statusContainer}>
            <Text style={styles.statusText}>{linkStatus}</Text>
            <TouchableOpacity 
              style={styles.clearButton}
              onPress={() => setLinkStatus('')}
            >
              <Text style={styles.clearButtonText}>Limpar Status</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🌐 Websites</Text>
          <View style={styles.buttonContainer}>
            <Button
              title="📱 React Native Docs"
              onPress={() => openWebsite('https://reactnative.dev')}
              color={theme.colors.primary}
            />
          </View>
          <View style={styles.buttonContainer}>
            <Button
              title="⚛️ Expo Docs"
              onPress={() => openWebsite('https://docs.expo.dev')}
              color={theme.colors.secondary}
            />
          </View>
          <View style={styles.buttonContainer}>
            <Button
              title="🐙 GitHub"
              onPress={() => openWebsite('https://github.com')}
              color={theme.colors.success}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📞 Ligações</Text>
          <View style={styles.buttonContainer}>
            <Button
              title="🚨 Emergência (190)"
              onPress={() => makePhoneCall('190')}
              color={theme.colors.danger}
            />
          </View>
          <View style={styles.buttonContainer}>
            <Button
              title="🏥 SAMU (192)"
              onPress={() => makePhoneCall('192')}
              color={theme.colors.warning}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📧 Email</Text>
          <View style={styles.buttonContainer}>
            <Button
              title="✉️ Enviar Email de Teste"
              onPress={() => sendEmail('exemplo@teste.com')}
              color={theme.colors.info}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🗺️ Mapas</Text>
          <View style={styles.buttonContainer}>
            <Button
              title="🏢 Times Square, NYC"
              onPress={() => openMaps('Times Square, New York')}
              color={theme.colors.primary}
            />
          </View>
          <View style={styles.buttonContainer}>
            <Button
              title="🗽 Cristo Redentor, RJ"
              onPress={() => openMaps('Cristo Redentor, Rio de Janeiro')}
              color={theme.colors.success}
            />
          </View>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>ℹ️ Informações</Text>
          <Text style={styles.infoText}>
            • Links externos abrirão no navegador padrão
          </Text>
          <Text style={styles.infoText}>
            • Ligações só funcionam em dispositivos com suporte
          </Text>
          <Text style={styles.infoText}>
            • Emails precisam de um cliente configurado
          </Text>
          <Text style={styles.infoText}>
            • Mapas abrirão no app de mapas padrão
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.large,
    alignItems: 'center',
  },
  title: {
    fontSize: theme.typography.sizes.title,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.white,
    marginBottom: theme.spacing.small,
  },
  description: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.white,
    textAlign: 'center',
    opacity: 0.9,
  },
  content: {
    padding: theme.spacing.large,
  },
  statusContainer: {
    backgroundColor: theme.colors.lightGray,
    padding: theme.spacing.medium,
    borderRadius: theme.borderRadius,
    marginBottom: theme.spacing.medium,
    alignItems: 'center',
  },
  statusText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.small,
  },
  clearButton: {
    backgroundColor: theme.colors.textSecondary,
    paddingHorizontal: theme.spacing.medium,
    paddingVertical: theme.spacing.small,
    borderRadius: theme.borderRadius,
  },
  clearButtonText: {
    color: theme.colors.white,
    fontSize: theme.typography.sizes.small,
  },
  section: {
    marginBottom: theme.spacing.large,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.subtitle,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.medium,
  },
  buttonContainer: {
    marginBottom: theme.spacing.small,
    borderRadius: theme.borderRadius,
    overflow: 'hidden',
  },
  infoBox: {
    backgroundColor: theme.colors.info + '20',
    padding: theme.spacing.medium,
    borderRadius: theme.borderRadius,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.info,
  },
  infoTitle: {
    fontSize: theme.typography.sizes.body,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.info,
    marginBottom: theme.spacing.small,
  },
  infoText: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.text,
    marginBottom: 2,
  },
});
