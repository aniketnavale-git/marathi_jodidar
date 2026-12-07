import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  Modal,
  FlatList,
  Pressable,
  useWindowDimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { Text, Appbar, Surface, Divider, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Profile } from '../data/dummyData';
import { useInterests } from '../context/InterestsContext';
import { useLanguage } from '../context/LanguageContext';

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

interface InfoRowItem {
  icon: IconName;
  label: string;
  value?: string;
  highlight?: boolean;
  locked?: boolean;
}

const InfoSectionCard = ({
  title,
  rows,
}: {
  title: string;
  rows: InfoRowItem[];
}) => {
  const theme = useTheme();
  const visibleRows = rows.filter((row) => Boolean(row.value));

  if (visibleRows.length === 0) return null;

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
      <Text style={[styles.sectionHeaderText, { color: theme.colors.primary }]}>
        {title}
      </Text>

      {visibleRows.map((row, index) => (
        <React.Fragment key={row.label}>
          <View style={styles.infoRow}>
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons name={row.icon} size={21} color={theme.colors.primary} />
            </View>
            <View style={styles.rowTextCol}>
              <Text style={styles.rowLabel}>{row.label}</Text>
              <Text
                style={[
                  styles.rowValue,
                  row.highlight && { color: theme.colors.primary, fontWeight: '500' },
                ]}
              >
                {row.value}
              </Text>
            </View>
            {row.locked && (
              <MaterialCommunityIcons
                name="lock-outline"
                size={16}
                color={theme.colors.outline}
                style={styles.lockIcon}
              />
            )}
          </View>
          {index < visibleRows.length - 1 && (
            <Divider style={[styles.rowDivider, { backgroundColor: theme.colors.surfaceVariant }]} />
          )}
        </React.Fragment>
      ))}
    </Surface>
  );
};

export const ProfileDetailsScreen = ({ route, navigation }: any) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const { t, language } = useLanguage();
  const isMr = language === 'mr';
  const profile = route?.params?.profile as Profile | undefined;
  const { isInterested, isFavorite, toggleInterest, toggleFavorite } = useInterests();

  const [menuVisible, setMenuVisible] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [activeViewerIndex, setActiveViewerIndex] = useState(0);
  const viewerListRef = useRef<FlatList<string>>(null);

  if (!profile) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.colors.background }]}>
        <Text variant="titleMedium">{t('noProfilesFound')}</Text>
      </View>
    );
  }

  const interestSent = isInterested(profile.id);
  const isShortlisted = isFavorite(profile.id);
  const displayName = isMr ? (profile.marathiName || profile.name) : profile.name;
  const firstName = displayName.split(' ')[0] || displayName;
  const profileCode = 341570 + (parseInt(profile.id, 10) || 1);

  const handleViewContact = () => {
    if (!contactVisible) {
      setContactVisible(true);
      if (!interestSent) {
        toggleInterest(profile.id);
      }
      Alert.alert(
        isMr ? 'संपर्क माहिती उपलब्ध' : 'Contact Unlocked',
        isMr
          ? `${displayName} यांची संपर्क माहिती आता खालील कार्डमध्ये दिसत आहे.`
          : `Contact details for ${profile.name} are now visible below.`
      );
      return;
    }

    Alert.alert(
      isMr ? 'संपर्क क्रमांक' : 'Contact Number',
      `+91 98234 56${profile.id.padStart(2, '0')}1`
    );
  };

  const phoneNumber = contactVisible
    ? `+91 98234 56${profile.id.padStart(2, '0')}1`
    : '982****796';

  const contactRows: InfoRowItem[] = [
    {
      icon: 'account-circle',
      label: isMr ? 'पूर्ण नाव' : 'Full Name',
      value: contactVisible ? displayName : `${firstName} **** ****`,
    },
    {
      icon: 'cellphone',
      label: isMr ? 'मोबाईल नंबर' : 'Phone',
      value: phoneNumber,
      locked: !contactVisible,
    },
    {
      icon: 'whatsapp',
      label: isMr ? 'व्हॉट्सॲप' : 'WhatsApp',
      value: phoneNumber,
      locked: !contactVisible,
    },
  ];

  const basicRows: InfoRowItem[] = [
    {
      icon: 'account',
      label: isMr ? 'वय' : 'Age',
      value: `${profile.age} ${isMr ? 'वर्षे' : 'yrs'}`,
    },
    {
      icon: 'account-group',
      label: isMr ? 'वैवाहिक स्थिती' : 'Marital Status',
      value: isMr ? 'अविवाहित' : 'Unmarried',
      highlight: true,
    },
    {
      icon: 'earth',
      label: isMr ? 'धर्म' : 'Religion',
      value: isMr ? 'हिंदू' : 'Hindu',
    },
    {
      icon: 'flag',
      label: isMr ? 'जात' : 'Caste',
      value: profile.subcaste ? `${profile.caste} (${profile.subcaste})` : profile.caste,
    },
    {
      icon: 'map-marker',
      label: isMr ? 'शहर / ठिकाण' : 'City',
      value: profile.city || profile.district || profile.location,
    },
  ];

  const personalRows: InfoRowItem[] = [
    {
      icon: 'arrow-up-down',
      label: isMr ? 'उंची' : 'Height',
      value: profile.height,
    },
    {
      icon: 'map-marker',
      label: isMr ? 'जिल्हा' : 'District',
      value: profile.district || profile.location,
    },
    {
      icon: 'account-circle',
      label: isMr ? 'परिचय' : 'About',
      value: profile.bio,
    },
  ];

  const careerRows: InfoRowItem[] = [
    {
      icon: 'school',
      label: isMr ? 'शिक्षण' : 'Education',
      value: profile.education,
    },
    {
      icon: 'briefcase',
      label: isMr ? 'व्यवसाय / नोकरी' : 'Occupation',
      value: profile.profession,
    },
    {
      icon: 'office-building',
      label: isMr ? 'कंपनी / संस्था' : 'Company',
      value: profile.company,
    },
    {
      icon: 'currency-inr',
      label: isMr ? 'उत्पन्न' : 'Income',
      value: profile.income,
    },
  ];

  const horoscopeRows: InfoRowItem[] = [
    {
      icon: 'star-four-points',
      label: isMr ? 'रास' : 'Rashi',
      value: profile.rashi,
    },
    {
      icon: 'flag',
      label: isMr ? 'मंगळ' : 'Manglik',
      value: profile.manglik,
    },
  ];

  const defaultGallery = [
    profile.imageUrl,
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop&q=80',
  ];
  const galleryImages = profile.gallery?.length
    ? profile.gallery
    : Array.from(new Set(defaultGallery));

  const openPhotoViewer = (index: number) => {
    setActiveViewerIndex(index);
    setViewerIndex(index);
  };

  const handleViewerScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
    if (nextIndex >= 0 && nextIndex < galleryImages.length) {
      setActiveViewerIndex(nextIndex);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar style="light" />

      {/* Top Burgundy App Bar */}
      <Appbar.Header style={[styles.appbar, { backgroundColor: theme.colors.primary }]}>
        <Appbar.BackAction color={theme.colors.onPrimary} onPress={() => navigation.goBack()} />
        <Appbar.Content
          title={firstName}
          titleStyle={[styles.appbarTitle, { color: theme.colors.onPrimary }]}
        />
        <Appbar.Action
          icon={isShortlisted ? 'star' : 'star-outline'}
          color={isShortlisted ? '#ffd54f' : theme.colors.onPrimary}
          accessibilityLabel={isMr ? 'शॉर्टलिस्ट' : 'Shortlist'}
          onPress={() => toggleFavorite(profile.id)}
        />
        <Appbar.Action
          icon="dots-vertical"
          color={theme.colors.onPrimary}
          onPress={() => setMenuVisible(true)}
        />
      </Appbar.Header>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 20) + 12 },
        ]}
      >
        {/* Overlapping Circular Avatar Card */}
        <View style={styles.headerSection}>
          <View style={[styles.burgundyBackdrop, { backgroundColor: theme.colors.primary }]} />

          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.avatarWrapper}
            onPress={() => openPhotoViewer(0)}
          >
            <Image source={{ uri: profile.imageUrl }} style={styles.avatar} />
          </TouchableOpacity>

          <Surface
            style={[
              styles.profileHeaderCard,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.outlineVariant,
              },
            ]}
            elevation={2}
          >
            <View style={styles.nameRow}>
              <Text style={[styles.profileNameText, { color: theme.colors.primary }]}>
                {displayName}
              </Text>
              {profile.isVerified && (
                <MaterialCommunityIcons name="check-decagram" size={18} color={theme.colors.tertiary} />
              )}
            </View>

            <View style={styles.profileIdRow}>
              <MaterialCommunityIcons name="account" size={14} color={theme.colors.outline} />
              <Text style={[styles.profileIdText, { color: theme.colors.onSurfaceVariant }]}>
                {isMr ? `प्रोफाइल आयडी - ${profileCode}` : `Profile Id - ${profileCode}`}
              </Text>
            </View>

            <View style={styles.pillActionsRow}>
              <TouchableOpacity
                style={[styles.pillButton, { backgroundColor: theme.colors.primary }]}
                activeOpacity={0.85}
                onPress={handleViewContact}
              >
                <MaterialCommunityIcons name="phone" size={16} color={theme.colors.onPrimary} />
                <Text style={[styles.pillButtonText, { color: theme.colors.onPrimary }]}>
                  {isMr ? 'संपर्क पहा' : 'View Contact'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.pillButton, { backgroundColor: theme.colors.tertiary }]}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('Main', { screen: 'Chat' })}
              >
                <MaterialCommunityIcons name="message-text" size={16} color={theme.colors.onTertiary} />
                <Text style={[styles.pillButtonText, { color: theme.colors.onTertiary }]}>
                  {isMr ? 'चॅट' : 'Chat'}
                </Text>
              </TouchableOpacity>
            </View>
          </Surface>
        </View>

        {/* Section Cards */}
        <View style={styles.cardsColumn}>
          <InfoSectionCard
            title={isMr ? 'संपर्क माहिती' : 'Contact Information'}
            rows={contactRows}
          />
          <InfoSectionCard
            title={isMr ? 'मूलभूत माहिती' : 'Basic Information'}
            rows={basicRows}
          />
          <InfoSectionCard
            title={isMr ? 'वैयक्तिक माहिती' : 'Personal Details'}
            rows={personalRows}
          />
          <InfoSectionCard
            title={isMr ? 'शिक्षण व करिअर' : 'Education and Career'}
            rows={careerRows}
          />
          <InfoSectionCard
            title={isMr ? 'कुंडली माहिती' : 'Horoscope'}
            rows={horoscopeRows}
          />

          {/* Gallery Images Card */}
          <Surface
            style={[
              styles.sectionCard,
              styles.galleryCard,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.outlineVariant,
              },
            ]}
            elevation={1}
          >
            <Text style={[styles.sectionHeaderText, styles.galleryTitle, { color: theme.colors.primary }]}>
              {isMr ? 'फोटो गॅलरी' : 'Gallery'}
            </Text>

            <View style={styles.galleryGrid}>
              {galleryImages.map((uri, index) => (
                <TouchableOpacity
                  key={`${uri}-${index}`}
                  activeOpacity={0.85}
                  style={[styles.galleryThumbWrap, { borderColor: theme.colors.outlineVariant }]}
                  onPress={() => openPhotoViewer(index)}
                >
                  <Image source={{ uri }} style={styles.galleryThumb} resizeMode="cover" />
                </TouchableOpacity>
              ))}
            </View>
          </Surface>
        </View>
      </ScrollView>

      {/* Options Modal Menu */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable style={styles.optionsModalBackdrop} onPress={() => setMenuVisible(false)}>
          <Pressable
            style={[
              styles.optionsModalCard,
              {
                backgroundColor: theme.colors.surface,
                top: Math.max(insets.top, 16) + 48,
              },
            ]}
            onPress={() => undefined}
          >
            <TouchableOpacity
              style={styles.optionsItem}
              onPress={() => {
                setMenuVisible(false);
                toggleInterest(profile.id);
              }}
            >
              <MaterialCommunityIcons
                name={interestSent ? 'check-circle' : 'heart-outline'}
                size={20}
                color={theme.colors.primary}
              />
              <Text style={styles.optionsItemText}>
                {interestSent ? t('interestSent') : t('sendInterest')}
              </Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity
              style={styles.optionsItem}
              onPress={() => {
                setMenuVisible(false);
                toggleFavorite(profile.id);
              }}
            >
              <MaterialCommunityIcons
                name={isShortlisted ? 'star' : 'star-outline'}
                size={20}
                color={theme.colors.primary}
              />
              <Text style={styles.optionsItemText}>
                {isShortlisted
                  ? (isMr ? 'शॉर्टलिस्टमधून काढा' : 'Remove Shortlist')
                  : (isMr ? 'शॉर्टलिस्ट करा' : 'Shortlist Profile')}
              </Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity
              style={styles.optionsItem}
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate('Main', { screen: 'Plan' });
              }}
            >
              <MaterialCommunityIcons name="crown-outline" size={20} color={theme.colors.primary} />
              <Text style={styles.optionsItemText}>{t('tabPlan')}</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Swipeable Full-Screen Photo Gallery Modal */}
      <Modal
        visible={viewerIndex !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setViewerIndex(null)}
      >
        <View style={styles.photoModalOverlay}>
          <View style={[styles.photoModalTopBar, { top: Math.max(insets.top, 16) + 8 }]}>
            <View style={styles.photoCounterPill}>
              <Text style={styles.photoCounterText}>
                {activeViewerIndex + 1} / {galleryImages.length}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.photoModalClose}
              onPress={() => setViewerIndex(null)}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name="close" size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>

          {viewerIndex !== null && (
            <FlatList
              ref={viewerListRef}
              data={galleryImages}
              keyExtractor={(uri, index) => `viewer-${uri}-${index}`}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              initialScrollIndex={viewerIndex}
              getItemLayout={(_, index) => ({
                length: screenWidth,
                offset: screenWidth * index,
                index,
              })}
              onMomentumScrollEnd={handleViewerScrollEnd}
              renderItem={({ item }) => (
                <View style={[styles.photoSlide, { width: screenWidth, height: screenHeight }]}>
                  <Image
                    source={{ uri: item }}
                    style={styles.photoModalImage}
                    resizeMode="contain"
                  />
                </View>
              )}
            />
          )}
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  appbar: {
    elevation: 0,
  },
  appbarTitle: {
    fontSize: 21,
    fontWeight: '600',
  },
  scrollContent: {
    flexGrow: 1,
  },

  // Overlapping Circular Avatar Header Card
  headerSection: {
    position: 'relative',
    paddingHorizontal: 14,
    paddingTop: 8,
    marginBottom: 14,
  },
  burgundyBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 138,
  },
  profileHeaderCard: {
    borderRadius: 14,
    borderWidth: 1,
    paddingTop: 90,
    paddingHorizontal: 16,
    paddingBottom: 18,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  avatarWrapper: {
    alignSelf: 'center',
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: -80,
    zIndex: 10,
    borderWidth: 4,
    borderColor: '#ffffff',
    backgroundColor: '#e9e9ee',
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000000',
    shadowOpacity: 0.16,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  avatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  profileNameText: {
    fontSize: 21,
    fontWeight: '500',
  },
  profileIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 5,
  },
  profileIdText: {
    fontSize: 14,
    color: '#888890',
    fontWeight: '400',
  },
  pillActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 16,
  },
  pillButton: {
    minWidth: 138,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 18,
    borderRadius: 22,
  },
  pillButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },

  // Section Cards
  cardsColumn: {
    paddingHorizontal: 14,
    gap: 12,
  },
  sectionCard: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 8,
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 1 },
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.15,
    marginBottom: 8,
  },
  infoRow: {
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
  },
  rowLabel: {
    fontSize: 17,
    fontWeight: '400',
    color: '#1f1f24',
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '400',
    color: '#888890',
    marginTop: 3,
    lineHeight: 20,
  },
  lockIcon: {
    marginLeft: 8,
  },
  rowDivider: {
    marginLeft: 48,
    height: 0.8,
  },

  // Gallery Card
  galleryCard: {
    paddingBottom: 16,
  },
  galleryTitle: {
    marginBottom: 12,
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
  galleryThumbWrap: {
    width: '48.5%',
    aspectRatio: 3 / 4,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    backgroundColor: '#f0f0f4',
  },
  galleryThumb: {
    width: '100%',
    height: '100%',
  },

  photoModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.96)',
  },
  photoModalTopBar: {
    position: 'absolute',
    left: 18,
    right: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  photoCounterPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  photoCounterText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  photoModalClose: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoSlide: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  photoModalImage: {
    width: '100%',
    height: '76%',
  },
  optionsModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  optionsModalCard: {
    position: 'absolute',
    right: 14,
    minWidth: 210,
    borderRadius: 12,
    paddingVertical: 4,
    elevation: 6,
    shadowColor: '#000000',
    shadowOpacity: 0.16,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  optionsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  optionsItemText: {
    fontSize: 15,
    color: '#1f1f24',
    fontWeight: '500',
  },
});

export default ProfileDetailsScreen;
