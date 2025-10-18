import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ExpenseFormScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Expense Form Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ExpenseFormScreen;
