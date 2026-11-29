import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { colors, spacing } from '../theme';

export default function SignUpScreen({ onRegister, onGoToLogin }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [hidePassword, setHidePassword] = useState(true);

  const handleRegister = () => {
    onRegister({
      fullName: fullName.trim(),
      email: email.trim(),
      birthDate: birthDate.trim(),
      phone: phone.trim(),
      password,
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity style={styles.backButton} onPress={onGoToLogin}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Sign up</Text>
        <Text style={styles.subtitle}>Create an account to continue!</Text>

        <AppInput
          label="FullName"
          value={fullName}
          onChangeText={setFullName}
          placeholder="Lois Becket"
          autoCapitalize="words"
        />

        <AppInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Loisbecket@gmail.com"
          keyboardType="email-address"
        />

        <AppInput
          label="Birth of date"
          value={birthDate}
          onChangeText={setBirthDate}
          placeholder="18/03/2024"
          rightText="📅"
        />

        <AppInput
          label="Phone Number"
          value={phone}
          onChangeText={setPhone}
          placeholder="(454) 726-0592"
          keyboardType="phone-pad"
          leftText="🇵🇰 ⌄"
        />

        <AppInput
          label="Set Password"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureTextEntry={hidePassword}
          rightText="👁"
          onPressRight={() => setHidePassword(!hidePassword)}
        />

        <View style={styles.buttonSpacing}>
          <AppButton title="Register" onPress={handleRegister} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={onGoToLogin}>
            <Text style={styles.footerLink}>Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.screen,
    paddingTop: 12,
    paddingBottom: 32,
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    marginBottom: 20,
  },
  backArrow: {
    fontSize: 22,
    color: colors.heading,
  },
  heading: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.heading,
  },
  subtitle: {
    fontSize: 13,
    color: colors.subtitle,
    marginTop: 6,
    marginBottom: 24,
  },
  buttonSpacing: {
    marginTop: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 13,
    color: colors.subtitle,
  },
  footerLink: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
  },
});
