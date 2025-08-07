# 📱 Exemplos de Componentes React Native

Este projeto contém 17 exemplos práticos de componentes React Native para estudo e demonstração.

## 🚀 Como Usar

### Para testar cada exemplo:

1. **Abra o arquivo `App.js`**
2. **Descomente APENAS um exemplo por vez** (remova `/*` no início e `*/` no final do bloco)
3. **Comente todos os outros exemplos** (adicione `/*` no início e `*/` no final)
4. **Certifique-se de que apenas UM `export default function App()` esteja ativo**

### Iniciando o projeto:
```bash
npm start
# ou
npx expo start
```

## 📋 Lista de Exemplos

### ✅ Funcionam sem dependências extras:

1. **01. View** - Container básico
2. **02. TouchableOpacity** - Botão tocável com feedback
3. **03. Image** - Exibição de imagens
4. **04. ScrollView** - Lista rolável
5. **05. useState** - Contador com estado
6. **06. useEffect** - Relógio atualizado em tempo real
7. **09. TextInput** - Campos de entrada de texto
8. **10. Button** - Botões com diferentes cores
9. **11. Text** - Textos com diferentes estilos
10. **12. Modal** - Modais com animações
11. **14. FlatList** - Lista otimizada de itens
12. **15. SafeAreaView** - Área segura do dispositivo
13. **16. ActivityIndicator** - Indicadores de carregamento
14. **17. Platform** - Detecção de plataforma

### 🔧 Precisam de dependências:

15. **07. Stack Navigator** - Navegação em pilha
16. **08. Tab Navigator** - Navegação por abas
17. **13. Drawer Navigator** - Navegação lateral

## 📦 Instalando Dependências (Para navegação)

Para os exemplos de navegação (07, 08, 13), execute:

```bash
npx expo install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs @react-navigation/drawer react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated
```

## 🎯 Exemplo Atualmente Ativo

**01. View** - Um container básico com texto centralizado

## 📖 Como Alternar Entre Exemplos

### Exemplo: Trocar do View (01) para TouchableOpacity (02)

1. **Comentar o exemplo atual (01. View):**
   ```javascript
   /*
   =========================================================================
   01. VIEW - INÍCIO
   =========================================================================
   */
   /*  // <-- Adicionar este /*
   import { View, Text } from 'react-native';
   
   export default function App() {
     // ... código do View
   }
   */  // <-- Adicionar este */
   ```

2. **Descomentar o exemplo desejado (02. TouchableOpacity):**
   ```javascript
   /*
   =========================================================================
   02. TOUCHABLEOPACITY - INÍCIO
   =========================================================================
   */
   // Remover o /* abaixo
   import { TouchableOpacity, Text, Alert, View } from 'react-native';
   
   export default function App() {
     // ... código do TouchableOpacity
   }
   // Remover o */ acima
   ```

## 🎨 Screenshots

Cada exemplo foi projetado para ser visualmente distinto e demonstrar claramente a funcionalidade do componente.

## 💡 Dicas

- Sempre mantenha apenas um exemplo ativo por vez
- Use o emulador ou dispositivo físico para melhor experiência
- Os exemplos com navegação precisam das dependências instaladas
- Cada exemplo tem comentários claros indicando início e fim

## 🐛 Problemas Comuns

1. **Erro de import**: Verifique se apenas um exemplo está descomentado
2. **Múltiplos exports**: Certifique-se de que apenas um `export default` está ativo
3. **Navegação não funciona**: Instale as dependências do react-navigation

Enjoy coding! 🚀📱
