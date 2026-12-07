import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Profile } from '../data/dummyData';

export interface ProfileFilters {
  ageGroup: 'all' | '21-24' | '25-27' | '28-30' | '30+';
  heightGroup: 'all' | 'upto-5-3' | '5-4-to-5-7' | '5-8-plus';
  maritalStatus: 'all' | 'unmarried' | 'divorced' | 'widowed';
  caste: 'all' | 'maratha' | 'brahmin' | 'kunbi';
  city: 'all' | 'pune' | 'mumbai' | 'nashik' | 'nagpur';
  education: 'all' | 'engineering' | 'medical' | 'finance' | 'postgrad';
  manglik: 'all' | 'non-manglik' | 'manglik';
  verifiedOnly: boolean;
}

export const defaultFilters: ProfileFilters = {
  ageGroup: 'all',
  heightGroup: 'all',
  maritalStatus: 'all',
  caste: 'all',
  city: 'all',
  education: 'all',
  manglik: 'all',
  verifiedOnly: false,
};

const parseHeightInches = (heightStr: string): number | null => {
  const match = heightStr.match(/(\d+)\s*'\s*(\d+)?/);
  if (!match) return null;
  const feet = parseInt(match[1], 10);
  const inches = match[2] ? parseInt(match[2], 10) : 0;
  return feet * 12 + inches;
};

export const applyProfileFilters = (profiles: Profile[], filters: ProfileFilters): Profile[] => {
  return profiles.filter((profile) => {
    if (filters.ageGroup === '21-24' && (profile.age < 21 || profile.age > 24)) return false;
    if (filters.ageGroup === '25-27' && (profile.age < 25 || profile.age > 27)) return false;
    if (filters.ageGroup === '28-30' && (profile.age < 28 || profile.age > 30)) return false;
    if (filters.ageGroup === '30+' && profile.age < 30) return false;

    if (filters.heightGroup !== 'all') {
      const inches = parseHeightInches(profile.height);
      if (inches !== null) {
        if (filters.heightGroup === 'upto-5-3' && inches > 63) return false;
        if (filters.heightGroup === '5-4-to-5-7' && (inches < 64 || inches > 67)) return false;
        if (filters.heightGroup === '5-8-plus' && inches < 68) return false;
      }
    }

    // Demo profiles are unmarried; selecting divorced/widowed filters them out accurately.
    if (filters.maritalStatus === 'divorced' || filters.maritalStatus === 'widowed') {
      return false;
    }

    if (filters.caste !== 'all') {
      const casteLower = profile.caste.toLowerCase();
      if (filters.caste === 'maratha' && !casteLower.includes('मराठा') && !casteLower.includes('maratha')) {
        return false;
      }
      if (filters.caste === 'brahmin' && !casteLower.includes('ब्राह्मण') && !casteLower.includes('brahmin')) {
        return false;
      }
      if (filters.caste === 'kunbi' && !casteLower.includes('कुणबी') && !casteLower.includes('kunbi')) {
        return false;
      }
    }

    if (filters.city !== 'all') {
      const cityMatch =
        profile.city?.toLowerCase() === filters.city ||
        profile.location.toLowerCase().includes(filters.city);
      if (!cityMatch) return false;
    }

    if (filters.education !== 'all') {
      const edu = `${profile.education} ${profile.profession}`.toLowerCase();
      if (filters.education === 'engineering' && !edu.includes('b.e') && !edu.includes('mca') && !edu.includes('tech') && !edu.includes('engineer')) {
        return false;
      }
      if (filters.education === 'medical' && !edu.includes('mbbs') && !edu.includes('doctor') && !edu.includes('medical')) {
        return false;
      }
      if (filters.education === 'finance' && !edu.includes('m.com') && !edu.includes('ca') && !edu.includes('finance')) {
        return false;
      }
      if (filters.education === 'postgrad' && !edu.includes('m.') && !edu.includes('mba') && !edu.includes('mca')) {
        return false;
      }
    }

    if (filters.manglik !== 'all') {
      const manglikText = (profile.manglik || '').toLowerCase();
      const isNonManglik = manglikText.includes('नाही') || manglikText.includes('non-manglik');
      if (filters.manglik === 'non-manglik' && !isNonManglik) return false;
      if (filters.manglik === 'manglik' && isNonManglik) return false;
    }

    if (filters.verifiedOnly && !profile.isVerified) return false;

    return true;
  });
};

export const countActiveFilters = (filters: ProfileFilters): number => {
  let count = 0;
  if (filters.ageGroup !== 'all') count++;
  if (filters.heightGroup !== 'all') count++;
  if (filters.maritalStatus !== 'all') count++;
  if (filters.caste !== 'all') count++;
  if (filters.city !== 'all') count++;
  if (filters.education !== 'all') count++;
  if (filters.manglik !== 'all') count++;
  if (filters.verifiedOnly) count++;
  return count;
};

interface FilterContextType {
  filters: ProfileFilters;
  setFilters: (next: ProfileFilters) => void;
  resetFilters: () => void;
  activeFilterCount: number;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider = ({ children }: { children: ReactNode }) => {
  const [filters, setFilters] = useState<ProfileFilters>(defaultFilters);
  const resetFilters = () => setFilters(defaultFilters);
  const activeFilterCount = countActiveFilters(filters);

  return (
    <FilterContext.Provider value={{ filters, setFilters, resetFilters, activeFilterCount }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
};
