import { View } from 'react-native';

import { makeStyles } from '@/ui/makeStyles';
import { Text } from '@/ui/Text';

export default function Index() {
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <Text variant="title">Memichi</Text>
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
