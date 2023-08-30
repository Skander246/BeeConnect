import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { ApolloProvider } from '@apollo/client';
import { query } from '@libs/graphql';
import { COURIERS_QUERY } from '@libs/requests/courier/documents';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CourierList from './components/Couriers';
import client from './config/apollo';

// Import your CourierList component

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <ApolloProvider client={client}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="CourierList" component={CourierList} />
        </Stack.Navigator>
      </NavigationContainer>
    </ApolloProvider>
  );
};

const WelcomeScreen = ({ navigation }) => {
  const handleGetStarted = () => {
    navigation.navigate('CourierList'); // Navigate to CourierList component
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to beeclik 👋</Text>

        <Text style={styles.subtitle}>Hello there,</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FB6D10',
    justifyContent: 'space-between',
    padding: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 18,
    color: 'white',
  },
  button: {
    backgroundColor: '#151927',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
  courierName: {
    fontSize: 18,
    color: 'white',
    marginBottom: 5,
  },
});

export default App;
