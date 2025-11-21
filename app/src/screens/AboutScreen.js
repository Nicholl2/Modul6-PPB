import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Nama: Nicholas Anindya Dinata</Text>
      <Text style={styles.text}>NIM: 21120123140113</Text>
      <Text style={styles.text}>Kelompok: 33</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 16,
  },
  text: {
    fontSize: 18, 
    marginVertical: 4,
  },
});
