import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useState, useContext } from 'react';
import { sendEmail } from '../services/emailService';
import { ThemeContext } from '../context/ThemeContext';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const { colors } = useContext(ThemeContext);
  const styles = getStyles(colors);

  const handleSubmit = async () => {
    if (!name || !email || !message) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    setLoading(true);
    const success = await sendEmail(name, email, message);
    setLoading(false);

    if (success) {
      Alert.alert('Success', 'Email sent successfully');
      setName('');
      setEmail('');
      setMessage('');
    } else {
      Alert.alert('Error', 'Failed to send email');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>

      <TextInput
        placeholder="Name"
        placeholderTextColor={colors.muted}
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor={colors.muted}
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Message"
        placeholderTextColor={colors.muted}
        value={message}
        onChangeText={setMessage}
        multiline
        style={[styles.input, { height: 100 }]}
      />

      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>
          {loading ? 'Sending...' : 'Send'}
        </Text>
      </Pressable>
    </View>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    padding: 16,
    marginTop: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    color: colors.text,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    color: colors.text,
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});