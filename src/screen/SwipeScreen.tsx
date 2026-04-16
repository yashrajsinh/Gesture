import { View, Image } from 'react-native';
import React, { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';

const SwipeScreen = () => {
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const rotate = useSharedValue(0);

  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);

  const status = useSharedValue('none');

  const SWIPE_THRESHOLD = 120;

  const showToast = (message: string) => {
    Toast.show({
      type: 'info',
      text1: message,
      position: 'bottom',
    });
  };

  // React side effect handler
  useEffect(() => {
    const interval = setInterval(() => {
      if (status.value === 'like') {
        showToast('Like 👍');
        status.value = 'none';
      }

      if (status.value === 'dislike') {
        showToast('Dislike 👎');
        status.value = 'none';
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const pan = Gesture.Pan()
    .onStart(() => {
      offsetX.value = x.value;
      offsetY.value = y.value;
    })

    .onUpdate(e => {
      x.value = offsetX.value + e.translationX;
      y.value = offsetY.value + e.translationY;

      rotate.value = x.value / 20;
    })

    .onEnd(() => {
      if (x.value > SWIPE_THRESHOLD) {
        x.value = withSpring(400);
        status.value = 'like';
      } else if (x.value < -SWIPE_THRESHOLD) {
        x.value = withSpring(-400);
        status.value = 'dislike';
      } else {
        x.value = withSpring(0);
        y.value = withSpring(0);
        rotate.value = withSpring(0);
      }
    });

  const style = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: x.value },
        { translateY: y.value },
        { rotate: `${rotate.value}deg` },
      ],
    };
  });

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <GestureDetector gesture={pan}>
        <Animated.View
          style={[
            {
              width: 260,
              height: 400,
              backgroundColor: 'white',
              borderRadius: 20,

              // Android
              elevation: 5,

              // iOS shadow
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.2,
              shadowRadius: 10,
            },
            style,
          ]}
        >
          <Image
            source={{
              uri: 'https://cdn.britannica.com/75/191075-050-DC41EAFD/Megan-Fox-2012.jpg',
            }}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 15,
            }}
            resizeMode="cover"
          />
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

export default SwipeScreen;
