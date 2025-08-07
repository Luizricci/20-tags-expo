import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Importar todas as telas
import HomeScreen from '../screens/HomeScreen';
import ViewExample from '../screens/ViewExample';
import TouchableOpacityExample from '../screens/TouchableOpacityExample';
import ImageExample from '../screens/ImageExample';
import ScrollViewExample from '../screens/ScrollViewExample';
import UseStateExample from '../screens/UseStateExample';
import UseEffectExample from '../screens/UseEffectExample';
import TextInputExample from '../screens/TextInputExample';
import ButtonExample from '../screens/ButtonExample';
import TextExample from '../screens/TextExample';
import ModalExample from '../screens/ModalExample';
import FlatListExample from '../screens/FlatListExample';
import SafeAreaViewExample from '../screens/SafeAreaViewExample';
import ActivityIndicatorExample from '../screens/ActivityIndicatorExample';
import PlatformExample from '../screens/PlatformExample';
import CameraExample from '../screens/CameraExample';
import ImagePickerExample from '../screens/ImagePickerExample';
import LinkExample from '../screens/LinkExample';

// Stack Navigator para exemplos
const ExamplesStack = createStackNavigator();
function ExamplesStackNavigator() {
  return (
    <ExamplesStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#2196F3' },
        headerTintColor: 'white',
        headerTitleStyle: { fontWeight: 'bold' },
        headerShown: true, // Mostrar o header para ter acesso ao menu
      }}
    >
      <ExamplesStack.Screen 
        name="ExamplesHome" 
        component={HomeScreen} 
        options={{ title: '📱 Exemplos React Native' }}
      />
      <ExamplesStack.Screen 
        name="ViewExample" 
        component={ViewExample} 
        options={{ title: '01. View' }}
      />
      <ExamplesStack.Screen 
        name="TouchableOpacityExample" 
        component={TouchableOpacityExample} 
        options={{ title: '02. TouchableOpacity' }}
      />
      <ExamplesStack.Screen 
        name="ImageExample" 
        component={ImageExample} 
        options={{ title: '03. Image' }}
      />
      <ExamplesStack.Screen 
        name="ScrollViewExample" 
        component={ScrollViewExample} 
        options={{ title: '04. ScrollView' }}
      />
      <ExamplesStack.Screen 
        name="UseStateExample" 
        component={UseStateExample} 
        options={{ title: '05. useState' }}
      />
      <ExamplesStack.Screen 
        name="UseEffectExample" 
        component={UseEffectExample} 
        options={{ title: '06. useEffect' }}
      />
      <ExamplesStack.Screen 
        name="TextInputExample" 
        component={TextInputExample} 
        options={{ title: '09. TextInput' }}
      />
      <ExamplesStack.Screen 
        name="ButtonExample" 
        component={ButtonExample} 
        options={{ title: '10. Button' }}
      />
      <ExamplesStack.Screen 
        name="TextExample" 
        component={TextExample} 
        options={{ title: '11. Text' }}
      />
      <ExamplesStack.Screen 
        name="ModalExample" 
        component={ModalExample} 
        options={{ title: '12. Modal' }}
      />
      <ExamplesStack.Screen 
        name="FlatListExample" 
        component={FlatListExample} 
        options={{ title: '14. FlatList' }}
      />
      <ExamplesStack.Screen 
        name="SafeAreaViewExample" 
        component={SafeAreaViewExample} 
        options={{ title: '15. SafeAreaView' }}
      />
      <ExamplesStack.Screen 
        name="ActivityIndicatorExample" 
        component={ActivityIndicatorExample} 
        options={{ title: '16. ActivityIndicator' }}
      />
      <ExamplesStack.Screen 
        name="PlatformExample" 
        component={PlatformExample} 
        options={{ title: '17. Platform' }}
      />
      <ExamplesStack.Screen 
        name="CameraExample" 
        component={CameraExample} 
        options={{ title: '18. Camera' }}
      />
      <ExamplesStack.Screen 
        name="ImagePickerExample" 
        component={ImagePickerExample} 
        options={{ title: '19. Image Picker' }}
      />
      <ExamplesStack.Screen 
        name="LinkExample" 
        component={LinkExample} 
        options={{ title: '20. Link/Navigation' }}
      />
    </ExamplesStack.Navigator>
  );
}

// Tab Navigator para demonstrar navegação por abas
const Tab = createBottomTabNavigator();
function TabNavigatorExample() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'TabHome') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'TabSettings') {
            iconName = focused ? 'settings' : 'settings-outline';
          } else if (route.name === 'TabProfile') {
            iconName = focused ? 'person' : 'person-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2196F3',
        tabBarInactiveTintColor: 'gray',
        headerStyle: { backgroundColor: '#2196F3' },
        headerTintColor: 'white',
      })}
    >
      <Tab.Screen 
        name="TabHome" 
        component={ViewExample} 
        options={{ title: '🏠 Home' }}
      />
      <Tab.Screen 
        name="TabSettings" 
        component={ButtonExample} 
        options={{ title: '⚙️ Settings' }}
      />
      <Tab.Screen 
        name="TabProfile" 
        component={TextExample} 
        options={{ title: '👤 Profile' }}
      />
    </Tab.Navigator>
  );
}

// Drawer Navigator principal
const Drawer = createDrawerNavigator();
export default function MainNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerActiveTintColor: '#2196F3',
        drawerInactiveTintColor: '#666',
        headerStyle: { backgroundColor: '#2196F3' },
        headerTintColor: 'white',
        drawerStyle: { backgroundColor: '#f8f9fa' },
      }}
    >
      <Drawer.Screen 
        name="Examples" 
        component={ExamplesStackNavigator}
        options={{ 
          title: '📱 Exemplos',
          drawerLabel: '📱 Todos os Exemplos',
          headerShown: true, // Mostrar header com menu hamburger
          headerStyle: { backgroundColor: '#2196F3' },
          headerTintColor: 'white',
        }}
      />
      <Drawer.Screen 
        name="TabNavigation" 
        component={TabNavigatorExample}
        options={{ 
          title: '📋 Tab Navigator',
          drawerLabel: '📋 Exemplo Tab Navigator',
          headerShown: true, // Mostrar header com menu hamburger
          headerStyle: { backgroundColor: '#2196F3' },
          headerTintColor: 'white',
        }}
      />
    </Drawer.Navigator>
  );
}
