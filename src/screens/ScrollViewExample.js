import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity,
  Dimensions 
} from 'react-native';
import { globalStyles, theme } from '../styles/globalStyles';

const { width } = Dimensions.get('window');

export default function ScrollViewExample() {
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScroll = (event) => {
    const { y } = event.nativeEvent.contentOffset;
    setScrollPosition(Math.round(y));
  };

  const scrollToTop = () => {
    this.scrollViewRef.scrollTo({ x: 0, y: 0, animated: true });
  };

  const scrollToBottom = () => {
    this.scrollViewRef.scrollToEnd({ animated: true });
  };

  const generateItems = (count, prefix) => {
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      title: `${prefix} ${i + 1}`,
      description: `Descrição do item ${i + 1}`,
      color: `hsl(${(i * 40) % 360}, 70%, 60%)`,
    }));
  };

  const verticalItems = generateItems(20, 'Item Vertical');
  const horizontalItems = generateItems(10, 'Card');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📜 ScrollView Component</Text>
        <Text style={styles.description}>
          Componente que permite rolagem de conteúdo vertical ou horizontal.
        </Text>
        <Text style={styles.scrollPosition}>
          Posição do scroll: {scrollPosition}px
        </Text>
      </View>

      <ScrollView 
        ref={ref => this.scrollViewRef = ref}
        style={styles.mainScrollView}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={true}
      >
        
        {/* Scroll Horizontal */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Scroll Horizontal</Text>
          <ScrollView 
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScrollView}
            contentContainerStyle={styles.horizontalContent}
          >
            {horizontalItems.map((item) => (
              <TouchableOpacity 
                key={item.id}
                style={[styles.horizontalCard, { backgroundColor: item.color }]}
                onPress={() => console.log(`Card ${item.id} pressed`)}
              >
                <Text style={styles.horizontalCardTitle}>{item.title}</Text>
                <Text style={styles.horizontalCardDesc}>{item.description}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Lista Vertical */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Lista Vertical</Text>
          {verticalItems.map((item, index) => (
            <View 
              key={item.id}
              style={[
                styles.verticalItem, 
                { backgroundColor: index % 2 === 0 ? '#ecf0f1' : 'white' }
              ]}
            >
              <View style={[styles.itemIndicator, { backgroundColor: item.color }]} />
              <View style={styles.itemContent}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemDescription}>{item.description}</Text>
              </View>
              <Text style={styles.itemNumber}>#{item.id}</Text>
            </View>
          ))}
        </View>

        {/* Seção com diferentes tipos de conteúdo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Conteúdo Misto</Text>
          
          <View style={styles.mixedContent}>
            <View style={styles.textBlock}>
              <Text style={styles.blockTitle}>📝 Texto Longo</Text>
              <Text style={styles.blockText}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris 
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in 
                reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
                pariatur. Excepteur sint occaecat cupidatat non proident, sunt in 
                culpa qui officia deserunt mollit anim id est laborum.
              </Text>
            </View>

            <View style={styles.statsGrid}>
              <View style={[styles.statCard, { backgroundColor: '#e74c3c' }]}>
                <Text style={styles.statNumber}>127</Text>
                <Text style={styles.statLabel}>Downloads</Text>
              </View>
              <View style={[styles.statCard, { backgroundColor: '#3498db' }]}>
                <Text style={styles.statNumber}>42</Text>
                <Text style={styles.statLabel}>Usuários</Text>
              </View>
              <View style={[styles.statCard, { backgroundColor: '#2ecc71' }]}>
                <Text style={styles.statNumber}>98%</Text>
                <Text style={styles.statLabel}>Satisfação</Text>
              </View>
              <View style={[styles.statCard, { backgroundColor: '#f39c12' }]}>
                <Text style={styles.statNumber}>4.8</Text>
                <Text style={styles.statLabel}>Avaliação</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Botões de controle */}
        <View style={styles.controls}>
          <TouchableOpacity 
            style={styles.controlButton}
            onPress={scrollToTop}
          >
            <Text style={styles.controlButtonText}>⬆️ Ir para o Topo</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.controlButton, { backgroundColor: theme.colors.danger }]}
            onPress={scrollToBottom}
          >
            <Text style={styles.controlButtonText}>⬇️ Ir para o Final</Text>
          </TouchableOpacity>
        </View>

        {/* Espaçamento final */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>🎉 Fim do conteúdo!</Text>
        </View>

      </ScrollView>
    </View>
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
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  
  title: {
    fontSize: theme.fontSize.xxlarge,
    fontWeight: 'bold',
    color: '#e67e22',
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  
  description: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.gray,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: theme.spacing.sm,
  },
  
  scrollPosition: {
    fontSize: theme.fontSize.small,
    color: theme.colors.primary,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  
  mainScrollView: {
    flex: 1,
  },
  
  section: {
    marginBottom: theme.spacing.lg,
  },
  
  sectionTitle: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.dark,
    padding: theme.spacing.md,
    backgroundColor: 'white',
    marginBottom: theme.spacing.sm,
  },
  
  horizontalScrollView: {
    backgroundColor: 'white',
    elevation: 2,
  },
  
  horizontalContent: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  
  horizontalCard: {
    width: 150,
    height: 120,
    marginRight: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  
  horizontalCardTitle: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: theme.spacing.xs,
  },
  
  horizontalCardDesc: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: theme.fontSize.small,
    textAlign: 'center',
  },
  
  verticalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    marginBottom: 1,
  },
  
  itemIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: theme.spacing.md,
  },
  
  itemContent: {
    flex: 1,
  },
  
  itemTitle: {
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    color: theme.colors.dark,
    marginBottom: 2,
  },
  
  itemDescription: {
    fontSize: theme.fontSize.small,
    color: theme.colors.gray,
  },
  
  itemNumber: {
    fontSize: theme.fontSize.small,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  
  mixedContent: {
    backgroundColor: 'white',
    margin: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.lg,
    elevation: 2,
  },
  
  textBlock: {
    marginBottom: theme.spacing.lg,
  },
  
  blockTitle: {
    fontSize: theme.fontSize.large,
    fontWeight: 'bold',
    color: theme.colors.dark,
    marginBottom: theme.spacing.md,
  },
  
  blockText: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.gray,
    lineHeight: 24,
    textAlign: 'justify',
  },
  
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  
  statCard: {
    width: '48%',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
    elevation: 2,
  },
  
  statNumber: {
    fontSize: theme.fontSize.xlarge,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: theme.spacing.xs,
  },
  
  statLabel: {
    fontSize: theme.fontSize.small,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
  },
  
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: theme.spacing.md,
    backgroundColor: 'white',
    marginVertical: theme.spacing.md,
    elevation: 2,
  },
  
  controlButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    elevation: 2,
  },
  
  controlButtonText: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
  },
  
  footer: {
    padding: theme.spacing.xl,
    alignItems: 'center',
    backgroundColor: 'white',
    margin: theme.spacing.md,
    borderRadius: theme.borderRadius.medium,
    elevation: 2,
  },
  
  footerText: {
    fontSize: theme.fontSize.large,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
});
