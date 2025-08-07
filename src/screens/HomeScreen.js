import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet,
  Dimensions 
} from 'react-native';
import { globalStyles, theme } from '../styles/globalStyles';

const { width } = Dimensions.get('window');

const examples = [
  { id: 1, title: '01. View', subtitle: 'Container básico', screen: 'ViewExample', icon: '📦', color: '#3498db' },
  { id: 2, title: '02. TouchableOpacity', subtitle: 'Botão tocável', screen: 'TouchableOpacityExample', icon: '👆', color: '#2ecc71' },
  { id: 3, title: '03. Image', subtitle: 'Exibição de imagens', screen: 'ImageExample', icon: '🖼️', color: '#9b59b6' },
  { id: 4, title: '04. ScrollView', subtitle: 'Lista rolável', screen: 'ScrollViewExample', icon: '📜', color: '#e67e22' },
  { id: 5, title: '05. useState', subtitle: 'Estado de componente', screen: 'UseStateExample', icon: '🔢', color: '#f39c12' },
  { id: 6, title: '06. useEffect', subtitle: 'Efeitos colaterais', screen: 'UseEffectExample', icon: '⏰', color: '#1abc9c' },
  { id: 7, title: '09. TextInput', subtitle: 'Entrada de texto', screen: 'TextInputExample', icon: '⌨️', color: '#34495e' },
  { id: 8, title: '10. Button', subtitle: 'Botões nativos', screen: 'ButtonExample', icon: '🔘', color: '#e74c3c' },
  { id: 9, title: '11. Text', subtitle: 'Exibição de texto', screen: 'TextExample', icon: '📝', color: '#95a5a6' },
  { id: 10, title: '12. Modal', subtitle: 'Janelas modais', screen: 'ModalExample', icon: '🪟', color: '#8e44ad' },
  { id: 11, title: '14. FlatList', subtitle: 'Lista otimizada', screen: 'FlatListExample', icon: '📋', color: '#2980b9' },
  { id: 12, title: '15. SafeAreaView', subtitle: 'Área segura', screen: 'SafeAreaViewExample', icon: '🛡️', color: '#27ae60' },
  { id: 13, title: '16. ActivityIndicator', subtitle: 'Indicador de loading', screen: 'ActivityIndicatorExample', icon: '⏳', color: '#f1c40f' },
  { id: 14, title: '17. Platform', subtitle: 'Detecção de plataforma', screen: 'PlatformExample', icon: '📱', color: '#d35400' },
  { id: 15, title: '18. Camera', subtitle: 'Acesso à câmera', screen: 'CameraExample', icon: '📷', color: '#c0392b' },
  { id: 16, title: '19. Image Picker', subtitle: 'Seleção de imagens', screen: 'ImagePickerExample', icon: '🎨', color: '#7f8c8d' },
  { id: 17, title: '20. Navigation', subtitle: 'Navegação entre telas', screen: 'LinkExample', icon: '🧭', color: '#16a085' },
];

export default function HomeScreen({ navigation }) {
  const renderExample = (example) => (
    <TouchableOpacity
      key={example.id}
      style={[styles.exampleCard, { borderLeftColor: example.color }]}
      onPress={() => navigation.navigate(example.screen)}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        <View style={[styles.iconContainer, { backgroundColor: example.color + '20' }]}>
          <Text style={styles.icon}>{example.icon}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.exampleTitle}>{example.title}</Text>
          <Text style={styles.exampleSubtitle}>{example.subtitle}</Text>
        </View>
        <Text style={[styles.arrow, { color: example.color }]}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📱 Exemplos React Native</Text>
        <Text style={styles.headerSubtitle}>
          Toque em qualquer item para ver o exemplo em ação
        </Text>
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.grid}>
          {examples.map(renderExample)}
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            💡 Dica: Use o menu lateral (☰) para acessar exemplos de navegação
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    borderBottomLeftRadius: theme.borderRadius.large,
    borderBottomRightRadius: theme.borderRadius.large,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  
  headerTitle: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  
  headerSubtitle: {
    fontSize: theme.fontSize.medium,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  
  scrollView: {
    flex: 1,
  },
  
  scrollContent: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  
  grid: {
    gap: theme.spacing.sm,
  },
  
  exampleCard: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.sm,
    borderLeftWidth: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
  },
  
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: theme.borderRadius.large,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  
  icon: {
    fontSize: 24,
  },
  
  textContainer: {
    flex: 1,
  },
  
  exampleTitle: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.dark,
    marginBottom: 2,
  },
  
  exampleSubtitle: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.gray,
  },
  
  arrow: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  
  footer: {
    marginTop: theme.spacing.lg,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.light,
    borderRadius: theme.borderRadius.medium,
  },
  
  footerText: {
    fontSize: theme.fontSize.small,
    color: theme.colors.gray,
    textAlign: 'center',
    lineHeight: 18,
  },
});
