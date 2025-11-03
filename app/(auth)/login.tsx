import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Eye, EyeOff, User2 } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Dimensions,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// --- Constants ---
const { height: screenHeight } = Dimensions.get('window');
const MAX_MOBILE_WIDTH = 450;


// Component for the top purple gradient header
const AuthHeader = () => (
  <View style={styles.topSection}>
    <LinearGradient
      colors={['#8A2BE2', '#4B0082']}
      style={StyleSheet.absoluteFill}
    />
    <View style={styles.topContent}>
      <View style={styles.profilePicOuter}>
        <View style={styles.profilePicInner}>
          <User2 color="#8A2BE2" size={40} />
        </View>
      </View>
      {/* Updated Title for Login */}
      <Text style={styles.title}>Welcome Back!</Text>
      <Text style={styles.subtitle}>Sign in to your account</Text>
    </View>
  </View>
);

// Component for the password input with show/hide toggle
const PasswordInput = ({
  value,
  onChangeText,
  hasError,
}: {
  value: string;
  onChangeText: (text: string) => void;
  hasError: boolean;
}) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <View style={[styles.passwordContainer, hasError && styles.errorInput]}>
      <TextInput
        placeholder="••••••••"
        secureTextEntry={!showPassword}
        value={value}
        onChangeText={onChangeText}
        style={styles.passwordInput}
        autoCapitalize="none"
        placeholderTextColor="#999"
      />
      <Pressable
        onPress={() => setShowPassword(!showPassword)}
        style={styles.eyeIcon}
      >
        {showPassword ? (
          <Eye color="#999" size={20} />
        ) : (
          <EyeOff color="#999" size={20} />
        )}
      </Pressable>
    </View>
  );
};

// --- Main Login Screen ---
export default function LoginScreen() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<any>({}); 
  const [isLoggedIn, setIsLoggedIn] = useState(false); 

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev:any) => ({ ...prev, [name]: '' }));
    }
  };

  // --- Validation Logic ---
  const validate = () => {
    let newErrors: any = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid.';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // True if no errors
  };

  const handleLogin = () => {
    if (validate()) {
      console.log('Login data:', formData);
      // On successful login
      setIsLoggedIn(true);

      // Navigate to the main app after a short delay
      setTimeout(() => {
        router.replace('/home'); // Navigate to the tabs layout
      }, 500); // 0.5-second delay
    }
  };

  // --- Render Welcome Screen ---
  if (isLoggedIn) {
    return (
      <View style={[styles.rootContainer, styles.welcomeContainer]}>
        <StatusBar barStyle="dark-content" />
        {/* <Text style={styles.welcomeText}>Welcome Back!</Text> */}
      </View>
    );
  }

  // --- Render Login Form ---
  return (
    <View style={styles.rootContainer}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.fullScreenContainer}>
        <View style={styles.mobileFrame}>
          <AuthHeader />

          <View style={styles.bottomSection}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              placeholder="your.email@college.edu"
              value={formData.email}
              onChangeText={(value) => handleChange('email', value)}
              style={[styles.input, errors.email && styles.errorInput]}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#999"
            />
            {errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}

            <Text style={styles.label}>Password</Text>
            <PasswordInput
              value={formData.password}
              onChangeText={(value) => handleChange('password', value)}
              hasError={!!errors.password} // Pass error state
            />
            {errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <View style={styles.linkContainer}>
              <Text style={styles.linkText}>Don't have an account? </Text>
              {/* This link should point to your signup page */}
              <Pressable onPress={() => router.push('/(auth)/signup')}>
                <Text style={styles.loginLink}>Sign Up</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  // Layout
  rootContainer: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  fullScreenContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Platform.OS === 'web' ? 20 : 0,
  },
  mobileFrame: {
    width: '100%',
    maxWidth: Platform.OS === 'web' ? MAX_MOBILE_WIDTH : '100%',
    height: '100%',
    maxHeight: Platform.OS === 'web' ? 850 : '100%',
    backgroundColor: 'white',
    ...Platform.select({
      web: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 40,
        overflow: 'hidden',
        
        boxShadow: '0 5px 15px rgba(0,0,0,0.15)',
      },
    }),
  },
  // Header
  topSection: {
    height: screenHeight * 0.4,
    minHeight: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topContent: {
    alignItems: 'center',
    paddingTop: 40,
  },
  profilePicOuter: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    
    ...Platform.select({
      web: {
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      },
    }),
  },
  profilePicInner: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  // Form Area
  bottomSection: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 24,
    paddingVertical: 30,
    marginTop: -30,
    paddingTop: 45, 
  },
  // Form Elements
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    marginBottom: 20,
  },
  passwordInput: {
    flex: 1,
    padding: 15,
    fontSize: 16,
  },
  eyeIcon: {
    paddingHorizontal: 15,
  },
  button: {
    backgroundColor: '#111',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  linkText: {
    color: '#888',
    fontSize: 14,
  },
  loginLink: {
    color: '#4B6EF5',
    fontWeight: 'bold',
    fontSize: 14,
  },
  // Validation Styles
  errorText: {
    color: '#DC2626', // Red-600
    fontSize: 12,
    marginTop: -10, 
    marginBottom: 10, 
  },
  errorInput: {
    borderColor: '#DC2626',
    borderWidth: 1,
  },
  // --- New Welcome Screen Styles ---
  welcomeContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF', 
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111', 
  },
});

