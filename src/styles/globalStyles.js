import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2c3e50',
  },

  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 15,
    color: '#34495e',
  },

  description: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: '#7f8c8d',
    lineHeight: 20,
    paddingHorizontal: 10,
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    margin: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  button: {
    backgroundColor: '#3498db',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginVertical: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  input: {
    borderWidth: 2,
    borderColor: '#bdc3c7',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: 'white',
  },

  inputFocused: {
    borderColor: '#3498db',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginVertical: 10,
  },

  column: {
    flexDirection: 'column',
    alignItems: 'center',
  },

  listItem: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },

  separator: {
    height: 1,
    backgroundColor: '#ecf0f1',
    marginVertical: 5,
  },

  icon: {
    fontSize: 48,
    marginBottom: 15,
  },

  badge: {
    backgroundColor: '#e74c3c',
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
    position: 'absolute',
    top: -5,
    right: -5,
  },

  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },

  // Cores específicas
  colors: {
    primary: '#3498db',
    secondary: '#2ecc71',
    danger: '#e74c3c',
    warning: '#f39c12',
    info: '#17a2b8',
    light: '#f8f9fa',
    dark: '#343a40',
  },

  // Utilitários
  mb10: { marginBottom: 10 },
  mb15: { marginBottom: 15 },
  mb20: { marginBottom: 20 },
  mt10: { marginTop: 10 },
  mt15: { marginTop: 15 },
  mt20: { marginTop: 20 },
  p10: { padding: 10 },
  p15: { padding: 15 },
  p20: { padding: 20 },
  textCenter: { textAlign: 'center' },
  textBold: { fontWeight: 'bold' },
  
  // Responsividade
  fullWidth: { width: '100%' },
  halfWidth: { width: '50%' },
  screenWidth: { width: width },
  screenHeight: { height: height },
});

export const theme = {
  colors: {
    primary: '#3498db',
    secondary: '#2ecc71',
    success: '#2ecc71',
    danger: '#e74c3c',
    warning: '#f39c12',
    info: '#17a2b8',
    light: '#f8f9fa',
    dark: '#343a40',
    white: '#ffffff',
    black: '#000000',
    gray: '#6c757d',
    lightGray: '#ecf0f1',
    darkGray: '#495057',
    background: '#f8f9fa',
    text: '#2c3e50',
    textSecondary: '#6c757d',
  },
  
  spacing: {
    xs: 4,
    small: 8,
    medium: 16,
    large: 24,
    xl: 32,
    xxl: 48,
    // Aliases para compatibilidade
    sm: 8,
    md: 16,
    lg: 24,
  },
  
  borderRadius: 10,
  
  fontSize: {
    small: 12,
    medium: 16,
    large: 20,
    xlarge: 24,
    xxlarge: 32,
  },
  
  typography: {
    sizes: {
      small: 12,
      body: 16,
      subtitle: 18,
      title: 24,
      large: 32,
    },
    weights: {
      normal: 'normal',
      medium: '500',
      bold: 'bold',
    },
  },
};
