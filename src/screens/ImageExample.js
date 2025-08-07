import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity,
  ActivityIndicator,
  Alert 
} from 'react-native';
import { globalStyles, theme } from '../styles/globalStyles';

export default function ImageExample() {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleImageError = () => {
    setImageLoading(false);
    setImageError(true);
    Alert.alert('Erro', 'Falha ao carregar a imagem');
  };

  const imageUrls = [
    'https://reactnative.dev/img/tiny_logo.png',
    'https://picsum.photos/200/200?random=1',
    'https://picsum.photos/200/200?random=2',
    'https://picsum.photos/200/200?random=3',
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🖼️ Image Component</Text>
        <Text style={styles.description}>
          Componente para exibir imagens de diferentes fontes: local, URI, base64, etc.
        </Text>
      </View>

      <View style={styles.examplesContainer}>
        
        {/* Logo React Native */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Logo React Native</Text>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Imagem com loading */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Com Loading Indicator</Text>
          <View style={styles.imageContainer}>
            {imageLoading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
                <Text style={styles.loadingText}>Carregando...</Text>
              </View>
            )}
            <Image
              source={{ uri: 'https://picsum.photos/300/200?random=4' }}
              style={[styles.landscapeImage, { opacity: imageLoading ? 0 : 1 }]}
              onLoad={handleImageLoad}
              onError={handleImageError}
              resizeMode="cover"
            />
          </View>
        </View>

        {/* Diferentes modos de resize */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Modos de Redimensionamento</Text>
          
          <View style={styles.resizeModeContainer}>
            <Text style={styles.resizeModeTitle}>cover</Text>
            <Image
              source={{ uri: 'https://picsum.photos/300/200?random=5' }}
              style={styles.resizeImage}
              resizeMode="cover"
            />
          </View>

          <View style={styles.resizeModeContainer}>
            <Text style={styles.resizeModeTitle}>contain</Text>
            <Image
              source={{ uri: 'https://picsum.photos/300/200?random=6' }}
              style={styles.resizeImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.resizeModeContainer}>
            <Text style={styles.resizeModeTitle}>stretch</Text>
            <Image
              source={{ uri: 'https://picsum.photos/300/200?random=7' }}
              style={styles.resizeImage}
              resizeMode="stretch"
            />
          </View>
        </View>

        {/* Galeria de imagens */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Galeria</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.gallery}
          >
            {imageUrls.map((url, index) => (
              <TouchableOpacity 
                key={index}
                style={styles.galleryItem}
                onPress={() => Alert.alert('Imagem', `Imagem ${index + 1} selecionada`)}
              >
                <Image
                  source={{ uri: url }}
                  style={styles.galleryImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Imagem redonda */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Avatar / Imagem Redonda</Text>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: 'https://picsum.photos/150/150?random=8' }}
              style={styles.avatar}
              resizeMode="cover"
            />
            <Text style={styles.avatarText}>Usuário</Text>
          </View>
        </View>

        {/* Imagem com efeitos */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Com Efeitos Visuais</Text>
          <View style={styles.effectsContainer}>
            <View style={styles.effectItem}>
              <Text style={styles.effectTitle}>Sombra</Text>
              <Image
                source={{ uri: 'https://picsum.photos/120/120?random=9' }}
                style={styles.shadowImage}
                resizeMode="cover"
              />
            </View>

            <View style={styles.effectItem}>
              <Text style={styles.effectTitle}>Borda</Text>
              <Image
                source={{ uri: 'https://picsum.photos/120/120?random=10' }}
                style={styles.borderImage}
                resizeMode="cover"
              />
            </View>

            <View style={styles.effectItem}>
              <Text style={styles.effectTitle}>Opacidade</Text>
              <Image
                source={{ uri: 'https://picsum.photos/120/120?random=11' }}
                style={styles.opacityImage}
                resizeMode="cover"
              />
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
    color: '#9b59b6',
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
    paddingBottom: theme.spacing.xl,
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
  
  imageContainer: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.md,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  
  logo: {
    width: 100,
    height: 100,
  },
  
  loadingContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -50 }, { translateY: -25 }],
    zIndex: 1,
    alignItems: 'center',
  },
  
  loadingText: {
    marginTop: theme.spacing.sm,
    color: theme.colors.gray,
    fontSize: theme.fontSize.small,
  },
  
  landscapeImage: {
    width: 300,
    height: 200,
    borderRadius: theme.borderRadius.medium,
  },
  
  resizeModeContainer: {
    marginBottom: theme.spacing.md,
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.md,
    elevation: 1,
  },
  
  resizeModeTitle: {
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  
  resizeImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#f0f0f0',
    borderRadius: theme.borderRadius.small,
  },
  
  gallery: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.sm,
    elevation: 2,
  },
  
  galleryItem: {
    marginRight: theme.spacing.md,
  },
  
  galleryImage: {
    width: 120,
    height: 120,
    borderRadius: theme.borderRadius.medium,
  },
  
  avatarContainer: {
    backgroundColor: 'white',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    elevation: 2,
  },
  
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: theme.spacing.md,
  },
  
  avatarText: {
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    color: theme.colors.dark,
  },
  
  effectsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
    elevation: 2,
  },
  
  effectItem: {
    alignItems: 'center',
  },
  
  effectTitle: {
    fontSize: theme.fontSize.small,
    fontWeight: 'bold',
    color: theme.colors.gray,
    marginBottom: theme.spacing.sm,
  },
  
  shadowImage: {
    width: 80,
    height: 80,
    borderRadius: theme.borderRadius.medium,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  
  borderImage: {
    width: 80,
    height: 80,
    borderRadius: theme.borderRadius.medium,
    borderWidth: 3,
    borderColor: theme.colors.primary,
  },
  
  opacityImage: {
    width: 80,
    height: 80,
    borderRadius: theme.borderRadius.medium,
    opacity: 0.6,
  },
});
