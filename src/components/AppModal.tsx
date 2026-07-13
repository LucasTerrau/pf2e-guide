import React from 'react';
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import { useSettings } from '../context/SettingsContext';
import { radius, spacing, font } from '../theme';
import Button from './Button';

// Elemento de interface #2: Modal (componente).
type Props = {
  visible: boolean;
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  children?: React.ReactNode;
};

export default function AppModal({
  visible,
  title,
  message,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  onConfirm,
  onCancel,
  children,
}: Props) {
  const { colors } = useSettings();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable
          style={[styles.sheet, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
          onPress={(e) => e.stopPropagation()}
        >
          <Text style={[styles.title, { color: colors.gold }]}>{title}</Text>
          {!!message && <Text style={[styles.msg, { color: colors.textMuted }]}>{message}</Text>}
          {children}
          <View style={styles.row}>
            <Button label={cancelLabel} variant="ghost" onPress={onCancel} style={{ flex: 1 }} />
            <Button label={confirmLabel} onPress={onConfirm} style={{ flex: 1 }} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  sheet: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.xl },
  title: { fontFamily: font.mono, fontSize: font.size.lg, fontWeight: '700', marginBottom: spacing.sm },
  msg: { fontSize: font.size.md, lineHeight: 21, marginBottom: spacing.lg },
  row: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.md },
});
