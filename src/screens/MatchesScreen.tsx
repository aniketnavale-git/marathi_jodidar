import React from 'react';
import { FlatList, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Appbar, Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { dummyProfiles, Profile } from '../data/dummyData';
import { primaryColor } from '../theme/theme';

const todayMatches = dummyProfiles.slice(0, 5);

const getMatchScore = (id: string) => 96 - ((parseInt(id, 10) || 1) % 4) * 3;

export const MatchesScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const { language } = useLanguage();
  const isMr = language === 'mr';

  const renderMatch = ({ item, index }: { item: Profile; index: number }) => {
    const displayName = isMr ? (item.marathiName || item.name) : item.name;
    const reasons = `${item.location.split(',')[0]} • ${item.education}`;

    return (
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.outlineVariant,
          },
        ]}
        activeOpacity={0.88}
        onPress={() => navigation.navigate('ProfileDetails', { profile: item })}
        accessibilityLabel={isMr ? `${displayName} चे प्रोफाइल उघडा` : `Open ${displayName}'s profile`}
      >
        <View style={styles.imageWrap}>
          <Image source={{ uri: item.imageUrl }} style={styles.image} />
          <View style={styles.positionBadge}><Text style={styles.positionText}>{index + 1}/5</Text></View>
        </View>
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: theme.colors.onSurface }]} numberOfLines={1}>
              {displayName}, {item.age}
            </Text>
            {item.isVerified && <MaterialCommunityIcons name="check-decagram" size={16} color={theme.colors.tertiary} />}
          </View>
          <Text style={[styles.profession, { color: theme.colors.primary }]} numberOfLines={1}>{item.profession}</Text>
          <Text style={styles.meta} numberOfLines={1}>{item.height} • {item.caste}</Text>
          <View style={styles.locationRow}>
            <MaterialCommunityIcons name="map-marker-outline" size={14} color={theme.colors.onSurfaceVariant} />
            <Text style={styles.location} numberOfLines={1}>{item.location}</Text>
          </View>
          <Text style={styles.reason} numberOfLines={1}>
            {isMr ? 'तुमच्यासाठी जुळते' : 'Why this matches'}: {reasons}
          </Text>
        </View>
        <View style={[styles.scoreBadge, { backgroundColor: theme.colors.primaryContainer }]}>
          <Text style={[styles.score, { color: theme.colors.primary }]}>{getMatchScore(item.id)}%</Text>
          <Text style={[styles.scoreLabel, { color: theme.colors.primary }]}>{isMr ? 'जुळणी' : 'MATCH'}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar style="light" />
      <Appbar.Header style={{ backgroundColor: theme.colors.primary, elevation: 0 }}>
        <Appbar.Content
          title={isMr ? 'आजच्या ५ जुळण्या' : "Today's 5 Matches"}
          titleStyle={{ color: theme.colors.onPrimary, fontSize: 20, fontWeight: '600' }}
        />
      </Appbar.Header>

      <View
        style={[
          styles.header,
          {
            backgroundColor: theme.colors.surface,
            borderBottomColor: theme.colors.outlineVariant,
          },
        ]}
      >
        <View style={styles.headerTitleRow}>
          <Text style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
            {isMr ? 'तुमच्यासाठी खास निवडलेली प्रोफाइल्स' : 'Profiles selected especially for you'}
          </Text>
          <View style={[styles.countBadge, { backgroundColor: theme.colors.primaryContainer }]}>
            <Text style={[styles.countText, { color: theme.colors.primary }]}>{todayMatches.length}/5</Text>
          </View>
        </View>
        <View style={[styles.progressTrack, { backgroundColor: theme.colors.surfaceVariant }]}>
          <View
            style={[
              styles.progressFill,
              { width: `${(todayMatches.length / 5) * 100}%`, backgroundColor: theme.colors.primary },
            ]}
          />
        </View>
      </View>
      <FlatList
        data={todayMatches}
        keyExtractor={(item) => item.id}
        renderItem={renderMatch}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          <View style={styles.footer}>
            <MaterialCommunityIcons name="calendar-check-outline" size={28} color={theme.colors.primary} />
            <Text style={styles.footerTitle}>{isMr ? 'आजच्या जुळण्या पूर्ण झाल्या' : "You've reached today's matches"}</Text>
            <Text style={styles.footerText}>{isMr ? 'उद्या नवीन जुळण्या तपासा.' : 'Check back tomorrow for new profiles.'}</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f6' },
  header: { backgroundColor: '#ffffff', paddingHorizontal: 16, paddingTop: 14, paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: '#eeeeee' },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: primaryColor, fontSize: 21, fontWeight: '800' },
  subtitle: { color: '#666666', fontSize: 14, marginTop: 3 },
  countBadge: { backgroundColor: '#fce4ec', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 7 },
  countText: { color: primaryColor, fontSize: 13.5, fontWeight: '800' },
  progressTrack: { height: 5, backgroundColor: '#f0dbe4', borderRadius: 3, marginTop: 14, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: primaryColor, borderRadius: 3 },
  list: { padding: 16, paddingBottom: 100 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: 16, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#eeeeee', elevation: 2, shadowColor: '#000000', shadowOpacity: 0.06, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  imageWrap: { position: 'relative' },
  image: { width: 82, height: 100, borderRadius: 12, backgroundColor: '#eeeeee' },
  positionBadge: { position: 'absolute', left: 5, bottom: 5, backgroundColor: 'rgba(0,0,0,0.62)', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  positionText: { color: '#ffffff', fontSize: 10.5, fontWeight: '700' },
  info: { flex: 1, marginLeft: 12, marginRight: 7 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  name: { flexShrink: 1, color: '#222222', fontSize: 17, fontWeight: '800' },
  profession: { color: primaryColor, fontSize: 14, fontWeight: '600', marginTop: 4 },
  meta: { color: '#666666', fontSize: 13, marginTop: 3 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 3 },
  location: { flex: 1, color: '#777777', fontSize: 13 },
  reason: { color: '#8a4b68', fontSize: 12, marginTop: 6 },
  scoreBadge: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff1f6', borderRadius: 26 },
  score: { color: primaryColor, fontSize: 15.5, fontWeight: '800' },
  scoreLabel: { color: primaryColor, fontSize: 9, fontWeight: '800', marginTop: 1 },
  footer: { alignItems: 'center', paddingVertical: 24, paddingHorizontal: 24 },
  footerTitle: { color: '#444444', fontSize: 16.5, fontWeight: '700', marginTop: 8 },
  footerText: { color: '#777777', fontSize: 14, marginTop: 4 },
});

export default MatchesScreen;
