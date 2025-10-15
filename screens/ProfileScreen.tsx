import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function ProfileScreen() {
  const [name, setName] = useState('');
  const [choice, setChoice] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter your name:</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Your name"
      />

      <Text style={styles.label}>Choose your favorite color or animal:</Text>
      <Picker
        selectedValue={choice}
        onValueChange={(itemValue) => setChoice(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Select an option..." value="" />
        <Picker.Item label="Blue" value="Blue" />
        <Picker.Item label="Dog" value="Dog" />
        <Picker.Item label="Cat" value="Cat" />
        <Picker.Item label="Green" value="Green" />
      </Picker>

      {name && choice ? (
        <Text style={styles.message}>
          Hello, {name}! Your favorite is {choice}.
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 20,
  },
  message: {
    fontSize: 20,
    fontWeight: '500',
    color: '#333',
  },
});