import React, { useState, useRef, useCallback } from 'react';
import {
  View, Text, StyleSheet, Dimensions, TouchableOpacity,
  PanResponder, ScrollView, Animated
} from 'react-native';
import { getIconForType, BackArrowIcon } from './Icons';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const RADIUS = SCREEN_W * 0.55;
const ANGLE_STEP = 0.42;
const ITEM_HEIGHT = 100;

export default function WheelMenu({ items, onSelect, goBack, title }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollY = useRef(new Animated.Value(0)).current;
  const currentIndex = useRef(0);

  // Simple vertical scroll-snapping list with wheel illusion
  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: false }
  );

  const getItemStyle = (index) => {
    const inputRange = [
      (index - 2) * ITEM_HEIGHT,
      (index - 1) * ITEM_HEIGHT,
      index * ITEM_HEIGHT,
      (index + 1) * ITEM_HEIGHT,
      (index + 2) * ITEM_HEIGHT,
    ];
    const scale = scrollY.interpolate({
      inputRange,
      outputRange: [0.75, 0.88, 1, 0.88, 0.75],
      extrapolate: 'clamp',
    });
    const opacity = scrollY.interpolate({
      inputRange,
      outputRange: [0.3, 0.6, 1, 0.6, 0.3],
      extrapolate: 'clamp',
    });
    const translateX = scrollY.interpolate({
      inputRange,
      outputRange: [-18, -8, 0, -8, -18],
      extrapolate: 'clamp',
    });
    return { scale, opacity, translateX };
  };

  return (
    <View style={styles.container}>
      {/* Decorative circle */}
      <View style={styles.decorCircle} />

      {/* Back button */}
      {goBack && (
        <TouchableOpacity style={styles.backBtn} onPress={goBack} activeOpacity={0.7}>
          <View style={styles.backLeaf}>
            <BackArrowIcon size={18} color="white" />
            <Text style={styles.backText}>VOLVER</Text>
          </View>
        </TouchableOpacity>
      )}

      {/* Watermark title */}
      <View style={styles.watermark} pointerEvents="none">
        <Text style={styles.watermarkText}>Parque{'\n'}Omar</Text>
      </View>

      {/* Center highlight line */}
      <View style={styles.centerLine} pointerEvents="none" />

      {/* Scroll list */}
      <Animated.ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingVertical: SCREEN_H / 2 - ITEM_HEIGHT / 2 }}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.y / ITEM_HEIGHT);
          setActiveIndex(Math.max(0, Math.min(idx, items.length - 1)));
        }}
      >
        {items.map((item, i) => {
          const { scale, opacity, translateX } = getItemStyle(i);
          const color = item.color || '#4d7c0f';
          return (
            <TouchableOpacity
              key={item.id || item.name + i}
              activeOpacity={0.8}
              onPress={() => onSelect(item)}
            >
              <Animated.View
                style={[styles.itemRow, { opacity, transform: [{ scale }, { translateX }] }]}
              >
                {/* Circle badge */}
                <View style={[styles.circle, { backgroundColor: color }]}>
                  {item.iconType
                    ? getIconForType(item.iconType, 28, 'white')
                    : <Text style={styles.circleInitial}>{(item.common || item.name).charAt(0).toUpperCase()}</Text>
                  }
                </View>

                {/* Text */}
                <View style={styles.textBlock}>
                  <Text style={styles.itemName} numberOfLines={1}>
                    {item.common || item.name}
                  </Text>
                  {(item.subtitle || item.type) ? (
                    <Text style={styles.itemSub} numberOfLines={1}>
                      {item.subtitle || item.type}
                    </Text>
                  ) : null}
                  {item.name && item.common ? (
                    <Text style={styles.itemSci} numberOfLines={1}>
                      {item.name}
                    </Text>
                  ) : null}
                </View>

                {/* Badge NEW */}
                {item.isCustom && (
                  <View style={styles.newBadge}>
                    <Text style={styles.newBadgeText}>NEW</Text>
                  </View>
                )}

                {/* Chevron */}
                {item.children && (
                  <Text style={[styles.chevron, { color }]}>›</Text>
                )}
              </Animated.View>
            </TouchableOpacity>
          );
        })}
      </Animated.ScrollView>

      {/* Scroll hint */}
      <View style={styles.hint} pointerEvents="none">
        <View style={styles.hintBar} />
        <Text style={styles.hintText}>DESLIZA</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f4',
  },
  decorCircle: {
    position: 'absolute',
    width: SCREEN_W * 1.1,
    height: SCREEN_W * 1.1,
    borderRadius: SCREEN_W * 0.55,
    borderWidth: 1,
    borderColor: '#d6d3d1',
    left: -SCREEN_W * 0.55,
    top: '50%',
    marginTop: -SCREEN_W * 0.55,
  },
  backBtn: {
    position: 'absolute',
    top: 52,
    left: 16,
    zIndex: 50,
  },
  backLeaf: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#65a30d',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  backText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 1,
  },
  watermark: {
    position: 'absolute',
    top: 64,
    right: 20,
    opacity: 0.12,
  },
  watermarkText: {
    fontSize: 48,
    fontWeight: '900',
    color: '#292524',
    textAlign: 'right',
    lineHeight: 52,
  },
  centerLine: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: ITEM_HEIGHT,
    marginTop: -ITEM_HEIGHT / 2,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: '#d6d3d1',
  },
  scrollView: {
    flex: 1,
    paddingLeft: 8,
  },
  itemRow: {
    height: ITEM_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 16,
  },
  circle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
    flexShrink: 0,
  },
  circleInitial: {
    color: 'white',
    fontSize: 26,
    fontWeight: '700',
  },
  textBlock: {
    flex: 1,
    paddingRight: 8,
  },
  itemName: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1c1917',
    lineHeight: 24,
  },
  itemSub: {
    fontSize: 13,
    fontWeight: '500',
    color: '#78716c',
    marginTop: 2,
  },
  itemSci: {
    fontSize: 11,
    fontStyle: 'italic',
    color: '#a8a29e',
    marginTop: 1,
  },
  newBadge: {
    backgroundColor: '#ef4444',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginRight: 4,
    flexShrink: 0,
  },
  newBadgeText: {
    color: 'white',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  chevron: {
    fontSize: 28,
    fontWeight: '300',
    flexShrink: 0,
  },
  hint: {
    position: 'absolute',
    bottom: 24,
    left: '50%',
    alignItems: 'center',
    transform: [{ translateX: -20 }],
    opacity: 0.4,
  },
  hintBar: {
    width: 3,
    height: 28,
    borderRadius: 2,
    backgroundColor: '#78716c',
  },
  hintText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#78716c',
    letterSpacing: 2,
    marginTop: 4,
  },
});
