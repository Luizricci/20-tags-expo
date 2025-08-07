import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import { Camera } from 'expo-camera';
import { theme } from '../styles/globalStyles';

export default function CameraExample() {
  const [hasPermission, setHasPermission] = useState(null);
  const [cameraRef, setCameraRef] = useState(null);

  const askForPermission = async () => {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível acessar a câmera');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📷 Camera</Text>
        <Text style={styles.description}>Acesso à câmera do dispositivo</Text>
      </View>

      <View style={styles.content}>
        {hasPermission === null ? (
          <View style={styles.permissionContainer}>
            <Text style={styles.permissionText}>Permissão necessária para usar a câmera</Text>
            <Button title="Solicitar Permissão" onPress={askForPermission} />
          </View>
        ) : hasPermission === false ? (
          <View style={styles.permissionContainer}>
            <Text style={styles.errorText}>❌ Sem permissão para usar a câmera</Text>
            <Button title="Tentar Novamente" onPress={askForPermission} />
          </View>
        ) : (
          <View style={styles.cameraContainer}>
            <Text style={styles.successText}>✅ Câmera autorizada!</Text>
            <Text style={styles.infoText}>
              A câmera está pronta para uso. Em um app real, você veria a preview aqui.
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background 
  },
  header: { 
    backgroundColor: theme.colors.white, 
    padding: theme.spacing.large, 
    elevation: 2 
  },
  title: { 
    fontSize: theme.fontSize.xxlarge, 
    fontWeight: 'bold', 
    color: theme.colors.danger, 
    textAlign: 'center', 
    marginBottom: theme.spacing.small 
  },
  description: { 
    fontSize: theme.fontSize.medium, 
    color: theme.colors.gray, 
    textAlign: 'center' 
  },
  content: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: theme.spacing.large 
  },
  permissionContainer: { 
    alignItems: 'center' 
  },
  permissionText: { 
    fontSize: theme.fontSize.medium, 
    textAlign: 'center', 
    marginBottom: theme.spacing.large, 
    color: theme.colors.textSecondary 
  },
  errorText: { 
    fontSize: theme.fontSize.medium, 
    textAlign: 'center', 
    marginBottom: theme.spacing.large, 
    color: theme.colors.danger 
  },
  cameraContainer: { 
    alignItems: 'center', 
    backgroundColor: theme.colors.white, 
    padding: theme.spacing.xl, 
    borderRadius: theme.borderRadius, 
    elevation: 3 
  },
  successText: { 
    fontSize: theme.fontSize.large, 
    fontWeight: 'bold', 
    color: theme.colors.success, 
    marginBottom: theme.spacing.medium 
  },
  infoText: { 
    fontSize: theme.fontSize.small, 
    textAlign: 'center', 
    color: theme.colors.textSecondary, 
    lineHeight: 20 
  },
});
