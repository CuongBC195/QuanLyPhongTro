import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const BillFormScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Bill Form Screen</Text>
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

export default BillFormScreen;
