import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, StyleSheet, View } from 'react-native';

interface CircleButtonProps {
  onPress: () => void;
}

export default function CircleButton({ onPress }: CircleButtonProps) {
  return (
    <View style={styles.ring}>
      <Pressable style={styles.inner} onPress={onPress}>
        <MaterialIcons name="add" size={36} color="#25292e" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    width: 82,
    height: 82,
    marginHorizontal: 48,
    borderWidth: 4,
    borderColor: '#ffd33d',
    borderRadius: 41,
    padding: 4,
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 37,
    backgroundColor: '#ffffff',
  },
});
