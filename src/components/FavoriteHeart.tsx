import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { useSettings } from '../context/SettingsContext';
import { useFavorites, type Favorite } from '../context/FavoritesContext';

export default function FavoriteHeart({ item, size = 22 }: { item: Favorite; size?: number }) {
  const { colors, reduzirMovimento } = useSettings();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(item.type, item.id);
  const scale = useRef(new Animated.Value(1)).current;
  const press = () => {
    toggleFavorite(item);
    if (reduzirMovimento) return;
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.4, useNativeDriver: true, speed: 40, bounciness: 14 }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30 }),
    ]).start();
  };
  return <Pressable onPress={press} hitSlop={10} accessibilityRole="button" accessibilityLabel={favorite ? `Remover ${item.title} dos favoritos` : `Favoritar ${item.title}`} accessibilityState={{ selected: favorite }}><Animated.View style={{ transform: [{ scale }] }}><Text style={[styles.heart, { fontSize: size, color: favorite ? colors.heart : colors.textFaint }]}>{favorite ? '♥' : '♡'}</Text></Animated.View></Pressable>;
}
const styles = StyleSheet.create({ heart: { lineHeight: 26 } });
