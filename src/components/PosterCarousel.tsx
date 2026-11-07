import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollViewInstance } from 'react-native';

import type { Poster, PosterTone } from '@/lib/posters';
import { useT } from '@/i18n';
import type { Key } from '@/i18n/en';
import type { Period } from '@/lib/time';
import { alpha, colors, display, font, radius } from '@/theme';

const TONES: Record<PosterTone, { bg: readonly [string, string, ...string[]]; ink: string; soft: string; light: boolean }> = {
  // Four looks, all from the colour system: warm paper, navy, gold (rank) and the brand orange.
  frost: { bg: ['#F7F3ED', '#ECE5DA'], ink: colors.onLight, soft: '#5B4A3C', light: true },
  navy: { bg: [colors.panelHi, colors.surface], ink: colors.text, soft: colors.muted, light: false },
  ink: { bg: [colors.panelMid, colors.surface], ink: colors.text, soft: colors.muted, light: false },
  gold: { bg: ['#FFD65C', '#FFBA24'], ink: colors.onGold, soft: '#5A4100', light: true },
  ember: { bg: [colors.brandHi, colors.brandLo], ink: colors.onBrand, soft: colors.onBrandMuted, light: true },
};

const AUTO_MS = 4800;

/** A 4:3 poster slot that glides to the next poster every few seconds and can be swiped. */
export function PosterCarousel({ posters, period }: { posters: Poster[]; period: Period }) {
  const scroller = useRef<ScrollViewInstance>(null);
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const held = useRef(false);

  const show = (i: number, animated: boolean) => {
    indexRef.current = i;
    setIndex(i);
    if (width) scroller.current?.scrollTo({ x: i * width, animated });
  };

  useEffect(() => {
    if (!width || posters.length < 2) return;
    const timer = setInterval(() => {
      if (held.current) return;
      const next = (indexRef.current + 1) % posters.length;
      indexRef.current = next;
      setIndex(next);
      scroller.current?.scrollTo({ x: next * width, animated: true });
    }, AUTO_MS);
    return () => clearInterval(timer);
  }, [width, posters.length]);

  const onSettle = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!width) return;
    show(Math.round(e.nativeEvent.contentOffset.x / width), false);
    held.current = false;
  };

  const current = posters[index] ?? posters[0];
  const lightDots = current ? TONES[current.tone].light && !current.imageUrl : false;

  return (
    <View
      style={s.frame}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      accessibilityRole="adjustable"
      accessibilityLabel={`Poster ${index + 1} of ${posters.length}`}
    >
      {width > 0 && (
        <ScrollView
          ref={scroller}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScrollBeginDrag={() => (held.current = true)}
          onMomentumScrollEnd={onSettle}
          scrollEventThrottle={32}
          style={StyleSheet.absoluteFill}
        >
          {posters.map((p) => (
            <View key={p.id} style={{ width, height: '100%' }}>
              {p.imageUrl ? <Image source={{ uri: p.imageUrl }} style={StyleSheet.absoluteFill} resizeMode="cover" /> : <TextPoster poster={p} period={period} />}
            </View>
          ))}
        </ScrollView>
      )}
      {posters.length > 1 && (
        <View style={s.dots} pointerEvents="none">
          {posters.map((p, i) => (
            <View
              key={p.id}
              style={[
                s.dot,
                { backgroundColor: lightDots ? alpha(colors.navy, 0.28) : alpha(colors.text, 0.4) },
                i === index && { width: 18, backgroundColor: lightDots ? colors.onFrost : colors.text },
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

function TextPoster({ poster, period }: { poster: Poster; period: Period }) {
  const { t: tr } = useT();
  const t = TONES[poster.tone];
  return (
    <LinearGradient colors={t.bg} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.poster}>
      <Text style={[s.mark, { color: t.ink }]} numberOfLines={1}>
        {poster.mark}
      </Text>
      <View style={s.topRow}>
        <View style={[s.badge, { backgroundColor: t.light ? alpha(colors.navy, 0.10) : alpha(colors.bg, 0.45) }]}>
          <Text style={[s.badgeText, { color: t.ink }]}>{tr(`period.${period}.label` as Key).toUpperCase()}</Text>
        </View>
        {poster.sample && <Text style={[s.sample, { color: t.soft }]}>{tr('poster.sample')}</Text>}
      </View>
      <View style={{ gap: 6 }}>
        <Text style={[s.headline, { color: t.ink }]}>{poster.lines.join('\n').toUpperCase()}</Text>
        <Text style={[s.caption, { color: t.soft }]}>{poster.caption}</Text>
      </View>
    </LinearGradient>
  );
}

const s = StyleSheet.create({
  frame: { aspectRatio: 4 / 3, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  poster: { flex: 1, padding: 20, justifyContent: 'space-between' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: { paddingHorizontal: 9, paddingVertical: 5, borderRadius: 999 },
  badgeText: { fontFamily: font, fontSize: 11.5, fontWeight: '800', letterSpacing: 1 },
  sample: { fontFamily: font, fontSize: 11.5, fontWeight: '700' },
  mark: { position: 'absolute', right: -6, top: 4, fontFamily: display, fontSize: 150, lineHeight: 160, fontWeight: '700', opacity: 0.08 },
  headline: { fontFamily: display, fontSize: 44, lineHeight: 42, fontWeight: '700', letterSpacing: 0.2 },
  caption: { fontFamily: font, fontSize: 14, fontWeight: '600' },
  dots: { position: 'absolute', right: 16, bottom: 16, flexDirection: 'row', gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3 },
});
