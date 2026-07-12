import React, { useRef } from 'react';
import { View, Text, Animated, StyleSheet, Pressable } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';
import { useSettings } from '../context/SettingsContext';
import { useFavorites, Favorite } from '../context/FavoritesContext';
import { Tag } from './Tag';
import FavoriteHeart from './FavoriteHeart';
import { radius, spacing, font } from '../theme';

// Cartão genérico (classe/magia/condição/dica).
// GESTO: duplo-toque favorita (estilo Instagram) e dispara um "burst" animado.
// TAP simples abre o item (onPress).
type Props = {
  favorite: Favorite;
  title: string;
  subtitle?: string;
  body?: string;
  tags?: string[];
  badge?: string; // ex.: "Nível 3", "Valor 1"
  onPress?: () => void;
  showHeart?: boolean;
};

export default function EntityCard({
  favorite,
  title,
  subtitle,
  body,
  tags,
  badge,
  onPress,
  showHeart = true,
}: Props) {
  const { colors, reduzirMovimento } = useSettings();
  const { toggleFavorite, isFavorite } = useFavorites();
  const burst = useRef(new Animated.Value(0)).current;

  const doBurst = () => {
    // só favorita no duplo-toque se ainda não for favorito (evita remover sem querer)
    if (!isFavorite(favorite.type, favorite.id)) toggleFavorite(favorite);
    if (reduzirMovimento) return;
    burst.setValue(0);
    Animated.timing(burst, { toValue: 1, duration: 550, useNativeDriver: true }).start();
  };

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .maxDuration(300)
    .onEnd(() => runOnJS(doBurst)());

  const burstStyle = {
    opacity: burst.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 1, 0] }),
    transform: [{ scale: burst.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1.8] }) }],
  };

  return (
    <GestureDetector gesture={doubleTap}>
      <Pressable
        onPress={onPress}
        accessibilityRole={onPress ? 'button' : 'text'}
        accessibilityLabel={`${title}${subtitle ? ', ' + subtitle : ''}. Use o botão de coração para favoritar; duplo toque também funciona.`}
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
      >
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <View style={styles.titleRow}>
              <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
              {!!badge && (
                <Text style={[styles.badge, { color: colors.gold, borderColor: colors.goldDim }]}>
                  {badge}
                </Text>
              )}
            </View>
            {!!subtitle && <Text style={[styles.subtitle, { color: colors.textMuted }]}>{subtitle}</Text>}
          </View>
          {showHeart && <FavoriteHeart item={favorite} />}
        </View>

        {!!body && <Text style={[styles.body, { color: colors.textMuted }]}>{body}</Text>}

        {!!tags?.length && (
          <View style={styles.tags}>
            {tags.map((t) => (
              <Tag key={t} label={t} />
            ))}
          </View>
        )}

        {/* coração do burst do duplo-toque */}
        <Animated.Text style={[styles.burst, { color: colors.heart, pointerEvents: 'none' }, burstStyle]}>
          ♥
        </Animated.Text>
      </Pressable>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.md, overflow: 'hidden' },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  title: { fontFamily: font.mono, fontSize: font.size.lg, fontWeight: '700' },
  badge: { fontSize: font.size.xs, fontFamily: font.mono, borderWidth: 1, borderRadius: radius.sm, paddingHorizontal: 6, paddingVertical: 1 },
  subtitle: { fontSize: font.size.sm, marginTop: 2 },
  body: { fontSize: font.size.sm, lineHeight: 20, marginTop: spacing.sm },
  tags: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md, flexWrap: 'wrap' },
  burst: { position: 'absolute', alignSelf: 'center', top: '30%', fontSize: 64 },
});
