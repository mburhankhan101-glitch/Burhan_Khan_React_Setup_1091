import { useState } from 'react';
import {
  Alert,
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

export default function LoginScreen({ onLogin, onGoToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hidePassword, setHidePassword] = useState(true);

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
        <View style={styles.logoRow}>
          <View style={styles.logoMark}>
            <Text style={styles.logoMarkText}>◧</Text>
          </View>
          <Text style={styles.logoText}>Logoipsum</Text>
        </View>

        <Text style={styles.heading}>Sign in to your{'\n'}Account</Text>
        <Text style={styles.subtitle}>Enter your email and password to log in</Text>

        <AppInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Loisbecket@gmail.com"
          keyboardType="email-address"
        />

        <AppInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureTextEntry={hidePassword}
          rightText="👁"
          onPressRight={() => setHidePassword(!hidePassword)}
        />

        <TouchableOpacity
          style={styles.forgot}
          onPress={() => Alert.alert('Forgot Password', 'This feature is not part of Assignment 2.')}
        >
          <Text style={styles.forgotText}>Forgot Password ?</Text>
        </TouchableOpacity>

        <AppButton title="Log In" onPress={() => onLogin(email, password)} />

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>Or</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialSpacing}>
          <AppButton
            title="Continue with Google"
            variant="social"
            icon="G"
            iconColor={colors.google}
            onPress={() => Alert.alert('Google', 'Social login is not part of Assignment 2.')}
          />
        </View>

        <AppButton
          title="Continue with Facebook"
          variant="social"
          icon="f"
          iconColor="#FFFFFF"
          iconBackground={colors.facebook}
          onPress={() => Alert.alert('Facebook', 'Social login is not part of Assignment 2.')}
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={onGoToSignUp}>
            <Text style={styles.footerLink}>Sign Up</Text>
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
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  logoMark: {
    width: 20,
    height: 20,
    borderRadius: 5,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  logoMarkText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  logoText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.heading,
  },
  heading: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.heading,
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 13,
    color: colors.subtitle,
    marginTop: 8,
    marginBottom: 24,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.divider,
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 12,
    color: colors.subtitle,
  },
  socialSpacing: {
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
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
