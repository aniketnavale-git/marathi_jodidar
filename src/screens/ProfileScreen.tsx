import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  Modal,
  Pressable,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Appbar, Divider, Surface, Switch, Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useInterests } from '../context/InterestsContext';

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

interface SettingRowItem {
  key: string;
  icon: IconName;
  title: string;
  sub: string;
  badgeText?: string;
  switchValue?: boolean;
  onToggle?: (val: boolean) => void;
  onPress?: () => void;
  hideArrow?: boolean;
}

const SettingsSectionCard = ({
  title,
  items,
}: {
  title: string;
  items: SettingRowItem[];
}) => {
  const theme = useTheme();

  return (
    <Surface
      style={[
        styles.sectionCard,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.outlineVariant,
        },
      ]}
      elevation={1}
    >
      <Text style={[styles.sectionHeaderText, { color: theme.colors.primary }]}>{title}</Text>

      {items.map((item, index) => {
        const isSwitchRow = typeof item.switchValue === 'boolean';
        const isStaticRow = !isSwitchRow && !item.onPress;

        return (
          <React.Fragment key={item.key}>
            <TouchableOpacity
              style={styles.settingRow}
              activeOpacity={isSwitchRow || isStaticRow ? 1 : 0.72}
              disabled={isStaticRow}
              onPress={isSwitchRow ? () => item.onToggle?.(!item.switchValue) : item.onPress}
            >
              <View style={styles.rowIconBox}>
                <MaterialCommunityIcons name={item.icon} size={22} color={theme.colors.primary} />
              </View>

              <View style={styles.rowTextCol}>
                <Text style={styles.rowLabel}>{item.title}</Text>
                <Text style={styles.rowSub}>{item.sub}</Text>
              </View>

              {isSwitchRow ? (
                <Switch
                  value={item.switchValue}
                  onValueChange={item.onToggle}
                  color={theme.colors.primary}
                />
              ) : item.badgeText ? (
                <View style={[styles.valuePill, { backgroundColor: theme.colors.primaryContainer }]}>
                  <Text style={[styles.valuePillText, { color: theme.colors.primary }]}>
                    {item.badgeText}
                  </Text>
                </View>
              ) : !item.hideArrow && item.onPress ? (
                <MaterialCommunityIcons name="chevron-right" size={20} color="#b5b5be" />
              ) : null}
            </TouchableOpacity>

            {index < items.length - 1 && (
              <Divider style={[styles.rowDivider, { backgroundColor: theme.colors.surfaceVariant }]} />
            )}
          </React.Fragment>
        );
      })}
    </Surface>
  );
};

export const ProfileScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { logout, currentUserPhone } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const { sentInterests, favorites } = useInterests();
  const isMr = language === 'mr';

  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [showPhoneToMatches, setShowPhoneToMatches] = useState(true);
  const [hideProfile, setHideProfile] = useState(false);
  const [alertsEnabled, setAlertsEnabled] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      t('logoutConfirmTitle'),
      t('logoutConfirmMsg'),
      [
        { text: t('cancel'), style: 'cancel' },
        {
          text: t('logout'),
          style: 'destructive',
          onPress: () => logout(),
        },
      ]
    );
  };

  const showInfoAlert = (title: string, msg: string) => {
    Alert.alert(title, msg);
  };

  const stats = [
    { value: '48', label: t('profileViews') },
    { value: String(sentInterests.size || 12), label: t('interestsSentStat') },
    { value: String(favorites.size || 5), label: t('matchesStat') },
  ];

  const profileSettings: SettingRowItem[] = [
    {
      key: 'edit',
      icon: 'account-edit-outline',
      title: isMr ? 'प्रोफाइल माहिती' : 'Edit Profile',
      sub: isMr ? 'वय २६ • B.E. Computer • पुणे' : 'Age 26 • B.E. Computer • Pune',
      onPress: () =>
        showInfoAlert(
          isMr ? 'प्रोफाइल माहिती' : 'Edit Profile',
          isMr ? 'तुमची मूलभूत माहिती व नोकरी तपशील येथे संपादित करता येईल.' : 'Update your basic info, education, and profession.'
        ),
    },
    {
      key: 'partner',
      icon: 'heart-multiple-outline',
      title: isMr ? 'अपेक्षित जोडीदार' : 'Partner Preferences',
      sub: isMr ? 'वय २२-२७ • पुणे / मुंबई • पदवीधर' : 'Age 22-27 • Pune / Mumbai • Graduate',
      onPress: () =>
        showInfoAlert(
          isMr ? 'अपेक्षित जोडीदार' : 'Partner Preferences',
          isMr ? 'तुमच्या जोडीदाराविषयीच्या अपेक्षा सेट करा.' : 'Manage preferred age, city, education, and caste.'
        ),
    },
    {
      key: 'horoscope',
      icon: 'star-four-points-outline',
      title: isMr ? 'कुंडली व पत्रिका' : 'Horoscope & Kundali',
      sub: isMr ? 'कर्क रास • मंगळ नाही' : 'Kark Rashi • Non-Manglik',
      onPress: () =>
        showInfoAlert(
          isMr ? 'कुंडली व पत्रिका' : 'Horoscope & Kundali',
          isMr ? 'रास, नक्षत्र आणि जन्मवेळ माहिती अपडेट करा.' : 'Update Rashi, Nakshatra, and birth time.'
        ),
    },
    {
      key: 'photos',
      icon: 'camera-outline',
      title: isMr ? 'फोटो व्यवस्थापन' : 'Manage Photos',
      sub: isMr ? '१ प्रोफाइल फोटो अपलोड केला आहे' : '1 profile photo uploaded',
      onPress: () =>
        showInfoAlert(
          isMr ? 'फोटो व्यवस्थापन' : 'Manage Photos',
          isMr ? 'तुमचे गॅलरी फोटो जोडा किंवा बदला.' : 'Add or update your gallery photos.'
        ),
    },
  ];

  const appPrivacySettings: SettingRowItem[] = [
    {
      key: 'language',
      icon: 'translate',
      title: isMr ? 'ॲप भाषा' : 'App Language',
      sub: isMr ? 'मराठी किंवा English निवडा' : 'Choose Marathi or English',
      badgeText: isMr ? 'मराठी' : 'English',
      onPress: () => setLanguageModalVisible(true),
    },
    {
      key: 'plan',
      icon: 'crown-outline',
      title: isMr ? 'सदस्यत्व प्लॅन' : 'Membership Plan',
      sub: isMr ? 'सध्याचा प्लॅन: मूलभूत (मोफत)' : 'Current plan: Basic (Free)',
      badgeText: isMr ? 'अपग्रेड' : 'Upgrade',
      onPress: () => navigation.navigate('Plan'),
    },
    {
      key: 'phoneVisibility',
      icon: 'phone-lock-outline',
      title: isMr ? 'मॅचेसना नंबर दाखवा' : 'Show Phone to Matches',
      sub: isMr
        ? (showPhoneToMatches ? 'स्वीकारलेल्या मॅचेसना संपर्क दिसेल' : 'संपर्क नंबर लपवला आहे')
        : (showPhoneToMatches ? 'Visible to accepted matches' : 'Phone number hidden'),
      switchValue: showPhoneToMatches,
      onToggle: setShowPhoneToMatches,
    },
    {
      key: 'hideProfile',
      icon: 'eye-off-outline',
      title: isMr ? 'प्रोफाइल तात्पुरते लपवा' : 'Hide Profile Temporarily',
      sub: isMr
        ? (hideProfile ? 'प्रोफाइल शोधात दिसत नाही' : 'प्रोफाइल सर्वांना सक्रिय दिसत आहे')
        : (hideProfile ? 'Paused from search & matches' : 'Active and visible to matches'),
      switchValue: hideProfile,
      onToggle: setHideProfile,
    },
    {
      key: 'alerts',
      icon: 'bell-outline',
      title: isMr ? 'सूचना आणि अलर्ट्स' : 'Match & Chat Alerts',
      sub: isMr ? 'नवीन पसंती व मेसेज सूचना मिळवा' : 'Receive interest and message alerts',
      switchValue: alertsEnabled,
      onToggle: setAlertsEnabled,
    },
  ];

  const supportSettings: SettingRowItem[] = [
    {
      key: 'blocked',
      icon: 'account-cancel-outline',
      title: isMr ? 'ब्लॉक केलेले प्रोफाइल्स' : 'Blocked Profiles',
      sub: isMr ? '० ब्लॉक केलेले प्रोफाइल्स' : '0 profiles blocked',
      onPress: () =>
        showInfoAlert(
          isMr ? 'ब्लॉक केलेले प्रोफाइल्स' : 'Blocked Profiles',
          isMr ? 'सध्या कोणतीही प्रोफाइल ब्लॉक केलेली नाही.' : 'You have not blocked any profiles.'
        ),
    },
    {
      key: 'support',
      icon: 'help-circle-outline',
      title: isMr ? 'मदत व ग्राहक सेवा' : 'Help & Support',
      sub: 'support@marathijodidar.in • 10 AM - 7 PM',
      onPress: () =>
        showInfoAlert(
          isMr ? 'मदत व ग्राहक सेवा' : 'Help & Support',
          isMr
            ? 'ईमेल: support@marathijodidar.in\nवेळ: सकाळी १० ते संध्याकाळी ७'
            : 'Email: support@marathijodidar.in\nHours: 10 AM – 7 PM'
        ),
    },
    {
      key: 'legal',
      icon: 'file-document-outline',
      title: isMr ? 'गोपनीयता धोरण व अटी' : 'Privacy Policy & Terms',
      sub: isMr ? 'डेटा सुरक्षा आणि वापर अटी पहा' : 'View privacy & usage terms',
      onPress: () =>
        showInfoAlert(
          isMr ? 'गोपनीयता आणि सुरक्षितता' : 'Privacy & Terms',
          isMr
            ? 'तुमचा डेटा पूर्णपणे सुरक्षित व एनक्रिप्टेड आहे.'
            : 'Your personal data and phone number are protected.'
        ),
    },
    {
      key: 'version',
      icon: 'information-outline',
      title: isMr ? 'ॲप आवृत्ती' : 'App Version',
      sub: 'Marathi Jodidar v1.0.0',
      hideArrow: true,
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar style="light" />

      {/* Consistent Burgundy App Bar */}
      <Appbar.Header style={[styles.appbar, { backgroundColor: theme.colors.primary }]}>
        <Appbar.Content
          title={isMr ? 'माझे खाते' : 'Account'}
          titleStyle={[styles.appbarTitle, { color: theme.colors.onPrimary }]}
        />
        <Appbar.Action
          icon="bell-outline"
          color={theme.colors.onPrimary}
          accessibilityLabel={t('notificationsTitle')}
          onPress={() => navigation.navigate('Notifications')}
        />
      </Appbar.Header>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 92 + insets.bottom },
        ]}
      >
        {/* Simple Informative Identity & Stats Card */}
        <Surface
          style={[
            styles.identityCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.outlineVariant,
            },
          ]}
          elevation={1}
        >
          <View style={styles.identityTopRow}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80' }}
              style={styles.avatar}
            />

            <View style={styles.identityInfo}>
              <View style={styles.nameRow}>
                <Text style={[styles.userName, { color: theme.colors.primary }]} numberOfLines={1}>
                  {isMr ? 'अनिकेत नवले' : 'Aniket Navale'}
                </Text>
                <MaterialCommunityIcons name="check-decagram" size={18} color={theme.colors.tertiary} />
              </View>

              <Text style={styles.userSub} numberOfLines={1}>
                {isMr ? 'ID: MJ98213' : 'ID: MJ98213'}
                {currentUserPhone ? ` • +91 ${currentUserPhone}` : ''}
              </Text>

              <Text style={styles.userMeta} numberOfLines={1}>
                {isMr ? 'Software Engineer • पुणे' : 'Software Engineer • Pune'}
              </Text>
            </View>
          </View>

          {/* Compact Profile Completion Strip */}
          <View style={styles.completionStrip}>
            <View style={styles.completionLabelRow}>
              <Text style={styles.completionLabel}>
                {isMr ? 'प्रोफाइल पूर्णता' : 'Profile Completion'}
              </Text>
              <Text style={[styles.completionPercent, { color: theme.colors.primary }]}>80%</Text>
            </View>
            <View style={[styles.progressTrack, { backgroundColor: theme.colors.surfaceVariant }]}>
              <View style={[styles.progressFill, { backgroundColor: theme.colors.primary }]} />
            </View>
          </View>

          {/* Stats Strip */}
          <View style={[styles.statsContainer, { borderTopColor: theme.colors.surfaceVariant }]}>
            {stats.map((stat, idx) => (
              <React.Fragment key={stat.label}>
                <View style={styles.statBox}>
                  <Text style={[styles.statNumber, { color: theme.colors.primary }]}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
                {idx < stats.length - 1 && (
                  <View style={[styles.statDivider, { backgroundColor: theme.colors.surfaceVariant }]} />
                )}
              </React.Fragment>
            ))}
          </View>
        </Surface>

        {/* Settings Sections */}
        <SettingsSectionCard
          title={isMr ? 'प्रोफाइल व पसंती' : 'Profile & Preferences'}
          items={profileSettings}
        />

        <SettingsSectionCard
          title={isMr ? 'ॲप आणि गोपनीयता सेटिंग्ज' : 'App & Privacy Settings'}
          items={appPrivacySettings}
        />

        <SettingsSectionCard
          title={isMr ? 'मदत व इतर' : 'Support & About'}
          items={supportSettings}
        />

        {/* Logout Card */}
        <TouchableOpacity
          style={[styles.logoutButton, { backgroundColor: theme.colors.surface }]}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="logout" size={20} color="#d32f2f" />
          <Text style={styles.logoutText}>{t('logout')}</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Language Picker Modal */}
      <Modal
        visible={languageModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLanguageModalVisible(false)}
      >
        <Pressable style={styles.langModalBackdrop} onPress={() => setLanguageModalVisible(false)}>
          <Pressable
            style={[styles.langModalCard, { backgroundColor: theme.colors.surface }]}
            onPress={() => undefined}
          >
            <Text style={[styles.langModalTitle, { color: theme.colors.onSurface }]}>
              {t('appBarLanguage')}
            </Text>

            {(['mr', 'en'] as const).map((code) => {
              const isSelected = language === code;
              const label = code === 'mr' ? 'मराठी' : 'English';
              return (
                <TouchableOpacity
                  key={code}
                  activeOpacity={0.8}
                  style={[
                    styles.langOptionRow,
                    {
                      borderColor: isSelected ? theme.colors.primary : theme.colors.outlineVariant,
                      backgroundColor: isSelected ? theme.colors.primaryContainer : theme.colors.surface,
                    },
                  ]}
                  onPress={() => {
                    setLanguage(code);
                    setLanguageModalVisible(false);
                  }}
                >
                  <Text
                    style={[
                      styles.langOptionText,
                      { color: isSelected ? theme.colors.primary : theme.colors.onSurface },
                    ]}
                  >
                    {label}
                  </Text>
                  <MaterialCommunityIcons
                    name={isSelected ? 'check-circle' : 'radiobox-blank'}
                    size={22}
                    color={isSelected ? theme.colors.primary : '#b0b0b8'}
                  />
                </TouchableOpacity>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appbar: {
    elevation: 0,
  },
  appbarTitle: {
    fontSize: 21,
    fontWeight: '600',
  },
  scrollContent: {
    padding: 14,
    gap: 12,
  },

  // Top Identity & Summary Card
  identityCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 1 },
  },
  identityTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#e9e9ee',
  },
  identityInfo: {
    flex: 1,
    minWidth: 0,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    flexShrink: 1,
  },
  userSub: {
    fontSize: 13.5,
    color: '#888890',
    marginTop: 2,
  },
  userMeta: {
    fontSize: 14,
    color: '#55555e',
    marginTop: 3,
  },
  completionStrip: {
    marginTop: 14,
  },
  completionLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  completionLabel: {
    fontSize: 13.5,
    color: '#666670',
  },
  completionPercent: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    width: '80%',
    height: '100%',
    borderRadius: 3,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 19,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12.5,
    color: '#888890',
    marginTop: 2,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 26,
  },

  // Settings Cards
  sectionCard: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 1 },
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.15,
    marginBottom: 6,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rowIconBox: {
    width: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rowTextCol: {
    flex: 1,
    paddingRight: 8,
  },
  rowLabel: {
    fontSize: 16.5,
    fontWeight: '400',
    color: '#1f1f24',
  },
  rowSub: {
    fontSize: 13.5,
    color: '#888890',
    marginTop: 2,
  },
  valuePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  valuePillText: {
    fontSize: 13,
    fontWeight: '600',
  },
  rowDivider: {
    marginLeft: 48,
    height: 0.8,
  },

  // Logout Button
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#f1c6cb',
    gap: 8,
  },
  logoutText: {
    color: '#d32f2f',
    fontSize: 16,
    fontWeight: '600',
  },

  // Language Picker Modal
  langModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  langModalCard: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 16,
    padding: 18,
    gap: 10,
    elevation: 6,
  },
  langModalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  langOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  langOptionText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ProfileScreen;
