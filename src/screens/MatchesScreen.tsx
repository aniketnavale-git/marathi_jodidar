import React, { useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Appbar, Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { dummyProfiles, Profile } from '../data/dummyData';

const FREE_MATCH_LIMIT = 5;
const PREMIUM_MATCH_LIMIT = 50;

const getMatchScore = (id: string) => 96 - ((parseInt(id, 10) || 1) % 4) * 3;

// Extra local-only profiles used to demonstrate the locked premium previews.
const premiumPreviewProfiles: Profile[] = Array.from({ length: 10 }, (_, index) => {
  const baseProfile = dummyProfiles[index % dummyProfiles.length];
  return {
    ...baseProfile,
    id: `premium-preview-${index + 1}`,
    name: `Premium Match ${index + 1}`,
    marathiName: `प्रीमियम प्रोफाइल ${index + 1}`,
  };
});

const allMockMatches = [...dummyProfiles, ...premiumPreviewProfiles];

export const MatchesScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const { language } = useLanguage();
  const isMr = language === 'mr';

  // Demo-only switch. Replace this with the user's subscription state later.
  const [isPremium, setIsPremium] = useState(false);
  const visibleMatches = useMemo(
    () => allMockMatches.slice(0, isPremium ? PREMIUM_MATCH_LIMIT : FREE_MATCH_LIMIT),
    [isPremium],
  );
  const lockedMatches = premiumPreviewProfiles;

  const openProfile = (profile: Profile) => navigation.navigate('ProfileDetails', { profile });

  const renderMatch = ({ item }: { item: Profile }) => {
    const displayName = isMr ? (item.marathiName || item.name) : item.name;
    const reasons = `${item.location.split(',')[0]} • ${item.education}`;

    return (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          { backgroundColor: theme.colors.surface, borderColor: theme.colors.outlineVariant, opacity: pressed ? 0.88 : 1 },
        ]}
        onPress={() => openProfile(item)}
        accessibilityLabel={`Open ${displayName}'s profile`}
      >
        <View style={styles.imageWrap}>
          <Image source={{ uri: item.imageUrl }} style={styles.image} />
        </View>
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: theme.colors.onSurface }]} numberOfLines={1}>{displayName}, {item.age}</Text>
            {item.isVerified && <MaterialCommunityIcons name="check-decagram" size={16} color={theme.colors.tertiary} />}
          </View>
          <Text style={[styles.profession, { color: theme.colors.primary }]} numberOfLines={1}>{item.profession}</Text>
          <Text style={[styles.meta, { color: theme.colors.onSurfaceVariant }]} numberOfLines={1}>{item.height} • {item.caste}</Text>
          <View style={styles.locationRow}>
            <MaterialCommunityIcons name="map-marker-outline" size={14} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.location, { color: theme.colors.onSurfaceVariant }]} numberOfLines={1}>{item.location}</Text>
          </View>
          <Text style={[styles.reason, { color: theme.colors.secondary }]} numberOfLines={1}>{isMr ? 'तुमच्यासाठी जुळते' : 'Why this matches'}: {reasons}</Text>
        </View>
        <View style={[styles.scoreBadge, { backgroundColor: theme.colors.primaryContainer }]}>
          <Text style={[styles.score, { color: theme.colors.primary }]}>{getMatchScore(item.id)}%</Text>
          <Text style={[styles.scoreLabel, { color: theme.colors.primary }]}>MATCH</Text>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar style="light" />
      <Appbar.Header style={[styles.appbar, { backgroundColor: theme.colors.primary }]}>
        <Appbar.Content title={isMr ? 'मॅचेस' : 'Matches'} titleStyle={[styles.appbarTitle, { color: theme.colors.onPrimary }]} />
        <Pressable style={styles.demoToggle} onPress={() => setIsPremium((current) => !current)} accessibilityLabel="Toggle demo premium membership">
          <MaterialCommunityIcons name={isPremium ? 'crown' : 'crown-outline'} size={15} color="#ffd76a" />
          <Text style={styles.demoToggleText}>{isPremium ? 'PREMIUM' : 'DEMO'}</Text>
        </Pressable>
      </Appbar.Header>

      <FlatList
        data={visibleMatches}
        keyExtractor={(item) => item.id}
        renderItem={renderMatch}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={[styles.summary, { backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.outlineVariant }]}>
              <Text style={[styles.summaryTitle, { color: theme.colors.onSurface }]}>Today's curated matches</Text>
              <Text style={[styles.summarySubtitle, { color: theme.colors.onSurfaceVariant }]}>Fresh profiles selected for your preferences.</Text>
            </View>
          </View>
        }
        ListFooterComponent={
          <View>
            {!isPremium && lockedMatches.length > 0 && (
              <View style={styles.lockedSection}>
                <View style={styles.lockedSectionHeader}>
                  <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Premium picks</Text>
                  <Text style={[styles.sectionSubtitle, { color: theme.colors.onSurfaceVariant }]}>More compatible profiles are waiting</Text>
                </View>
                {lockedMatches.map((item) => {
                  return (
                    <View key={item.id} style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.outlineVariant }]}>
                      <View style={styles.imageWrap}>
                        <Image source={{ uri: item.imageUrl }} style={styles.image} blurRadius={40} />
                        <View style={styles.lockBadge}><MaterialCommunityIcons name="lock" size={12} color="#ffffff" /></View>
                      </View>
                      <View style={styles.info}>
                        <View style={styles.nameRow}>
                          <Text style={[styles.name, { color: theme.colors.onSurface }]} numberOfLines={1}>Premium profile</Text>
                          <MaterialCommunityIcons name="lock-outline" size={16} color={theme.colors.primary} />
                        </View>
                        <Text style={[styles.profession, { color: theme.colors.primary }]} numberOfLines={1}>Unlock to view details</Text>
                        <Text style={[styles.meta, { color: theme.colors.onSurfaceVariant }]} numberOfLines={1}>Private match • Premium</Text>
                        <View style={styles.locationRow}>
                          <MaterialCommunityIcons name="map-marker-outline" size={14} color={theme.colors.onSurfaceVariant} />
                          <Text style={[styles.location, { color: theme.colors.onSurfaceVariant }]} numberOfLines={1}>Location hidden</Text>
                        </View>
                        <Text style={[styles.reason, { color: theme.colors.secondary }]} numberOfLines={1}>Unlock to see why this matches</Text>
                      </View>
                      <View style={[styles.scoreBadge, { backgroundColor: theme.colors.primaryContainer }]}>
                        <Text style={[styles.score, { color: theme.colors.primary }]}>{getMatchScore(item.id)}%</Text>
                        <Text style={[styles.scoreLabel, { color: theme.colors.primary }]}>MATCH</Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}

            {!isPremium && (
              <View style={[styles.premiumCard, { backgroundColor: theme.colors.primary }]}>
                <View style={styles.premiumIcon}><MaterialCommunityIcons name="crown" size={22} color="#8d5b00" /></View>
                <View style={styles.premiumCopy}>
                  <Text style={styles.premiumTitle}>Unlock more matches</Text>
                  <Text style={styles.premiumText}>See {premiumPreviewProfiles.length} more profiles selected for you.</Text>
                  <Pressable style={styles.unlockButton} onPress={() => setIsPremium(true)}><Text style={styles.unlockButtonText}>Preview Premium</Text><MaterialCommunityIcons name="arrow-right" size={16} color={theme.colors.primary} /></Pressable>
                </View>
              </View>
            )}

            <View style={styles.footer}><Text style={[styles.footerTitle, { color: theme.colors.onSurface }]}>{isPremium ? 'You have seen all premium picks' : "That's all for today"}</Text><Text style={[styles.footerText, { color: theme.colors.onSurfaceVariant }]}>{isPremium ? 'We will keep looking for meaningful matches.' : 'New recommendations will arrive tomorrow.'}</Text></View>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  appbar: { elevation: 0 },
  appbarTitle: { fontSize: 20, fontWeight: '700' },
  demoToggle: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 11, paddingVertical: 7, marginRight: 10, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.16)' },
  demoToggleText: { color: '#fff4cf', fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  summary: { marginTop: -16, marginHorizontal: -16, marginBottom: 16, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 14, borderBottomWidth: 1 },
  summaryTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  summaryCopy: { flex: 1, paddingRight: 12 },
  summaryTitle: { fontSize: 16, fontWeight: '800' },
  summarySubtitle: { fontSize: 13, marginTop: 4 },
  list: { padding: 16, paddingBottom: 100 },
  sectionTitle: { fontSize: 17, fontWeight: '800' },
  sectionSubtitle: { fontSize: 13, marginTop: 3 },
  card: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 12, marginBottom: 12, borderWidth: 1, elevation: 2, shadowColor: '#000000', shadowOpacity: 0.06, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  imageWrap: { position: 'relative' },
  image: { width: 82, height: 100, borderRadius: 12, backgroundColor: '#eeeeee' },
  lockBadge: { position: 'absolute', top: 6, right: 6, width: 23, height: 23, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: 'rgba(144,28,96,0.9)' },
  info: { flex: 1, marginLeft: 12, marginRight: 7 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  name: { flexShrink: 1, fontSize: 17, fontWeight: '800' },
  profession: { fontSize: 14, fontWeight: '600', marginTop: 4 },
  meta: { fontSize: 13, marginTop: 3 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 3 },
  location: { flex: 1, fontSize: 13 },
  reason: { fontSize: 12, marginTop: 6 },
  scoreBadge: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: 26 },
  score: { fontSize: 15.5, fontWeight: '800' },
  scoreLabel: { fontSize: 9, fontWeight: '800', marginTop: 1 },
  premiumCard: { flexDirection: 'row', borderRadius: 18, padding: 16, marginTop: 4, marginBottom: 18 },
  premiumIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 21, backgroundColor: '#ffd76a' },
  premiumCopy: { flex: 1, marginLeft: 12 },
  premiumTitle: { color: '#ffffff', fontSize: 17, fontWeight: '800' },
  premiumText: { color: '#fbe9f1', fontSize: 13, lineHeight: 19, marginTop: 3 },
  unlockButton: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 5, backgroundColor: '#ffffff', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8, marginTop: 12 },
  unlockButtonText: { color: '#901c60', fontSize: 12, fontWeight: '800' },
  lockedSection: { marginBottom: 8 },
  lockedSectionHeader: { marginBottom: 12 },
  lockedCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, borderWidth: 1, padding: 9, marginTop: 10, overflow: 'hidden' },
  lockedImage: { width: 55, height: 55, borderRadius: 10 },
  lockedCopy: { flex: 1, marginLeft: 11 },
  lockedName: { fontSize: 14, fontWeight: '700' },
  lockedMeta: { fontSize: 12, marginTop: 4 },
  footer: { alignItems: 'center', paddingVertical: 24, paddingHorizontal: 24 },
  footerTitle: { fontSize: 16.5, fontWeight: '700', marginTop: 8 },
  footerText: { fontSize: 14, marginTop: 4, textAlign: 'center' },
});

export default MatchesScreen;
