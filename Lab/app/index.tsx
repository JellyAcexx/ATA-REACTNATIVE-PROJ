import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, } from 'react-native';

export default function Calculator() {
  const [firstNumber, setFirstNumber] = useState('');
  const [secondNumber, setSecondNumber] = useState('');
  const [result, setResult] = useState('');


  const calculate = (operation: string) => {
    const num1 = Number(firstNumber);
    const num2 = Number(secondNumber);

    switch (operation) {
      case '+':
        setResult((num1 + num2).toString());
        break;

      case '-':
        setResult((num1 - num2).toString());
        break;

      case '×':
        setResult((num1 * num2).toString());
        break;

      case '÷':
        if (num2 === 0) {
          setResult('0');
        } else {
          setResult((num1 / num2).toString());
        }
        break;

      default:
        setResult('Invalid Operation');
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <Text style={styles.title}>React Native Calculator</Text>

        <TextInput
          style={styles.input}
          placeholder="First Number"
          keyboardType="numeric"
          value={firstNumber}
          onChangeText={setFirstNumber}
        />

        <TextInput
          style={styles.input}
          placeholder="Second Number"
          keyboardType="numeric"
          value={secondNumber}
          onChangeText={setSecondNumber}
        />

        <View style={styles.row}>
          <View style={styles.button}>
            <Button
              title="+"
              color="#EC4899"
              onPress={() => calculate('+')}
            />
          </View>

          <View style={styles.button}>
            <Button
              title="-"
              color="#EC4899"
              onPress={() => calculate('-')}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.button}>
            <Button
              title="×"
              color="#EC4899"
              onPress={() => calculate('×')}
            />
          </View>

          <View style={styles.button}>
            <Button
              title="÷"
              color="#EC4899"
              onPress={() => calculate ('÷')}
            />
          </View>
        </View>
        

        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>Result</Text>
          <Text style={styles.result}>
            {result === '' ? '0' : result}
          </Text>
        </View>

      </View>
</View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width:800,
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    elevation: 5,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#EC4899',
  },

  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#FAFAFA',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  button: {
    flex: 1,
    marginHorizontal: 5,
  },

  resultBox: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    padding: 20,
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
  },

  resultTitle: {
    fontSize: 18,
    color: '#666',
  },

  result: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#EC4899',
    marginTop: 10,
  },

});