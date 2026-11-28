import { Injectable, signal, computed } from '@angular/core';

export interface TribeMetadata {
  id: string;
  name: string;
  initial: string;
  badgeBg: string;
  badgeTextColor: string;
  region: string;
  country: string;
  image: string;
  storyCount: number;
}

export const KNOWN_TRIBES: Record<string, TribeMetadata> = {
  'yoruba': {
    id: 'yoruba',
    name: 'Yoruba',
    initial: 'Y',
    badgeBg: '#1B9CE5', // Vivid sky/cerulean blue matching user reference image
    badgeTextColor: '#FFFFFF',
    region: 'West Africa',
    country: 'Nigeria',
    image: 'assets/images/mask_yoruba.jpg',
    storyCount: 24
  },
  'zulu': {
    id: 'zulu',
    name: 'Zulu',
    initial: 'Z',
    badgeBg: '#C0392B', // Terracotta crimson
    badgeTextColor: '#FFFFFF',
    region: 'Southern Africa',
    country: 'South Africa',
    image: 'assets/images/mask_zulu.jpg',
    storyCount: 18
  },
  'ashanti': {
    id: 'ashanti',
    name: 'Ashanti',
    initial: 'A',
    badgeBg: '#E67E22', // Golden ochre amber
    badgeTextColor: '#FFFFFF',
    region: 'West Africa',
    country: 'Ghana',
    image: 'assets/images/mask_ashanti.jpg',
    storyCount: 20
  },
  'maasai': {
    id: 'maasai',
    name: 'Maasai',
    initial: 'M',
    badgeBg: '#E74C3C', // Ochre red
    badgeTextColor: '#FFFFFF',
    region: 'East Africa',
    country: 'Kenya & Tanzania',
    image: 'assets/images/tribe_portrait_1.jpg',
    storyCount: 0 // Explicitly low/empty stories to demonstrate empty state per user request
  },
  'san': {
    id: 'san',
    name: 'San / Khoikhoi',
    initial: 'S',
    badgeBg: '#F39C12', // Kalahari sun amber
    badgeTextColor: '#FFFFFF',
    region: 'Southern Africa',
    country: 'Botswana & Namibia',
    image: 'assets/images/mask_san.jpg',
    storyCount: 16
  },
  'kuba': {
    id: 'kuba',
    name: 'Kuba',
    initial: 'K',
    badgeBg: '#8E44AD', // Royal Congo purple
    badgeTextColor: '#FFFFFF',
    region: 'Central Africa',
    country: 'DR Congo',
    image: 'assets/images/mask_kuba.jpg',
    storyCount: 14
  },
  'tonga': {
    id: 'tonga',
    name: 'Tonga',
    initial: 'T',
    badgeBg: '#27AE60', // Zambezi river emerald
    badgeTextColor: '#FFFFFF',
    region: 'Southern Africa',
    country: 'Zambia & Zimbabwe',
    image: 'assets/images/mask_tonga.jpg',
    storyCount: 12
  },
  'dogon': {
    id: 'dogon',
    name: 'Dogon',
    initial: 'D',
    badgeBg: '#2980B9', // Celestial Nommo indigo
    badgeTextColor: '#FFFFFF',
    region: 'West Africa',
    country: 'Mali',
    image: 'assets/images/mask_dogon.jpg',
    storyCount: 15
  },
  'shona': {
    id: 'shona',
    name: 'Shona',
    initial: 'S',
    badgeBg: '#D35400', // Earth clay
    badgeTextColor: '#FFFFFF',
    region: 'Southern Africa',
    country: 'Zimbabwe',
    image: 'assets/images/baobab_hero.jpg',
    storyCount: 10
  },
  'igbo': {
    id: 'igbo',
    name: 'Igbo',
    initial: 'I',
    badgeBg: '#16A085', // Rainforest teal
    badgeTextColor: '#FFFFFF',
    region: 'West Africa',
    country: 'Nigeria',
    image: 'assets/images/baobab_hero.jpg',
    storyCount: 8
  },
  'mandinka': {
    id: 'mandinka',
    name: 'Mandinka',
    initial: 'M',
    badgeBg: '#795548', // Ancient Mali bronze
    badgeTextColor: '#FFFFFF',
    region: 'West Africa',
    country: 'Mali & Senegal',
    image: 'assets/images/onboarding_warrior.jpg',
    storyCount: 7
  },
  'swahili': {
    id: 'swahili',
    name: 'Swahili',
    initial: 'S',
    badgeBg: '#0097A7', // Indian ocean cyan
    badgeTextColor: '#FFFFFF',
    region: 'East Africa',
    country: 'Kenya & Tanzania',
    image: 'assets/images/lion_cave.jpg',
    storyCount: 9
  }
};

@Injectable({
  providedIn: 'root'
})
export class TribeService {
  private readonly TRIBE_STORAGE_KEY = 'ubuntu_tales_active_tribe_v1';

  // Active Tribe ID (e.g. 'yoruba', 'zulu', or null for General Content)
  activeTribeId = signal<string | null>(null);

  // Active Tribe display name (e.g. 'Yoruba', 'Zulu', or null)
  activeTribe = computed<string | null>(() => {
    const id = this.activeTribeId();
    if (!id) return null;
    const known = KNOWN_TRIBES[id.toLowerCase()];
    if (known) return known.name;
    // Fallback: capitalize
    return id.charAt(0).toUpperCase() + id.slice(1);
  });

  // Active Tribe Metadata for Badge, Initial, Color, Image
  activeTribeInfo = computed<TribeMetadata | null>(() => {
    const id = this.activeTribeId();
    if (!id) return null;
    const cleanId = id.toLowerCase();
    if (KNOWN_TRIBES[cleanId]) {
      return KNOWN_TRIBES[cleanId];
    }
    // Dynamic fallback for any custom tribe
    const name = this.activeTribe() || 'Tribe';
    return {
      id: cleanId,
      name,
      initial: name.charAt(0).toUpperCase(),
      badgeBg: '#1B9CE5',
      badgeTextColor: '#FFFFFF',
      region: 'Pan-African',
      country: 'Africa',
      image: 'assets/images/mask_ashanti.jpg',
      storyCount: 0
    };
  });

  constructor() {
    this.initTribe();
  }

  private initTribe() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      try {
        const stored = localStorage.getItem(this.TRIBE_STORAGE_KEY);
        if (stored && stored !== 'null' && stored !== 'undefined') {
          this.activeTribeId.set(stored.toLowerCase());
        }
      } catch (e) {
        console.warn('Unable to read active tribe from storage', e);
      }
    }
  }

  /**
   * Set the active tribe by ID or Name.
   * If null, empty string, or 'all', clears tribe filter to general contents.
   */
  setTribe(tribeNameOrId: string | null | undefined) {
    if (!tribeNameOrId || tribeNameOrId.trim() === '' || tribeNameOrId.toLowerCase() === 'all' || tribeNameOrId.toLowerCase() === 'general' || tribeNameOrId.toLowerCase() === 'none') {
      this.clearTribe();
      return;
    }

    const clean = tribeNameOrId.trim().toLowerCase();
    // Resolve matching known key
    let resolvedKey = clean;
    for (const key of Object.keys(KNOWN_TRIBES)) {
      if (clean === key || clean.includes(key) || KNOWN_TRIBES[key].name.toLowerCase() === clean) {
        resolvedKey = key;
        break;
      }
    }

    this.activeTribeId.set(resolvedKey);

    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(this.TRIBE_STORAGE_KEY, resolvedKey);
      } catch (e) {
        console.warn('Unable to persist active tribe', e);
      }
    }
  }

  /**
   * Clear active tribe - switches all screens back to general contents
   */
  clearTribe() {
    this.activeTribeId.set(null);
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      try {
        localStorage.removeItem(this.TRIBE_STORAGE_KEY);
      } catch (e) {
        console.warn('Unable to clear active tribe from storage', e);
      }
    }
  }

  /**
   * Check whether a story's tribe matches the currently active tribe.
   * If no tribe is active, returns true (all stories match).
   */
  matchesActiveTribe(storyTribe: string | undefined): boolean {
    const active = this.activeTribe();
    if (!active) return true; // General mode
    if (!storyTribe) return false;

    const sLower = storyTribe.toLowerCase();
    const aLower = active.toLowerCase();

    // Check direct equality or substring inclusion
    if (sLower.includes(aLower) || aLower.includes(sLower)) return true;

    // Handle compound names like 'San / Khoikhoi' or 'Shona / Zulu'
    if (aLower.includes('san') && (sLower.includes('san') || sLower.includes('khoikhoi'))) return true;
    if (aLower.includes('zulu') && sLower.includes('zulu')) return true;
    if (aLower.includes('shona') && sLower.includes('shona')) return true;
    if (aLower.includes('yoruba') && sLower.includes('yoruba')) return true;
    if (aLower.includes('ashanti') && sLower.includes('ashanti')) return true;
    if (aLower.includes('tonga') && sLower.includes('tonga')) return true;
    if (aLower.includes('kuba') && sLower.includes('kuba')) return true;
    if (aLower.includes('dogon') && sLower.includes('dogon')) return true;
    if (aLower.includes('maasai') && sLower.includes('maasai')) return true;

    return false;
  }
}
