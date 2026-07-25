export interface BrawlerTemplate {
  id: string;
  name: string;
  hp: number;
  damage: number;
  speed: number;
  attackRange: number;
  reloadTime: number;
  bulletSpeed: number;
  type: string;
  description: string;
  rarity: string;
}

export interface SkinInfo {
  name: string;
  color: string;
  skinColor: string;
  secondary: string;
  cost: number;
}

export type BrawlerSkins = Record<string, SkinInfo>;

export interface BuffyInfo {
  id: string;
  name: string;
  themeId: string;
  themeName: string;
  themeIcon: string;
  brawlerId: string;
  brawlerName: string;
  icon: string;
  rarity: 'Epic' | 'Mythic' | 'Legendary';
  type?: 'gadget' | 'star' | 'hyper';
  description: string;
  gadgetBuffText: string;
  starPowerBuffText: string;
  hyperchargeBuffText: string;
  hpBonusPercent: number;
  damageBonusPercent: number;
  speedBonusPercent: number;
}

export interface BuffyTheme {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  brawlers: { id: string; name: string }[];
  buffies: BuffyInfo[];
}

export interface UserProfile {
  username: string;
  isGuest?: boolean;
  coins: number;
  powerPoints: number;
  bling?: number;
  totalTrophies: number;
  prestigeLevel?: number;
  unlockedBuffies?: string[];
  equippedBuffy?: string;
  equippedGadgetBuffy?: string;
  equippedStarBuffy?: string;
  equippedHyperBuffy?: string;
  hasBlingBuffySkin?: boolean;
  role?: string;
  brawlerStates: Record<string, any>;
  unlockedSkins: string[];
  bio?: string;
  gender?: 'boy' | 'girl' | 'neutral';
  stats?: {
    matchesPlayed: number;
    matchesWon: number;
    totalKills: number;
    totalDamage: number;
    rank: string;
  };
}
