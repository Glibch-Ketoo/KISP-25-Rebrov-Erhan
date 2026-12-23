import domtoimage from 'dom-to-image';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import { useEffect, useRef, useState } from 'react';
import { Alert, ImageSourcePropType, Platform, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { captureRef } from 'react-native-view-shot';

import Button from '@/components/Button';
import CircleButton from '@/components/CircleButton';
import EmojiList from '@/components/EmojiList';
import EmojiPicker from '@/components/EmojiPicker';
import EmojiSticker from '@/components/EmojiSticker';
import IconButton from '@/components/IconButton';
import ImageViewer from '@/components/ImageViewer';

const DEFAULT_PHOTO = require('@/assets/images/background-image.png');

export default function EditorScreen() {
  const [selectedPhoto, setSelectedPhoto] = useState<string | undefined>(undefined);
  const [showControls, setShowControls] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [chosenSticker, setChosenSticker] = useState<ImageSourcePropType | undefined>(undefined);
  const [mediaPermission, requestMediaPermission] = MediaLibrary.usePermissions();
  const canvasRef = useRef<View>(null);

  useEffect(() => {
    if (Platform.OS !== 'web' && mediaPermission === null) {
      requestMediaPermission();
    }
  }, [mediaPermission, requestMediaPermission]);

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedPhoto(result.assets[0].uri);
      setShowControls(true);
    } else {
      Alert.alert('Изображение не выбрано');
    }
  };

  const handleReset = () => {
    setShowControls(false);
    setChosenSticker(undefined);
  };

  const handleSave = async () => {
    if (Platform.OS !== 'web') {
      try {
        const snapshotUri = await captureRef(canvasRef, {
          height: 440,
          quality: 1,
        });
        await MediaLibrary.saveToLibraryAsync(snapshotUri);
        if (snapshotUri) {
          Alert.alert('Сохранено!', 'Скриншот сохранён в галерею.');
        }
      } catch (err) {
        console.error('Ошибка сохранения (mobile):', err);
      }
    } else {
      try {
        const dataUrl = await domtoimage.toJpeg(canvasRef.current as unknown as Node, {
          quality: 0.95,
          width: 320,
          height: 440,
        });
        const anchor = document.createElement('a');
        anchor.download = 'sticker-smash.jpeg';
        anchor.href = dataUrl;
        anchor.click();
      } catch (err) {
        console.error('Ошибка сохранения (web):', err);
      }
    }
  };

  return (
    <GestureHandlerRootView style={styles.root}>
      <View style={styles.canvasWrap}>
        <View ref={canvasRef} collapsable={false}>
          <ImageViewer imgSource={DEFAULT_PHOTO} selectedImage={selectedPhoto} />
          {chosenSticker && <EmojiSticker baseSize={48} source={chosenSticker} />}
        </View>
      </View>

      {showControls ? (
        <View style={styles.actionsBar}>
          <View style={styles.actionsRow}>
            <IconButton icon="refresh" label="Сброс" onPress={handleReset} />
            <CircleButton onPress={() => setModalOpen(true)} />
            <IconButton icon="save-alt" label="Сохранить" onPress={handleSave} />
          </View>
        </View>
      ) : (
        <View style={styles.footer}>
          <Button theme="primary" label="Выбрать фото" onPress={handlePickImage} />
          <Button label="Использовать это фото" onPress={() => setShowControls(true)} />
        </View>
      )}

      <EmojiPicker isVisible={modalOpen} onClose={() => setModalOpen(false)}>
        <EmojiList onSelect={setChosenSticker} onCloseModal={() => setModalOpen(false)} />
      </EmojiPicker>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  canvasWrap: {
    flex: 1,
    paddingTop: 24,
  },
  footer: {
    flex: 1 / 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsBar: {
    position: 'absolute',
    bottom: 64,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
