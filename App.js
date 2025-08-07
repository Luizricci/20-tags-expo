import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainNavigator from './src/navigation/MainNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <MainNavigator />
    </NavigationContainer>
  );
}
/*
=========================================================================
01. VIEW - FIM
=========================================================================
*/
/*
=========================================================================
02. TOUCHABLEOPACITY - INÍCIO
=========================================================================
*/
/*
import { TouchableOpacity, Text, Alert, View } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <TouchableOpacity 
        onPress={() => Alert.alert('Clicou!', 'TouchableOpacity funcionando!')} 
        style={{ 
          padding: 20, 
          backgroundColor: 'skyblue', 
          borderRadius: 8,
          elevation: 3,
          shadowOffset: { width: 1, height: 1 },
          shadowColor: '#333',
          shadowOpacity: 0.3,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: 'white' }}>
          02. TOQUE AQUI - TouchableOpacity
        </Text>
      </TouchableOpacity>
    </View>
  );
}
*/
/*
=========================================================================
02. TOUCHABLEOPACITY - FIM
=========================================================================
*/

/*
=========================================================================
03. IMAGE - INÍCIO
=========================================================================
*/
/*
import { Image, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 20 }}>
        03. EXEMPLO IMAGE
      </Text>
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={{ width: 100, height: 100, marginBottom: 10 }}
      />
      <Text>Logo do React Native</Text>
    </View>
  );
}
*/
/*
=========================================================================
03. IMAGE - FIM
=========================================================================
*/

/*
=========================================================================
04. SCROLLVIEW - INÍCIO
=========================================================================
*/
/*
import { ScrollView, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 20, backgroundColor: '#f0f0f0' }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', textAlign: 'center' }}>
          04. EXEMPLO SCROLLVIEW
        </Text>
      </View>
      <ScrollView style={{ padding: 20 }}>
        {[...Array(20).keys()].map(i => (
          <View key={i} style={{ 
            padding: 15, 
            marginVertical: 5, 
            backgroundColor: i % 2 === 0 ? '#e3f2fd' : '#f3e5f5',
            borderRadius: 8 
          }}>
            <Text style={{ fontSize: 16 }}>Item {i + 1} - Role para ver mais itens</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
*/
/*
=========================================================================
04. SCROLLVIEW - FIM
=========================================================================
*/

/*
=========================================================================
05. USESTATE (CONTADOR) - INÍCIO
=========================================================================
*/
/*
import React, { useState } from 'react';
import { View, Button, Text } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);
  
  return (
    <View style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center', 
      padding: 20,
      backgroundColor: '#f5f5f5'
    }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>
        05. EXEMPLO useState
      </Text>
      <Text style={{ fontSize: 48, fontWeight: 'bold', color: '#2196F3', marginBottom: 30 }}>
        {count}
      </Text>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Button title="➖ Decrementar" onPress={() => setCount(count - 1)} />
        <Button title="➕ Incrementar" onPress={() => setCount(count + 1)} />
      </View>
      <Button 
        title="🔄 Reset" 
        onPress={() => setCount(0)} 
        color="#FF5722"
        style={{ marginTop: 10 }}
      />
    </View>
  );
}
*/
/*
=========================================================================
05. USESTATE (CONTADOR) - FIM
=========================================================================
*/

/*
=========================================================================
06. USEEFFECT (RELÓGIO) - INÍCIO
=========================================================================
*/
/*
import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';

export default function App() {
  const [hora, setHora] = useState(new Date().toLocaleTimeString());
  const [data, setData] = useState(new Date().toLocaleDateString());

  useEffect(() => {
    const timer = setInterval(() => {
      const agora = new Date();
      setHora(agora.toLocaleTimeString());
      setData(agora.toLocaleDateString());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center', 
      padding: 20,
      backgroundColor: '#1a1a1a'
    }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white', marginBottom: 20 }}>
        06. EXEMPLO useEffect
      </Text>
      <Text style={{ fontSize: 18, color: '#81C784', marginBottom: 10 }}>
        Data: {data}
      </Text>
      <Text style={{ 
        fontSize: 36, 
        fontWeight: 'bold', 
        color: '#64B5F6',
        fontFamily: 'monospace'
      }}>
        {hora}
      </Text>
      <Text style={{ fontSize: 14, color: '#ccc', marginTop: 20 }}>
        Relógio atualizado a cada segundo
      </Text>
    </View>
  );
}
*/
/*
=========================================================================
06. USEEFFECT (RELÓGIO) - FIM
=========================================================================
*/

/*
=========================================================================
07. STACK NAVIGATOR - INÍCIO (Descomente este bloco para testar)
AVISO: Precisa das dependências @react-navigation/native e @react-navigation/stack instaladas
=========================================================================
*/
/*
import * as React from 'react';
import { Button, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        07. STACK NAVIGATOR
      </Text>
      <Text style={{ fontSize: 18, marginBottom: 30, textAlign: 'center' }}>
        Tela Home
      </Text>
      <Button 
        title="📱 Ir para Detalhes" 
        onPress={() => navigation.navigate('Details')} 
      />
    </View>
  );
}

function DetailsScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        Tela de Detalhes
      </Text>
      <Text style={{ fontSize: 16, marginBottom: 30, textAlign: 'center' }}>
        Esta é a segunda tela da navegação Stack
      </Text>
      <Button 
        title="⬅️ Voltar" 
        onPress={() => navigation.goBack()} 
      />
    </View>
  );
}

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: '🏠 Início' }}
        />
        <Stack.Screen 
          name="Details" 
          component={DetailsScreen} 
          options={{ title: '📋 Detalhes' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
*/
/*
=========================================================================
07. STACK NAVIGATOR - FIM
=========================================================================
*/

/*
=========================================================================
08. TAB NAVIGATOR - INÍCIO (Descomente este bloco para testar)
AVISO: Precisa das dependências @react-navigation/native e @react-navigation/bottom-tabs instaladas
=========================================================================
*/
/*
import * as React from 'react';
import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

function HomeTab() {
  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        08. TAB NAVIGATOR
      </Text>
      <Text style={{ fontSize: 18, textAlign: 'center' }}>
        🏠 Aba Home
      </Text>
      <Text style={{ fontSize: 14, color: '#666', marginTop: 10, textAlign: 'center' }}>
        Toque na aba "Configurações" abaixo para navegar
      </Text>
    </View>
  );
}

function SettingsTab() {
  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        ⚙️ Configurações
      </Text>
      <Text style={{ fontSize: 16, textAlign: 'center' }}>
        Esta é a aba de configurações
      </Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#2196F3',
          tabBarInactiveTintColor: '#757575',
        }}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeTab}
          options={{ 
            title: '🏠 Home',
            headerTitle: '🏠 Página Inicial'
          }}
        />
        <Tab.Screen 
          name="Settings" 
          component={SettingsTab}
          options={{ 
            title: '⚙️ Config',
            headerTitle: '⚙️ Configurações'
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
*/
/*
=========================================================================
08. TAB NAVIGATOR - FIM
=========================================================================
*/

/*
=========================================================================
09. TEXTINPUT - INÍCIO
=========================================================================
*/
/*
import React, { useState } from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';

export default function App() {
  const [texto, setTexto] = useState('');
  const [email, setEmail] = useState('');
  
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>09. EXEMPLO TextInput</Text>
      
      <Text style={styles.label}>Nome:</Text>
      <TextInput
        placeholder="Digite seu nome aqui"
        value={texto}
        onChangeText={setTexto}
        style={styles.input}
      />
      
      <Text style={styles.label}>Email:</Text>
      <TextInput
        placeholder="Digite seu email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        style={styles.input}
      />
      
      <View style={styles.resultado}>
        <Text style={styles.labelResultado}>Nome digitado:</Text>
        <Text style={styles.textoResultado}>{texto || '(nenhum)'}</Text>
        
        <Text style={styles.labelResultado}>Email digitado:</Text>
        <Text style={styles.textoResultado}>{email || '(nenhum)'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center'
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333'
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#555'
  },
  input: {
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: 'white'
  },
  resultado: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#e3f2fd',
    borderRadius: 8
  },
  labelResultado: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976D2',
    marginTop: 10
  },
  textoResultado: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5
  }
});
*/
/*
=========================================================================
09. TEXTINPUT - FIM
=========================================================================
*/

/*
=========================================================================
10. BUTTON - INÍCIO
=========================================================================
*/
/*
import { Button, View, Alert, Text } from 'react-native';

export default function App() {
  const mostrarAlerta = (tipo) => {
    Alert.alert(
      'Botão Pressionado!', 
      `Você clicou no botão ${tipo}`,
      [
        { text: 'OK', onPress: () => console.log('OK Pressed') }
      ]
    );
  };

  return (
    <View style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center', 
      padding: 20,
      backgroundColor: '#fafafa'
    }}>
      <Text style={{ 
        fontSize: 24, 
        fontWeight: 'bold', 
        marginBottom: 40,
        textAlign: 'center'
      }}>
        10. EXEMPLO Button
      </Text>
      
      <View style={{ width: '100%', gap: 15 }}>
        <Button 
          title="🔵 Botão Azul" 
          onPress={() => mostrarAlerta('Azul')} 
        />
        
        <Button 
          title="🟢 Botão Verde" 
          onPress={() => mostrarAlerta('Verde')} 
          color="#4CAF50"
        />
        
        <Button 
          title="🔴 Botão Vermelho" 
          onPress={() => mostrarAlerta('Vermelho')} 
          color="#F44336"
        />
        
        <Button 
          title="🟡 Botão Amarelo" 
          onPress={() => mostrarAlerta('Amarelo')} 
          color="#FF9800"
        />
      </View>
      
      <Text style={{ 
        fontSize: 14, 
        color: '#666', 
        marginTop: 30,
        textAlign: 'center'
      }}>
        Toque em qualquer botão para ver o alerta
      </Text>
    </View>
  );
}
*/
/*
=========================================================================
10. BUTTON - FIM
=========================================================================
*/

/*
=========================================================================
14. FLATLIST - INÍCIO
=========================================================================
*/
/*
import React from 'react';
import { FlatList, Text, View, StyleSheet } from 'react-native';

const DATA = [
  { id: '1', title: 'Primeiro item', subtitle: 'Descrição do primeiro item', color: '#e3f2fd' },
  { id: '2', title: 'Segundo item', subtitle: 'Descrição do segundo item', color: '#f3e5f5' },
  { id: '3', title: 'Terceiro item', subtitle: 'Descrição do terceiro item', color: '#e8f5e8' },
  { id: '4', title: 'Quarto item', subtitle: 'Descrição do quarto item', color: '#fff3e0' },
  { id: '5', title: 'Quinto item', subtitle: 'Descrição do quinto item', color: '#fce4ec' },
  { id: '6', title: 'Sexto item', subtitle: 'Descrição do sexto item', color: '#f1f8e9' },
  { id: '7', title: 'Sétimo item', subtitle: 'Descrição do sétimo item', color: '#e0f2f1' },
  { id: '8', title: 'Oitavo item', subtitle: 'Descrição do oitavo item', color: '#e8eaf6' },
];

export default function App() {
  const renderItem = ({ item, index }) => (
    <View style={[styles.item, { backgroundColor: item.color }]}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
      <Text style={styles.index}>Item #{index + 1}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>14. EXEMPLO FlatList</Text>
      <FlatList
        data={DATA}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={true}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 20,
    backgroundColor: '#2196F3',
    color: 'white'
  },
  item: {
    padding: 20,
    marginHorizontal: 10,
    borderRadius: 8,
    elevation: 2,
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5
  },
  index: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
    fontStyle: 'italic'
  },
  separator: {
    height: 10
  }
});
*/
/*
=========================================================================
14. FLATLIST - FIM
=========================================================================
*/

/*
=========================================================================
15. SAFEAREAVIEW - INÍCIO
=========================================================================
*/
/*
import { SafeAreaView, Text, View, ScrollView } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#2196F3' }}>
      <ScrollView style={{ flex: 1 }}>
        <View style={{ 
          flex: 1, 
          justifyContent: 'center', 
          alignItems: 'center',
          padding: 20,
          minHeight: '100%'
        }}>
          <Text style={{ 
            fontSize: 24, 
            fontWeight: 'bold', 
            color: 'white',
            textAlign: 'center',
            marginBottom: 30
          }}>
            15. EXEMPLO SafeAreaView
          </Text>
          
          <View style={{
            backgroundColor: 'white',
            padding: 20,
            borderRadius: 15,
            width: '100%',
            maxWidth: 300
          }}>
            <Text style={{ 
              fontSize: 18, 
              fontWeight: 'bold',
              textAlign: 'center',
              marginBottom: 15,
              color: '#333'
            }}>
              ✅ Área Segura
            </Text>
            <Text style={{ 
              fontSize: 14, 
              textAlign: 'center',
              color: '#666',
              lineHeight: 20
            }}>
              Este conteúdo está dentro de uma SafeAreaView, garantindo que não fique sob o notch, barra de status ou indicadores de navegação do dispositivo.
            </Text>
          </View>
          
          <Text style={{ 
            fontSize: 12, 
            color: 'rgba(255,255,255,0.8)',
            textAlign: 'center',
            marginTop: 30,
            paddingHorizontal: 20
          }}>
            � Especialmente importante em iPhones com notch e dispositivos Android com navegação por gestos
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
*/
/*
=========================================================================
15. SAFEAREAVIEW - FIM
=========================================================================
*/

/*
=========================================================================
16. ACTIVITYINDICATOR - INÍCIO
=========================================================================
*/
/*
import React, { useState, useEffect } from 'react';
import { ActivityIndicator, View, Text, Button } from 'react-native';

export default function App() {
  const [carregando, setCarregando] = useState(false);
  const [dados, setDados] = useState(null);

  const simularCarregamento = () => {
    setCarregando(true);
    setDados(null);
    
    // Simula uma requisição que demora 3 segundos
    setTimeout(() => {
      setDados('Dados carregados com sucesso! 🎉');
      setCarregando(false);
    }, 3000);
  };

  return (
    <View style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center',
      padding: 20,
      backgroundColor: '#fafafa'
    }}>
      <Text style={{ 
        fontSize: 24, 
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 40,
        color: '#333'
      }}>
        16. EXEMPLO ActivityIndicator
      </Text>
      
      {carregando ? (
        <View style={{ alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={{ 
            marginTop: 20, 
            fontSize: 16,
            color: '#666'
          }}>
            Carregando dados...
          </Text>
          <ActivityIndicator 
            size="small" 
            color="#FF9800" 
            style={{ marginTop: 20 }}
          />
        </View>
      ) : (
        <View style={{ alignItems: 'center', width: '100%' }}>
          {dados ? (
            <View style={{
              backgroundColor: '#e8f5e8',
              padding: 20,
              borderRadius: 10,
              marginBottom: 30,
              width: '100%'
            }}>
              <Text style={{ 
                fontSize: 16, 
                textAlign: 'center',
                color: '#2e7d32'
              }}>
                {dados}
              </Text>
            </View>
          ) : (
            <Text style={{ 
              fontSize: 16, 
              textAlign: 'center',
              marginBottom: 30,
              color: '#666'
            }}>
              Clique no botão para simular carregamento
            </Text>
          )}
          
          <Button 
            title="🔄 Simular Carregamento" 
            onPress={simularCarregamento} 
          />
        </View>
      )}
    </View>
  );
}
*/
/*
=========================================================================
16. ACTIVITYINDICATOR - FIM
=========================================================================
*/

/*
=========================================================================
17. PLATFORM - INÍCIO
=========================================================================
*/
/*
import { Platform, Text, View, StyleSheet } from 'react-native';

export default function App() {
  const getPlatformIcon = () => {
    switch(Platform.OS) {
      case 'ios': return '📱';
      case 'android': return '🤖';
      case 'web': return '🌐';
      default: return '💻';
    }
  };

  const getPlatformName = () => {
    switch(Platform.OS) {
      case 'ios': return 'iOS';
      case 'android': return 'Android';
      case 'web': return 'Web';
      default: return 'Desconhecido';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        17. EXEMPLO Platform
      </Text>
      
      <View style={styles.card}>
        <Text style={styles.icon}>
          {getPlatformIcon()}
        </Text>
        
        <Text style={styles.platformText}>
          Plataforma: {getPlatformName()}
        </Text>
        
        <Text style={styles.detailText}>
          OS: {Platform.OS}
        </Text>
        
        {Platform.Version && (
          <Text style={styles.detailText}>
            Versão: {Platform.Version}
          </Text>
        )}
        
        {Platform.isPad !== undefined && (
          <Text style={styles.detailText}>
            iPad: {Platform.isPad ? 'Sim' : 'Não'}
          </Text>
        )}
        
        {Platform.isTV !== undefined && (
          <Text style={styles.detailText}>
            TV: {Platform.isTV ? 'Sim' : 'Não'}
          </Text>
        )}
      </View>
      
      <Text style={styles.description}>
        O componente Platform permite detectar em qual plataforma o app está rodando e adaptar o comportamento accordingly.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f0f0'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
    color: '#333'
  },
  card: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    marginBottom: 30,
    minWidth: 250
  },
  icon: {
    fontSize: 48,
    marginBottom: 20
  },
  platformText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 15
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    lineHeight: 20,
    paddingHorizontal: 20
  }
});
*/
/*
=========================================================================
17. PLATFORM - FIM
=========================================================================
*/

/*
=========================================================================
                        INSTRUÇÕES IMPORTANTES
=========================================================================
Para testar cada exemplo:
1. Descomente APENAS um exemplo por vez
2. Comente todos os outros exemplos  
3. Mantenha apenas um export default function App() ativo

EXEMPLO ATUALMENTE ATIVO: 01. View

Veja o arquivo README.md para instruções detalhadas.
=========================================================================
*/

/*
=========================================================================
12. MODAL - INÍCIO
=========================================================================
*/
/*
import React, { useState } from 'react';
import { Modal, View, Text, Button, TouchableOpacity } from 'react-native';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalSimples, setModalSimples] = useState(false);

  return (
    <View style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center', 
      padding: 20,
      backgroundColor: '#f5f5f5'
    }}>
      <Text style={{ 
        fontSize: 24, 
        fontWeight: 'bold', 
        marginBottom: 40,
        textAlign: 'center'
      }}>
        12. EXEMPLO Modal
      </Text>
      
      <View style={{ gap: 20, width: '100%' }}>
        <Button 
          title="🎭 Abrir Modal com Animação" 
          onPress={() => setModalVisible(true)} 
        />
        
        <Button 
          title="📋 Abrir Modal Simples" 
          onPress={() => setModalSimples(true)}
          color="#FF9800"
        />
      </View>
      
      <Modal 
        visible={modalVisible} 
        transparent={true} 
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{ 
          flex: 1, 
          justifyContent: 'center', 
          alignItems: 'center', 
          backgroundColor: 'rgba(0,0,0,0.5)' 
        }}>
          <View style={{ 
            backgroundColor: 'white', 
            padding: 30, 
            borderRadius: 15,
            width: '90%',
            elevation: 10,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 4
          }}>
            <Text style={{ 
              fontSize: 20, 
              fontWeight: 'bold', 
              marginBottom: 15,
              textAlign: 'center'
            }}>
              🎭 Modal Animado
            </Text>
            <Text style={{ 
              fontSize: 16, 
              marginBottom: 20, 
              textAlign: 'center',
              color: '#666'
            }}>
              Este modal aparece com animação de slide!
            </Text>
            <Button 
              title="❌ Fechar Modal" 
              onPress={() => setModalVisible(false)} 
              color="#F44336"
            />
          </View>
        </View>
      </Modal>
      
      <Modal 
        visible={modalSimples} 
        transparent={true} 
        animationType="fade"
        onRequestClose={() => setModalSimples(false)}
      >
        <TouchableOpacity 
          style={{ 
            flex: 1, 
            justifyContent: 'center', 
            alignItems: 'center', 
            backgroundColor: 'rgba(0,0,0,0.7)' 
          }}
          onPress={() => setModalSimples(false)}
        >
          <View style={{ 
            backgroundColor: '#2196F3', 
            padding: 25, 
            borderRadius: 10,
            width: '80%'
          }}>
            <Text style={{ 
              fontSize: 18, 
              color: 'white', 
              textAlign: 'center',
              marginBottom: 15
            }}>
              📋 Modal Simples
            </Text>
            <Text style={{ 
              fontSize: 14, 
              color: 'white', 
              textAlign: 'center',
              marginBottom: 20
            }}>
              Toque fora desta área para fechar
            </Text>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
*/
/*
=========================================================================
12. MODAL - FIM
=========================================================================
*/

/*
=========================================================================
13. DRAWER NAVIGATOR - INÍCIO (Descomente este bloco para testar)
AVISO: Precisa das dependências @react-navigation/native e @react-navigation/drawer instaladas
=========================================================================
*/
/*
import * as React from 'react';
import { Text, View, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

function HomeScreen({ navigation }) {
  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        13. DRAWER NAVIGATOR
      </Text>
      <Text style={{ fontSize: 18, marginBottom: 30, textAlign: 'center' }}>
        🏠 Tela Home
      </Text>
      <Text style={{ fontSize: 14, color: '#666', marginBottom: 20, textAlign: 'center' }}>
        Deslize da esquerda para a direita ou toque no menu ☰ para abrir o drawer
      </Text>
      <Button 
        title="☰ Abrir Drawer" 
        onPress={() => navigation.openDrawer()} 
      />
    </View>
  );
}

function NotificationsScreen({ navigation }) {
  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        🔔 Notificações
      </Text>
      <Text style={{ fontSize: 16, marginBottom: 30, textAlign: 'center' }}>
        Esta é a tela de notificações
      </Text>
      <Button 
        title="☰ Abrir Drawer" 
        onPress={() => navigation.openDrawer()} 
      />
    </View>
  );
}

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          drawerActiveTintColor: '#2196F3',
          drawerInactiveTintColor: '#757575',
          headerStyle: { backgroundColor: '#2196F3' },
          headerTintColor: 'white',
        }}
      >
        <Drawer.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ 
            title: '🏠 Início',
            drawerLabel: '🏠 Home'
          }}
        />
        <Drawer.Screen 
          name="Notifications" 
          component={NotificationsScreen}
          options={{ 
            title: '🔔 Notificações',
            drawerLabel: '🔔 Notificações'
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
*/
/*
=========================================================================
13. DRAWER NAVIGATOR - FIM
=========================================================================
*/
