import { AuthContext } from '@/constants/AuthContext';
import { useRouter } from 'expo-router';
import React, { useContext } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SignupDetailsScreen() {
  const { setUserToken } = useContext(AuthContext);
  const router = useRouter();

  const handleFinishSignup = () => {
    setUserToken('mock_token_123');
    router.replace('/(tabs)/home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Additional Details</Text>

      <TextInput placeholder="College Name" style={styles.input} />
      <TextInput placeholder="Year of Study" style={styles.input} />
      <TextInput placeholder="Bio (optional)" style={styles.input} />

      <TouchableOpacity style={styles.button} onPress={handleFinishSignup}>
        <Text style={styles.buttonText}>Finish</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8, marginBottom: 15 },
  button: { backgroundColor: '#111', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});