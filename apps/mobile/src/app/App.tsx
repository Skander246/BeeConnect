import React, { useEffect, useRef } from 'react';
import { Button, View, Text, StyleSheet, Animated } from 'react-native';
import { SvgXml } from 'react-native-svg';

const rocketSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
    <path d="M38.46 19.6l-1.7-2.89a1.43 1.43 0 00-2-.56l-6.6 2.2a13.12 13.12 0 00-5.44-2.67l1.22-6.56A1.42 1.42 0 0018 7h-1.42a1.42 1.42 0 00-1.18.63l-1.23 1.84a13.1 13.1 0 00-6.54 2.69l-6.6-2.2a1.41 1.41 0 00-2 .56l-1.7 2.89a1.45 1.45 0 00.57 2l3.53 2.09-2.25 6.94a1.45 1.45 0 001.5 1.85l3.85-.45 1.68 3.44a1.44 1.44 0 002.51 0l1.68-3.44 3.85.45a1.45 1.45 0 001.5-1.85l-2.24-6.94 3.53-2.09a1.44 1.44 0 00.56-2zM16 25.71V22h-4v-4h6v6h-2.61l1.39 4.29 4.29-1.39V26h3.72l.39-1.11a9 9 0 012.29-3.9L29 18.3a11.08 11.08 0 00-2.9-4.81L22 10.39V7h-4v3.39l-3.11 1.1A11.08 11.08 0 0012 18.3l-2.39 1.69a9 9 0 012.29 3.9L12.89 26H9v4h6v-2.71l2.39.79a11 11 0 014.82 2.9L22 34.89V41h4v-6.11l1.39-4.29a11 11 0 014.82-2.9L39 28.71zM24 36a12 12 0 110-24 12 12 0 010 24z"/>
  </svg>
`;

const App = () => {
  const fadeInAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeInAnimation, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [fadeInAnimation]);

  const handleSignUpClick = () => {
    // Handle sign-up button click
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeInAnimation }]}>
      <SvgXml xml={rocketSvg} width={48} height={48} fill="#ffffff" />
      <Text style={styles.title}>Welcome to Beeclik</Text>
      <Text style={styles.subtitle}>We ensure timely and secure delivery</Text>
      <View style={styles.buttonContainer}>
        <Button
          title="Get Started"
          onPress={handleSignUpClick}
          color="#FFA500"
        />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFA500',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 16,
  },
});

export default App;
