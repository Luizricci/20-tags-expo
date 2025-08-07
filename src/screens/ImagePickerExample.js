import React, { useState } from 'react';
import { View, Text, Button, Image, StyleSheet, Alert, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { theme } from '../styles/globalStyles';

export default function ImagePickerExample() {
  const [selectedImage, setSelectedImage] = useState(null);

  const pickImageFromLibrary = async () => {
    try {
      // Solicitar permissão para acessar a galeria
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (permissionResult.granted === false) {
        Alert.alert('Permissão necessária', 'É necessário permitir acesso à galeria de fotos.');
        return;
      }

      // Abrir a galeria
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível acessar a galeria de fotos.');
    }
  };

  const takePhoto = async () => {
    try {
      // Solicitar permissão para usar a câmera
      const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
      
      if (permissionResult.granted === false) {
        Alert.alert('Permissão necessária', 'É necessário permitir acesso à câmera.');
        return;
      }

      // Abrir a câmera
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível abrir a câmera.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📷 Image Picker</Text>
        <Text style={styles.description}>
          Selecione uma imagem da galeria ou tire uma foto
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.buttonContainer}>
          <Button
            title="📱 Galeria de Fotos"
            onPress={pickImageFromLibrary}
            color={theme.colors.primary}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="📸 Tirar Foto"
            onPress={takePhoto}
            color={theme.colors.secondary}
          />
        </View>

        {selectedImage && (
          <View style={styles.imageContainer}>
            <Text style={styles.imageLabel}>Imagem selecionada:</Text>
            <Image source={{ uri: selectedImage }} style={styles.selectedImage} />
            <Button
              title="🗑️ Remover Imagem"
              onPress={() => setSelectedImage(null)}
              color={theme.colors.danger}
            />
          </View>
        )}

        {!selectedImage && (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>
              📷 Nenhuma imagem selecionada
            </Text>
            <Text style={styles.placeholderSubtext}>
              Use os botões acima para selecionar uma imagem
            </Text>
          </View>
        )}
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
  buttonContainer: {
    marginBottom: theme.spacing.medium,
    borderRadius: theme.borderRadius,
    overflow: 'hidden',
  },
  imageContainer: {
    marginTop: theme.spacing.large,
    alignItems: 'center',
  },
  imageLabel: {
    fontSize: theme.typography.sizes.body,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text,
    marginBottom: theme.spacing.medium,
  },
  selectedImage: {
    width: 300,
    height: 225,
    borderRadius: theme.borderRadius,
    marginBottom: theme.spacing.medium,
    resizeMode: 'cover',
  },
  placeholderContainer: {
    marginTop: theme.spacing.large,
    padding: theme.spacing.large,
    backgroundColor: theme.colors.lightGray,
    borderRadius: theme.borderRadius,
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: theme.typography.sizes.body,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.small,
  },
  placeholderSubtext: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});
