import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
  Alert 
} from 'react-native';
import { globalStyles, theme } from '../styles/globalStyles';

export default function UseStateExample() {
  const [counter, setCounter] = useState(0);
  const [name, setName] = useState('React Native');
  const [color, setColor] = useState('#3498db');
  const [isVisible, setIsVisible] = useState(true);
  const [todos, setTodos] = useState([
    { id: 1, text: 'Aprender React Native', completed: false },
    { id: 2, text: 'Usar useState', completed: true },
    { id: 3, text: 'Criar apps incríveis', completed: false },
  ]);

  const incrementCounter = () => setCounter(prev => prev + 1);
  const decrementCounter = () => setCounter(prev => prev - 1);
  const resetCounter = () => setCounter(0);

  const changeNameRandomly = () => {
    const names = ['React Native', 'Flutter', 'Ionic', 'Xamarin', 'Cordova'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    setName(randomName);
  };

  const changeColorRandomly = () => {
    const colors = ['#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setColor(randomColor);
  };

  const toggleVisibility = () => setIsVisible(prev => !prev);

  const toggleTodo = (id) => {
    setTodos(prevTodos => 
      prevTodos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const addTodo = () => {
    const newTodo = {
      id: Date.now(),
      text: `Nova tarefa ${todos.length + 1}`,
      completed: false,
    };
    setTodos(prev => [...prev, newTodo]);
  };

  const removeTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🔢 useState Hook</Text>
        <Text style={styles.description}>
          Hook que permite adicionar estado a componentes funcionais.
          Gerencia dados que podem mudar ao longo do tempo.
        </Text>
      </View>

      <View style={styles.examplesContainer}>
        
        {/* Contador */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Contador Simples</Text>
          <View style={styles.counterContainer}>
            <Text style={styles.counterValue}>{counter}</Text>
            <View style={styles.counterButtons}>
              <TouchableOpacity 
                style={[styles.counterButton, { backgroundColor: '#e74c3c' }]}
                onPress={decrementCounter}
              >
                <Text style={styles.counterButtonText}>-</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.counterButton, { backgroundColor: '#95a5a6' }]}
                onPress={resetCounter}
              >
                <Text style={styles.counterButtonText}>0</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.counterButton, { backgroundColor: '#2ecc71' }]}
                onPress={incrementCounter}
              >
                <Text style={styles.counterButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* String State */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Estado de String</Text>
          <View style={styles.stringContainer}>
            <Text style={styles.stringValue}>Framework: {name}</Text>
            <TouchableOpacity 
              style={styles.stringButton}
              onPress={changeNameRandomly}
            >
              <Text style={styles.stringButtonText}>🎲 Mudar Framework</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Color State */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Estado de Cor</Text>
          <View style={styles.colorContainer}>
            <View style={[styles.colorBox, { backgroundColor: color }]}>
              <Text style={styles.colorText}>{color}</Text>
            </View>
            <TouchableOpacity 
              style={[styles.colorButton, { backgroundColor: color }]}
              onPress={changeColorRandomly}
            >
              <Text style={styles.colorButtonText}>🎨 Mudar Cor</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Boolean State */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Estado Booleano</Text>
          <View style={styles.booleanContainer}>
            <TouchableOpacity 
              style={styles.toggleButton}
              onPress={toggleVisibility}
            >
              <Text style={styles.toggleButtonText}>
                {isVisible ? '👁️ Ocultar' : '🙈 Mostrar'} Elemento
              </Text>
            </TouchableOpacity>
            
            {isVisible && (
              <View style={styles.visibleElement}>
                <Text style={styles.visibleText}>
                  🎉 Elemento visível! Estado: {isVisible.toString()}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Array State - Todo List */}
        <View style={styles.example}>
          <Text style={styles.exampleTitle}>Estado de Array - Todo List</Text>
          <View style={styles.todoContainer}>
            <TouchableOpacity 
              style={styles.addButton}
              onPress={addTodo}
            >
              <Text style={styles.addButtonText}>➕ Adicionar Tarefa</Text>
            </TouchableOpacity>
            
            {todos.map(todo => (
              <View key={todo.id} style={styles.todoItem}>
                <TouchableOpacity 
                  style={styles.todoCheckbox}
                  onPress={() => toggleTodo(todo.id)}
                >
                  <Text style={styles.checkboxText}>
                    {todo.completed ? '✅' : '⬜'}
                  </Text>
                </TouchableOpacity>
                
                <Text style={[
                  styles.todoText,
                  todo.completed && styles.todoTextCompleted
                ]}>
                  {todo.text}
                </Text>
                
                <TouchableOpacity 
                  style={styles.removeButton}
                  onPress={() => removeTodo(todo.id)}
                >
                  <Text style={styles.removeButtonText}>🗑️</Text>
                </TouchableOpacity>
              </View>
            ))}
            
            <Text style={styles.todoStats}>
              Total: {todos.length} | 
              Completas: {todos.filter(t => t.completed).length} | 
              Pendentes: {todos.filter(t => !t.completed).length}
            </Text>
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
    color: '#f39c12',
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
  
  // Counter Styles
  counterContainer: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.lg,
    alignItems: 'center',
    elevation: 2,
  },
  
  counterValue: {
    fontSize: 64,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.lg,
  },
  
  counterButtons: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  
  counterButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  
  counterButtonText: {
    color: 'white',
    fontSize: theme.fontSize.xlarge,
    fontWeight: 'bold',
  },
  
  // String Styles
  stringContainer: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.lg,
    alignItems: 'center',
    elevation: 2,
  },
  
  stringValue: {
    fontSize: theme.fontSize.xlarge,
    fontWeight: 'bold',
    color: theme.colors.dark,
    marginBottom: theme.spacing.lg,
  },
  
  stringButton: {
    backgroundColor: theme.colors.info,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    elevation: 2,
  },
  
  stringButtonText: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
  },
  
  // Color Styles
  colorContainer: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.lg,
    alignItems: 'center',
    elevation: 2,
  },
  
  colorBox: {
    width: 150,
    height: 100,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.lg,
    elevation: 3,
  },
  
  colorText: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  colorButton: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    elevation: 2,
  },
  
  colorButtonText: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
  },
  
  // Boolean Styles
  booleanContainer: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.lg,
    alignItems: 'center',
    elevation: 2,
  },
  
  toggleButton: {
    backgroundColor: theme.colors.secondary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    elevation: 2,
    marginBottom: theme.spacing.md,
  },
  
  toggleButtonText: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
  },
  
  visibleElement: {
    backgroundColor: '#e8f5e8',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    width: '100%',
    alignItems: 'center',
  },
  
  visibleText: {
    color: '#27ae60',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  
  // Todo Styles
  todoContainer: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.lg,
    elevation: 2,
  },
  
  addButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    elevation: 2,
  },
  
  addButtonText: {
    color: 'white',
    fontSize: theme.fontSize.medium,
    fontWeight: 'bold',
  },
  
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightGray,
  },
  
  todoCheckbox: {
    marginRight: theme.spacing.md,
  },
  
  checkboxText: {
    fontSize: theme.fontSize.large,
  },
  
  todoText: {
    flex: 1,
    fontSize: theme.fontSize.medium,
    color: theme.colors.dark,
  },
  
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    color: theme.colors.gray,
  },
  
  removeButton: {
    padding: theme.spacing.sm,
  },
  
  removeButtonText: {
    fontSize: theme.fontSize.medium,
  },
  
  todoStats: {
    fontSize: theme.fontSize.small,
    color: theme.colors.gray,
    textAlign: 'center',
    marginTop: theme.spacing.md,
    fontWeight: 'bold',
  },
});
