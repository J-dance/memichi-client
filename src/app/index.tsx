import { StyleSheet, Text, View } from 'react-native';

import { lightTheme } from '@/theme';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Memichi</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: lightTheme.colors.background,
  },
  title: {
    color: lightTheme.colors.text,
    fontSize: 24,
  },
});
