import { Image } from 'expo-image';
import { FlatList, ImageSourcePropType, Platform, Pressable, StyleSheet } from 'react-native';

interface EmojiListProps {
  onSelect: (sticker: ImageSourcePropType) => void;
  onCloseModal: () => void;
}

const STICKER_PACK: ImageSourcePropType[] = [
  require('@/assets/images/emoji1.png'),
  require('@/assets/images/emoji2.png'),
  require('@/assets/images/emoji3.png'),
  require('@/assets/images/emoji4.png'),
  require('@/assets/images/emoji5.png'),
  require('@/assets/images/emoji6.png'),
];

export default function EmojiList({ onSelect, onCloseModal }: EmojiListProps) {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={Platform.OS === 'web'}
      data={STICKER_PACK}
      keyExtractor={(_, idx) => `sticker-${idx}`}
      contentContainerStyle={styles.row}
      renderItem={({ item }) => (
        <Pressable
          style={styles.tile}
          onPress={() => {
            onSelect(item);
            onCloseModal();
          }}
        >
          <Image source={item} style={styles.preview} contentFit="contain" />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 18,
    alignItems: 'center',
    gap: 16,
  },
  tile: {
    padding: 4,
  },
  preview: {
    width: 96,
    height: 96,
  },
});
