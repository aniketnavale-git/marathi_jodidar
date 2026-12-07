import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Appbar, Button, Chip, Surface, Switch, Text, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { dummyProfiles } from '../data/dummyData';
import { useLanguage } from '../context/LanguageContext';
import {
  applyProfileFilters,
  countActiveFilters,
  defaultFilters,
  ProfileFilters,
  useFilters,
} from '../context/FilterContext';

interface FilterOption<T extends string> {
  value: T;
  label: string;
}

const FilterSectionCard = <T extends string>({
  title,
  options,
  selectedValue,
  onSelect,
}: {
  title: string;
  options: FilterOption<T>[];
  selectedValue: T;
  onSelect: (value: T) => void;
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
      <Text style={[styles.sectionTitle, { color: theme.colors.primary }]}>{title}</Text>
      <View style={styles.chipsWrap}>
        {options.map((opt) => {
          const isSelected = selectedValue === opt.value;
          return (
            <Chip
              key={opt.value}
              selected={isSelected}
              showSelectedCheck={false}
              mode={isSelected ? 'flat' : 'outlined'}
              style={[
                styles.chip,
                {
                  backgroundColor: isSelected ? theme.colors.primary : theme.colors.surface,
                  borderColor: isSelected ? theme.colors.primary : theme.colors.outlineVariant,
                },
              ]}
              textStyle={{
                color: isSelected ? theme.colors.onPrimary : theme.colors.onSurfaceVariant,
                fontWeight: isSelected ? '600' : '400',
                fontSize: 14,
              }}
              onPress={() => onSelect(opt.value)}
            >
              {opt.label}
            </Chip>
          );
        })}
      </View>
    </Surface>
  );
};

export const FilterScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { language } = useLanguage();
  const isMr = language === 'mr';
  const { filters, setFilters } = useFilters();
  const [draft, setDraft] = useState<ProfileFilters>(filters);

  const matchingCount = useMemo(
    () => applyProfileFilters(dummyProfiles, draft).length,
    [draft]
  );
  const draftActiveCount = countActiveFilters(draft);

  const updateDraft = <K extends keyof ProfileFilters>(key: K, value: ProfileFilters[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setDraft(defaultFilters);
  };

  const handleApply = () => {
    setFilters(draft);
    navigation.goBack();
  };

  const ageOptions: FilterOption<ProfileFilters['ageGroup']>[] = [
    { value: 'all', label: isMr ? 'कोणतेही' : 'Any' },
    { value: '21-24', label: isMr ? '२१ - २४ वर्षे' : '21 - 24 yrs' },
    { value: '25-27', label: isMr ? '२५ - २७ वर्षे' : '25 - 27 yrs' },
    { value: '28-30', label: isMr ? '२८ - ३० वर्षे' : '28 - 30 yrs' },
    { value: '30+', label: isMr ? '३०+ वर्षे' : '30+ yrs' },
  ];

  const heightOptions: FilterOption<ProfileFilters['heightGroup']>[] = [
    { value: 'all', label: isMr ? 'कोणतीही' : 'Any' },
    { value: 'upto-5-3', label: isMr ? '५\'३" पर्यंत' : 'Up to 5\'3"' },
    { value: '5-4-to-5-7', label: '5\'4" - 5\'7"' },
    { value: '5-8-plus', label: '5\'8"+' },
  ];

  const maritalOptions: FilterOption<ProfileFilters['maritalStatus']>[] = [
    { value: 'all', label: isMr ? 'सर्व' : 'All' },
    { value: 'unmarried', label: isMr ? 'अविवाहित' : 'Never Married' },
    { value: 'divorced', label: isMr ? 'घटस्फोटित' : 'Divorced' },
    { value: 'widowed', label: isMr ? 'विधवा / विधुर' : 'Widowed' },
  ];

  const casteOptions: FilterOption<ProfileFilters['caste']>[] = [
    { value: 'all', label: isMr ? 'सर्व जाती' : 'All Castes' },
    { value: 'maratha', label: isMr ? 'मराठा' : 'Maratha' },
    { value: 'brahmin', label: isMr ? 'ब्राह्मण' : 'Brahmin' },
    { value: 'kunbi', label: isMr ? 'कुणबी' : 'Kunbi' },
  ];

  const cityOptions: FilterOption<ProfileFilters['city']>[] = [
    { value: 'all', label: isMr ? 'सर्व शहरे' : 'All Cities' },
    { value: 'pune', label: isMr ? 'पुणे' : 'Pune' },
    { value: 'mumbai', label: isMr ? 'मुंबई' : 'Mumbai' },
    { value: 'nashik', label: isMr ? 'नाशिक' : 'Nashik' },
    { value: 'nagpur', label: isMr ? 'नागपूर' : 'Nagpur' },
  ];

  const educationOptions: FilterOption<ProfileFilters['education']>[] = [
    { value: 'all', label: isMr ? 'कोणतेही' : 'Any' },
    { value: 'engineering', label: isMr ? 'इंजिनिअरिंग / IT' : 'Engineering / IT' },
    { value: 'medical', label: isMr ? 'वैद्यकीय (Medical)' : 'Medical' },
    { value: 'finance', label: isMr ? 'वित्त / वाणिज्य' : 'Finance / Commerce' },
    { value: 'postgrad', label: isMr ? 'पदव्युत्तर (PG)' : 'Post Graduate' },
  ];

  const manglikOptions: FilterOption<ProfileFilters['manglik']>[] = [
    { value: 'all', label: isMr ? 'कोणतेही' : 'Any' },
    { value: 'non-manglik', label: isMr ? 'मंगळ नाही' : 'Non-Manglik' },
    { value: 'manglik', label: isMr ? 'मंगळ' : 'Manglik' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar style="light" />

      <Appbar.Header style={[styles.appbar, { backgroundColor: theme.colors.primary }]}>
        <Appbar.BackAction color={theme.colors.onPrimary} onPress={() => navigation.goBack()} />
        <Appbar.Content
          title={isMr ? 'फिल्टर' : 'Filter Matches'}
          titleStyle={[styles.appbarTitle, { color: theme.colors.onPrimary }]}
        />
        {draftActiveCount > 0 && (
          <TouchableOpacity onPress={handleReset} activeOpacity={0.75} style={styles.headerResetBtn}>
            <Text style={styles.headerResetText}>{isMr ? 'रीसेट' : 'Reset'}</Text>
          </TouchableOpacity>
        )}
      </Appbar.Header>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 100 + insets.bottom }]}
      >
        <FilterSectionCard
          title={isMr ? 'वय मर्यादा' : 'Age Range'}
          options={ageOptions}
          selectedValue={draft.ageGroup}
          onSelect={(val) => updateDraft('ageGroup', val)}
        />

        <FilterSectionCard
          title={isMr ? 'उंची' : 'Height'}
          options={heightOptions}
          selectedValue={draft.heightGroup}
          onSelect={(val) => updateDraft('heightGroup', val)}
        />

        <FilterSectionCard
          title={isMr ? 'वैवाहिक स्थिती' : 'Marital Status'}
          options={maritalOptions}
          selectedValue={draft.maritalStatus}
          onSelect={(val) => updateDraft('maritalStatus', val)}
        />

        <FilterSectionCard
          title={isMr ? 'जात' : 'Caste'}
          options={casteOptions}
          selectedValue={draft.caste}
          onSelect={(val) => updateDraft('caste', val)}
        />

        <FilterSectionCard
          title={isMr ? 'शहर / जिल्हा' : 'City / Location'}
          options={cityOptions}
          selectedValue={draft.city}
          onSelect={(val) => updateDraft('city', val)}
        />

        <FilterSectionCard
          title={isMr ? 'शिक्षण व क्षेत्र' : 'Education & Field'}
          options={educationOptions}
          selectedValue={draft.education}
          onSelect={(val) => updateDraft('education', val)}
        />

        <FilterSectionCard
          title={isMr ? 'कुंडली / मंगळ' : 'Horoscope / Manglik'}
          options={manglikOptions}
          selectedValue={draft.manglik}
          onSelect={(val) => updateDraft('manglik', val)}
        />

        {/* Verified Profiles Toggle Card */}
        <Surface
          style={[
            styles.sectionCard,
            styles.switchCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.outlineVariant,
            },
          ]}
          elevation={1}
        >
          <View style={styles.switchTextCol}>
            <Text style={[styles.sectionTitle, { color: theme.colors.primary, marginBottom: 2 }]}>
              {isMr ? 'फक्त व्हेरिफाइड प्रोफाइल्स' : 'Verified Profiles Only'}
            </Text>
            <Text style={styles.switchSub}>
              {isMr ? 'फक्त ओळख पडताळणी पूर्ण झालेल्या प्रोफाइल्स दाखवा' : 'Show only ID-verified members'}
            </Text>
          </View>
          <Switch
            value={draft.verifiedOnly}
            onValueChange={(val) => updateDraft('verifiedOnly', val)}
            color={theme.colors.primary}
          />
        </Surface>
      </ScrollView>

      {/* Bottom Apply Bar */}
      <Surface
        elevation={4}
        style={[
          styles.bottomBar,
          {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.outlineVariant,
            paddingBottom: Math.max(insets.bottom, 12),
          },
        ]}
      >
        <Button
          mode="outlined"
          textColor={theme.colors.primary}
          style={[styles.resetFooterBtn, { borderColor: theme.colors.primary }]}
          contentStyle={styles.footerBtnContent}
          onPress={handleReset}
        >
          {isMr ? 'रीसेट करा' : 'Reset All'}
        </Button>
        <Button
          mode="contained"
          buttonColor={theme.colors.primary}
          textColor={theme.colors.onPrimary}
          style={styles.applyFooterBtn}
          contentStyle={styles.footerBtnContent}
          onPress={handleApply}
        >
          {isMr ? `${matchingCount} जुळण्या पहा` : `Show ${matchingCount} Matches`}
        </Button>
      </Surface>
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
  headerResetBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  headerResetText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  scrollContent: {
    padding: 14,
    gap: 12,
  },
  sectionCard: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 1 },
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 10,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderRadius: 20,
  },
  switchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchTextCol: {
    flex: 1,
    paddingRight: 12,
  },
  switchSub: {
    fontSize: 13.5,
    color: '#888890',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  resetFooterBtn: {
    flex: 0.9,
    borderRadius: 12,
  },
  applyFooterBtn: {
    flex: 1.4,
    borderRadius: 12,
  },
  footerBtnContent: {
    paddingVertical: 4,
  },
});

export default FilterScreen;
