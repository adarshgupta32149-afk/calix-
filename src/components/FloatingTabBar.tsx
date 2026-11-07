import Ionicons from '@expo/vector-icons/Ionicons';
import { usePathname } from 'expo-router';
import { TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import { useEffect, useState, type ComponentProps, type Ref } from 'react';
import { Animated, I18nManager, Platform, Pressable, StyleSheet, Text, useWindowDimensions, View, type ViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Key } from '@/i18n/en';
import { useT } from '@/i18n';
import { languageByCode } from '@/i18n/languages';
import * as haptics from '@/lib/haptics';
import { totalUnread } from '@/lib/social';
import { useSocial } from '@/state/SocialProvider';
import { colors, font } from '@/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

export const TABS: {
  name: string;
  href: '/' | '/feed' | '/shorts' | '/messages' | '/learn';
  icon: IconName;
  iconOn: IconName;
}[] = [
  { name: 'home', href: '/', icon: 'home-outline', iconOn: 'home' },
  { name: 'feed', href: '/feed', icon: 'people-outline', iconOn: 'people' },
  { name: 'shorts', href: '/shorts', icon: 'play-circle-outline', iconOn: 'play-circle' },
  { name: 'messages', href: '/messages', icon: 'chatbubbles-outline', iconOn: 'chatbubbles' },
  { name: 'learn', href: '/learn', icon: 'book-outline', iconOn: 'book' },
];

const PAD = 6;

/** Which tab the current path belongs to. */
export function tabIndexFor(pathname: string): number {
  const i = TABS.findIndex((t) => t.href !== '/' && pathname.startsWith(t.href));
  return i === -1 ? 0 : i;
}

type TabButtonProps = TabTriggerSlotProps & { tab: (typeof TABS)[number]; badge?: number; ref?: Ref<ViewInstance> };

function TabButton({ tab, badge, isFocused, onPress, ...rest }: TabButtonProps) {
  const { t } = useT();
  const label = t(`tabs.${tab.name}` as Key);
  return (
    <Pressable
      {...rest}
      onPress={(e) => {
        if (!isFocused) haptics.tap();
        onPress?.(e);
      }}
      style={s.tab}
      accessibilityRole="tab"
      accessibilityState={{ selected: !!isFocused }}
      accessibilityLabel={label}
    >
      <View>
        <Ionicons name={isFocused ? tab.iconOn : tab.icon} size={20} color={isFocused ? colors.onBrand : colors.muted} />
        {!!badge && (
          <View style={s.badge}>
            <Text style={s.badgeText}>{badge > 9 ? '9+' : badge}</Text>
          </View>
        )}
      </View>
      <Text style={[s.label, { color: isFocused ? colors.onBrand : colors.muted }]}>{label}</Text>
    </Pressable>
  );
}

/**
 * A floating navy bar. One orange pill springs to the active tab; each button is a TabTrigger,
 * so switching tabs keeps every tab's own state.
 */
export function FloatingTabBar() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const active = tabIndexFor(pathname);
  const unread = totalUnread(useSocial().social);
  const { width: screen } = useWindowDimensions();
  const { lang } = useT();
  // Right-to-left layouts list the tabs from the right, so the pill has to travel the other way.
  // The web flips the row as soon as the language changes; a phone flips it after the restart.
  const rtl = Platform.OS === 'web' ? !!languageByCode(lang)?.rtl : I18nManager.isRTL;
  const [barWidth, setBarWidth] = useState(Math.min(400, screen - 24));
  const segment = (barWidth - PAD * 2) / TABS.length;
  const x = useState(() => new Animated.Value(active))[0];

  useEffect(() => {
    Animated.spring(x, { toValue: active, useNativeDriver: true, speed: 14, bounciness: 9 }).start();
  }, [active, x]);

  return (
    <View pointerEvents="box-none" style={[s.wrap, { bottom: insets.bottom + 18 }]}>
      <View style={[s.bar, { width: Math.min(400, screen - 24) }]} onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}>
        <Animated.View
          style={[
            s.indicator,
            { width: segment, transform: [{ translateX: x.interpolate({ inputRange: [0, TABS.length - 1], outputRange: rtl ? [segment * (TABS.length - 1), 0] : [0, segment * (TABS.length - 1)] }) }] },
          ]}
        >
          <View style={s.indicatorFill} />
        </Animated.View>
        {TABS.map((tab) => (
          <TabTrigger key={tab.name} name={tab.name} asChild>
            <TabButton tab={tab} badge={tab.name === 'messages' ? unread : 0} />
          </TabTrigger>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  bar: {
    height: 64,
    borderRadius: 22,
    padding: PAD,
    flexDirection: 'row',
    backgroundColor: colors.navy,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 14 },
    elevation: 14,
  },
  indicator: { position: 'absolute', top: PAD, bottom: PAD, left: PAD },
  indicatorFill: { flex: 1, borderRadius: 16, backgroundColor: colors.brand },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  label: { fontFamily: font, fontSize: 11, fontWeight: '800' },
  badge: {
    position: 'absolute',
    top: -5,
    right: -9,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.heartFill,
    borderWidth: 2,
    borderColor: colors.navy,
  },
  badgeText: { fontFamily: font, color: colors.onHeart, fontSize: 10.5, fontWeight: '800' },
});
