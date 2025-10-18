import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const UtilityListScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Utility List Screen</Text>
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

export default UtilityListScreen;
