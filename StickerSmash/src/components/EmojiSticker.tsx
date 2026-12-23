import { ImageSourcePropType } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

interface EmojiStickerProps {
  baseSize: number;
  source: ImageSourcePropType;
}

export default function EmojiSticker({ baseSize, source }: EmojiStickerProps) {
  const size = useSharedValue(baseSize);
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);

  const toggleZoom = Gesture.Tap()
    .numberOfTaps(2)
    .onStart(() => {
      size.value = size.value === baseSize ? baseSize * 2 : baseSize;
    });

  const moveSticker = Gesture.Pan().onChange((e) => {
    offsetX.value += e.changeX;
    offsetY.value += e.changeY;
  });

  const animatedImgStyle = useAnimatedStyle(() => ({
    width: withSpring(size.value),
    height: withSpring(size.value),
  }));

  const animatedBoxStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offsetX.value }, { translateY: offsetY.value }],
  }));

  return (
    <GestureDetector gesture={moveSticker}>
      <Animated.View style={[animatedBoxStyle, { top: -320, left: 120 }]}>
        <GestureDetector gesture={toggleZoom}>
          <Animated.Image
            source={source}
            resizeMode="contain"
            style={[animatedImgStyle, { width: baseSize, height: baseSize }]}
          />
        </GestureDetector>
      </Animated.View>
    </GestureDetector>
  );
}
