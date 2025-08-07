import React, { useState } from 'react';
import { View, Text, Modal, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../styles/globalStyles';

export default function ModalExample() {
  const [modalVisible, setModalVisible] = useState(false);
  const [slideModal, setSlideModal] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🪟 Modal</Text>
        <Text style={styles.description}>Componente para janelas modais</Text>
      </View>

      <View style={styles.content}>
        <Button title="🎭 Abrir Modal" onPress={() => setModalVisible(true)} />
        <View style={styles.spacing} />
        <Button title="📋 Modal com Slide" onPress={() => setSlideModal(true)} color="#FF9800" />

        <Modal visible={modalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>🎭 Modal Simples</Text>
              <Text style={styles.modalText}>Este é um modal básico!</Text>
              <Button title="Fechar" onPress={() => setModalVisible(false)} color="#F44336" />
            </View>
          </View>
        </Modal>

        <Modal visible={slideModal} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>📋 Modal com Slide</Text>
              <Text style={styles.modalText}>Modal com animação de slide!</Text>
              <Button title="Fechar" onPress={() => setSlideModal(false)} color="#F44336" />
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.light },
  header: { backgroundColor: 'white', padding: theme.spacing.lg, elevation: 2 },
  title: { fontSize: theme.fontSize.xxlarge, fontWeight: 'bold', color: '#8e44ad', textAlign: 'center', marginBottom: theme.spacing.sm },
  description: { fontSize: theme.fontSize.medium, color: theme.colors.gray, textAlign: 'center' },
  content: { flex: 1, justifyContent: 'center', padding: theme.spacing.lg },
  spacing: { height: theme.spacing.md },
  modalOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: 'white', padding: 30, borderRadius: 15, width: '90%', elevation: 10 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  modalText: { fontSize: 16, marginBottom: 20, textAlign: 'center', color: '#666' },
});
