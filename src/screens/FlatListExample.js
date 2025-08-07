import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { theme } from '../styles/globalStyles';

const DATA = [
  { id: '1', title: 'Primeiro item', subtitle: 'Descrição do primeiro item', color: '#e3f2fd' },
  { id: '2', title: 'Segundo item', subtitle: 'Descrição do segundo item', color: '#f3e5f5' },
  { id: '3', title: 'Terceiro item', subtitle: 'Descrição do terceiro item', color: '#e8f5e8' },
  { id: '4', title: 'Quarto item', subtitle: 'Descrição do quarto item', color: '#fff3e0' },
  { id: '5', title: 'Quinto item', subtitle: 'Descrição do quinto item', color: '#fce4ec' },
];

export default function FlatListExample() {
  const renderItem = ({ item, index }) => (
    <View style={[styles.item, { backgroundColor: item.color }]}>
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
      <Text style={styles.itemIndex}>#{index + 1}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📋 FlatList Example</Text>
      <FlatList
        data={DATA}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.light },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', padding: 20, backgroundColor: '#2196F3', color: 'white' },
  item: { padding: 20, marginHorizontal: 10, borderRadius: 8, elevation: 2 },
  itemTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  itemSubtitle: { fontSize: 14, color: '#666', marginTop: 5 },
  itemIndex: { fontSize: 12, color: '#999', marginTop: 5, fontStyle: 'italic' },
  separator: { height: 10 },
});
