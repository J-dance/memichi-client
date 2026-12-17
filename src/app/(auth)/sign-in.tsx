import { View } from 'react-native';

import { makeStyles } from '@/ui/makeStyles';
import { Text } from '@/ui/Text';

// Placeholder until the sign up and log in screens are built.
export default function SignIn() {
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <Text tone="muted">Log in is coming soon.</Text>
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
}));
