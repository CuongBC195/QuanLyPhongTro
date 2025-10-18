import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const UtilityFormScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Utility Form Screen</Text>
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

export default UtilityFormScreen;
