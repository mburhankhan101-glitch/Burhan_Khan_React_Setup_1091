import { useState } from 'react';
import { Alert, SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import { colors } from './theme';

export default function App() {
  // Every registered user is kept here as an object in this array.
  const [users, setUsers] = useState([]);

  // Which screen is on show. No navigation library: App renders one or the
  // other based on this piece of state.
  const [screen, setScreen] = useState('signup');

  const handleRegister = (user) => {
    if (!user.fullName || !user.email || !user.password) {
      Alert.alert('Missing details', 'Please fill in your name, email and password.');
      return;
    }

    const alreadyRegistered = users.some(
      (existing) => existing.email.toLowerCase() === user.email.toLowerCase()
    );

    if (alreadyRegistered) {
      Alert.alert('Email already registered', 'Try logging in instead.');
      return;
    }

    setUsers([...users, user]);
    setScreen('login');
  };

  const handleLogin = (email, password) => {
    const match = users.find(
      (user) => user.email.toLowerCase() === email.trim().toLowerCase() && user.password === password
    );

    if (match) {
      Alert.alert('User login successfully');
    } else {
      Alert.alert('User not found');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      {screen === 'signup' ? (
        <SignUpScreen onRegister={handleRegister} onGoToLogin={() => setScreen('login')} />
      ) : (
        <LoginScreen onLogin={handleLogin} onGoToSignUp={() => setScreen('signup')} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: StatusBar.currentHeight,
  },
});
