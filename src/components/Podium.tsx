import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { useT } from '@/i18n';
import { boardValue } from '@/i18n/format';
import type { Board, BoardRow } from '@/lib/boards';
import { colors, display, font } from '@/theme';

// Visual order on the podium is 2nd, 1st, 3rd.
const SLOTS = [
  { place: 2, height: 108 },
  { place: 1, height: 148 },
  { place: 3, height: 84 },
];

/**
 * The top three as a podium. Blocks rise into place one after another whenever the board changes.
 * Empty places stay visible as "open" so a quiet board still invites the first entry.
 */
export function Podium({ rows, board }: { rows: BoardRow[]; board: Board }) {
  const { t } = useT();
  const rise = useState(() => SLOTS.map(() => new Animated.Value(0)))[0];

  useEffect(() => {
    rise.forEach((v) => v.setValue(0));
    Animated.stagger(
      110,
      [1, 0, 2].map((i) => Animated.spring(rise[i], { toValue: 1, useNativeDriver: true, speed: 9, bounciness: 7 })),
    ).start();
  }, [board.id, rows.length, rise]);

  return (
    <View style={s.row}>
      {SLOTS.map((slot, i) => {
        const row = rows.find((r) => r.rank === slot.place) ?? rows[slot.place - 1];
        const first = slot.place === 1;
        return (
          <Animated.View
            key={slot.place}
            style={[
              s.col,
              {
                opacity: rise[i],
                transform: [{ translateY: rise[i].interpolate({ inputRange: [0, 1], outputRange: [40, 0] }) }],
              },
            ]}
          >
            <View style={[s.avatar, { borderColor: MEDAL[slot.place - 1].fill }, first && s.avatarFirst]}>
              <Text style={s.initial}>{row ? row.display_name[0]?.toUpperCase() : '?'}</Text>
            </View>
            <Text style={s.name} numberOfLines={1}>
              {row ? row.display_name : t('ranking.open')}
            </Text>
            <Text style={s.value}>{row ? boardValue(t, board, row.value) : '—'}</Text>
            <View style={[s.block, { height: slot.height, backgroundColor: MEDAL[slot.place - 1].fill }]}>
              <Text style={[s.place, { color: MEDAL[slot.place - 1].ink }]}>{slot.place}</Text>
            </View>
          </Animated.View>
        );
      })}
    </View>
  );
}

/** Gold, silver and bronze blocks. Real metals, so they stay the same in every colour template. */
const MEDAL = [
  { fill: '#F5C542', ink: '#1E1600' },
  { fill: '#C9D3E6', ink: '#0B1324' },
  { fill: '#D98A4E', ink: '#1E0D02' },
] as const;

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  col: { flex: 1, alignItems: 'center', gap: 4 },
  avatar: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceHigh, borderWidth: 2, borderColor: colors.border, marginBottom: 4 },
  avatarFirst: { width: 56, height: 56, borderRadius: 28, borderWidth: 3 },
  initial: { fontFamily: display, color: colors.text, fontSize: 22, fontWeight: '700' },
  name: { fontFamily: font, color: colors.text, fontSize: 13, fontWeight: '700', maxWidth: '100%' },
  value: { fontFamily: font, color: colors.muted, fontSize: 12, fontWeight: '600', marginBottom: 6 },
  block: { width: '100%', borderTopLeftRadius: 16, borderTopRightRadius: 16, alignItems: 'center', paddingTop: 8 },
  place: { fontFamily: display, fontSize: 44, lineHeight: 48, fontWeight: '700' },
});
