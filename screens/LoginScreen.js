import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { validateUser, setCurrentUser } from '../storage/asyncStorage';
import { useTheme } from '../context/ThemeContext';

const LoginScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setLoading(true);
    const user = await validateUser(email, password);
    setLoading(false);
    if (user) {
      await setCurrentUser(user);
      navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
    } else {
      Alert.alert('Login Failed', 'Invalid email or password. Please try again.');
    }
  };

  const s = makeStyles(theme);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={s.container}
    >
      <ScrollView contentContainerStyle={s.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={s.content}>
          <View style={s.logoContainer}>
            <View style={s.logoCircle}>
              <Ionicons name="document-text" size={40} color="#fff" />
            </View>
            <Text style={s.appName}>NotesApp</Text>
          </View>

          <Text style={s.title}>Welcome Back</Text>
          <Text style={s.subtitle}>Sign in to your account</Text>

          <View style={s.inputWrapper}>
            <Ionicons name="mail-outline" size={20} color={theme.primary} style={s.inputIcon} />
            <TextInput
              style={s.input}
              placeholder="Email address"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholderTextColor={theme.placeholder}
            />
          </View>

          <View style={s.inputWrapper}>
            <Ionicons name="lock-closed-outline" size={20} color={theme.primary} style={s.inputIcon} />
            <TextInput
              style={[s.input, { flex: 1 }]}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              placeholderTextColor={theme.placeholder}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={s.eyeIcon}>
              <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={theme.subText} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[s.button, loading && s.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            <Text style={s.buttonText}>{loading ? 'Signing in...' : 'Sign In'}</Text>
          </TouchableOpacity>

          <View style={s.dividerRow}>
            <View style={s.dividerLine} />
            <Text style={s.dividerText}>or</Text>
            <View style={s.dividerLine} />
          </View>

          <TouchableOpacity
            style={s.outlineButton}
            onPress={() => navigation.navigate('Signup')}
            activeOpacity={0.85}
          >
            <Text style={s.outlineButtonText}>Create New Account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const makeStyles = (theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    scrollContainer: { flexGrow: 1 },
    content: { flex: 1, justifyContent: 'center', padding: 24, paddingBottom: 40 },
    logoContainer: { alignItems: 'center', marginBottom: 36 },
    logoCircle: {
      width: 80, height: 80, borderRadius: 24,
      backgroundColor: theme.primary,
      justifyContent: 'center', alignItems: 'center',
      marginBottom: 12,
      shadowColor: theme.primary,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
    },
    appName: { fontSize: 22, fontWeight: '700', color: theme.primary, letterSpacing: 0.5 },
    title: { fontSize: 30, fontWeight: 'bold', color: theme.text, marginBottom: 6 },
    subtitle: { fontSize: 15, color: theme.subText, marginBottom: 28 },
    inputWrapper: {
      flexDirection: 'row', alignItems: 'center',
      backgroundColor: theme.inputBg,
      borderRadius: 14, borderWidth: 1, borderColor: theme.border,
      marginBottom: 14, paddingHorizontal: 14,
    },
    inputIcon: { marginRight: 10 },
    input: { flex: 1, paddingVertical: 15, fontSize: 15, color: theme.text },
    eyeIcon: { padding: 4 },
    button: {
      backgroundColor: theme.primary, borderRadius: 14,
      padding: 16, alignItems: 'center', marginTop: 8,
      shadowColor: theme.primary, shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.35, shadowRadius: 10, elevation: 6,
    },
    buttonDisabled: { opacity: 0.7 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
    dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
    dividerLine: { flex: 1, height: 1, backgroundColor: theme.border },
    dividerText: { color: theme.subText, marginHorizontal: 12, fontSize: 13 },
    outlineButton: {
      borderRadius: 14, padding: 16, alignItems: 'center',
      borderWidth: 1.5, borderColor: theme.primary,
    },
    outlineButtonText: { color: theme.primary, fontSize: 16, fontWeight: '600' },
  });

export default LoginScreen;
