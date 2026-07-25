import { BrawlerTemplate, BrawlerSkins } from './types';

export const BRAWLER_TEMPLATES: Record<string, BrawlerTemplate> = {
  shelly: { id: 'shelly', name: 'Shelly', hp: 5000, damage: 450, speed: 3.6, attackRange: 170, reloadTime: 800, bulletSpeed: 12, type: 'shotgun', description: 'Fires a wide spread of shells. Super blows away cover!', rarity: 'Common' },
  colt: { id: 'colt', name: 'Colt', hp: 4200, damage: 320, speed: 4.0, attackRange: 240, reloadTime: 700, bulletSpeed: 15, type: 'burst', description: 'Fires long-range bursts of bullets. Super shreds obstacles!', rarity: 'Common' },
  el_primo: { id: 'el_primo', name: 'El Primo', hp: 6000, damage: 650, speed: 4.1, attackRange: 120, reloadTime: 600, bulletSpeed: 18, type: 'punch', description: 'Unleashes a flurry of fiery punches. Super leaps onto enemies!', rarity: 'Rare' },
  spike: { id: 'spike', name: 'Spike', hp: 3800, damage: 520, speed: 3.5, attackRange: 210, reloadTime: 900, bulletSpeed: 10, type: 'spike', description: 'Throws needle-bursting cactus bombs. Super slows and heals!', rarity: 'Legendary' },
  kenji: { id: 'kenji', name: 'Kenji', hp: 4800, damage: 580, speed: 4.2, attackRange: 160, reloadTime: 700, bulletSpeed: 14, type: 'dash', description: 'Slashes and dashes through targets. Attacks grant a shield!', rarity: 'Mythic' },
  edgar: { id: 'edgar', name: 'Edgar', hp: 4200, damage: 540, speed: 4.3, attackRange: 105, reloadTime: 500, bulletSpeed: 16, type: 'scarf', description: 'Heals upon hitting enemies. Super charges automatically over time!', rarity: 'Epic' },
  bibi: { id: 'bibi', name: 'Bibi', hp: 4600, damage: 800, speed: 4.4, attackRange: 140, reloadTime: 800, bulletSpeed: 18, type: 'swing', description: 'Hits enemies with a wide bat swing. Full ammo charges a knockback!', rarity: 'Epic' },
  leon: { id: 'leon', name: 'Leon', hp: 3200, damage: 480, speed: 4.5, attackRange: 210, reloadTime: 750, bulletSpeed: 16, type: 'stealth', description: 'Fires spinning blades. Super grants invisibility and speed!', rarity: 'Legendary' },
  crow: { id: 'crow', name: 'Crow', hp: 3800, damage: 320, speed: 4.4, attackRange: 240, reloadTime: 700, bulletSpeed: 14, type: 'poison', description: 'Fires poisoned daggers that block healing. Super leaps high, throwing daggers on jump and landing!', rarity: 'Legendary' },
  surge: { id: 'surge', name: 'Surge', hp: 4300, damage: 1180, speed: 3.2, attackRange: 160, reloadTime: 700, bulletSpeed: 14, type: 'upgrade', description: 'Juice shots split on impact! Super upgrades stats!', rarity: 'Legendary' },
  fang: { id: 'fang', name: 'Fang', hp: 5800, damage: 1400, speed: 4.2, attackRange: 70, reloadTime: 650, bulletSpeed: 18, type: 'shoe', description: 'Melee kicks that fly off if they miss! Super chains to enemies!', rarity: 'Epic' },
  kit: { id: 'kit', name: 'Kit', hp: 3000, damage: 800, speed: 4.4, attackRange: 80, reloadTime: 600, bulletSpeed: 12, type: 'attach', description: 'Claws up close! Super attaches to brawlers!', rarity: 'Legendary' },
  
  // NEW BRAWLERS!
  gale: { id: 'gale', name: 'Gale', hp: 4800, damage: 360, speed: 3.8, attackRange: 220, reloadTime: 750, bulletSpeed: 13, type: 'wind', description: 'Fires a wide line of cold wind. Super blows back and slows down enemies with a giant blizzard!', rarity: 'Epic' },
  mico: { id: 'mico', name: 'Mico', hp: 4000, damage: 1100, speed: 4.1, attackRange: 100, reloadTime: 950, bulletSpeed: 14, type: 'hopper', description: 'Every attack causes Mico to hop forward, avoiding all damage mid-air! Super launches him high into the sky to drop down with a stun!', rarity: 'Mythic' },
  charlie: { id: 'charlie', name: 'Charlie', hp: 4400, damage: 760, speed: 3.9, attackRange: 190, reloadTime: 600, bulletSpeed: 16, type: 'cocoon', description: 'Fires a hair yo-yo that returns to her. Super traps enemies in a cocoon web, silencing and freezing them completely!', rarity: 'Epic' },
  
  mortis: { id: 'mortis', name: 'Mortis', hp: 5400, damage: 940, speed: 4.4, attackRange: 120, reloadTime: 950, bulletSpeed: 18, type: 'dash', description: 'Dashes forward with a swing of his shovel. Super summons a swarm of life-stealing bats!', rarity: 'Mythic' },
  piper: { id: 'piper', name: 'Piper', hp: 3400, damage: 1520, speed: 3.8, attackRange: 260, reloadTime: 1100, bulletSpeed: 20, type: 'sniper', description: 'Sniper bullet deals massive damage the further it travels! Super jumps and drops 4 sweet grenades!', rarity: 'Epic' },
  dynamike: { id: 'dynamike', name: 'Dynamike', hp: 3800, damage: 1200, speed: 3.6, attackRange: 200, reloadTime: 850, bulletSpeed: 11, type: 'lobber', description: 'Lobs dual sticks of dynamite that bypass walls! Super throws a massive, explosive Big Barrel o\' Bomb!', rarity: 'Common' },
  frank: { id: 'frank', name: 'Frank', hp: 7000, damage: 1600, speed: 3.2, attackRange: 130, reloadTime: 800, bulletSpeed: 16, type: 'hammer', description: 'Swings a giant hammer that shakes the ground! Super stuns all enemies hit completely!', rarity: 'Epic' },
  poco: { id: 'poco', name: 'Poco', hp: 4000, damage: 800, speed: 3.8, attackRange: 190, reloadTime: 700, bulletSpeed: 13, type: 'music', description: 'Fires a wide wave of musical notes that pierces enemies. Super instantly heals himself and nearby allies!', rarity: 'Rare' },
  tara: { id: 'tara', name: 'Tara', hp: 4400, damage: 480, speed: 3.8, attackRange: 200, reloadTime: 900, bulletSpeed: 15, type: 'tarot', description: 'Throws three piercing tarot cards in a spread. Super spawns a gravity well that pulls enemies in!', rarity: 'Mythic' },
  tick: { id: 'tick', name: 'Tick', hp: 3000, damage: 640, speed: 3.5, attackRange: 220, reloadTime: 1000, bulletSpeed: 11, type: 'mine', description: 'Lobs a cluster of three proximity mines that explode on contact. Super launches his tracking head!', rarity: 'Super Rare' },
  amber: { id: 'amber', name: 'Amber', hp: 4200, damage: 240, speed: 4.0, attackRange: 180, reloadTime: 150, bulletSpeed: 15, type: 'fire', description: 'Unleashes a continuous stream of fire at enemies. Super lobs a bottle of oil that ignites and burns!', rarity: 'Legendary' },
  bull: { id: 'bull', name: 'Bull', hp: 6200, damage: 480, speed: 4.1, attackRange: 130, reloadTime: 800, bulletSpeed: 14, type: 'shotgun', description: 'Heavy shotgun damage up close. Super charges forward!', rarity: 'Common' },
  brock: { id: 'brock', name: 'Brock', hp: 3600, damage: 1100, speed: 3.7, attackRange: 250, reloadTime: 1000, bulletSpeed: 16, type: 'rocket', description: 'Fires long-range explosive rockets. Super rains rockets in an area!', rarity: 'Rare' },
  barley: { id: 'barley', name: 'Barley', hp: 3400, damage: 680, speed: 3.6, attackRange: 210, reloadTime: 900, bulletSpeed: 12, type: 'bottle', description: 'Lobs bottles of toxic brew that leave a burning pool. Super throws a massive array of burning bottles!', rarity: 'Rare' },
  nita: { id: 'nita', name: 'Nita', hp: 5200, damage: 880, speed: 3.8, attackRange: 160, reloadTime: 750, bulletSpeed: 15, type: 'shaman', description: 'Fires shockwaves that pierce enemies. Super summons her loyal bear Bruce!', rarity: 'Common' },
  bo: { id: 'bo', name: 'Bo', hp: 4800, damage: 620, speed: 3.8, attackRange: 210, reloadTime: 850, bulletSpeed: 14, type: 'bow', description: 'Fires three explosive arrows. Super places hidden proximity mines!', rarity: 'Epic' },
  jessie: { id: 'jessie', name: 'Jessie', hp: 4400, damage: 820, speed: 3.8, attackRange: 200, reloadTime: 800, bulletSpeed: 14, type: 'spark', description: 'Fires bouncing energy orbs. Super deploys her loyal gun turret Scrappy!', rarity: 'Common' },
  emz: { id: 'emz', name: 'Emz', hp: 4400, damage: 520, speed: 3.8, attackRange: 190, reloadTime: 900, bulletSpeed: 13, type: 'spray', description: 'Sprays a toxic cloud that damages over time. Super slows and damages in a massive circle!', rarity: 'Epic' },
  rico: { id: 'rico', name: 'Rico', hp: 3600, damage: 320, speed: 4.0, attackRange: 240, reloadTime: 700, bulletSpeed: 16, type: 'bouncy', description: 'Main attack bounces off walls and gains range. Super fires a long piercing stream of bouncy balls!', rarity: 'Super Rare' },
  darryl: { id: 'darryl', name: 'Darryl', hp: 6000, damage: 360, speed: 4.2, attackRange: 140, reloadTime: 700, bulletSpeed: 15, type: 'dual_shotgun', description: 'Fires two shotgun bursts. Super rolls him forward, bouncing off walls and charging automatically!', rarity: 'Super Rare' },
  gene: { id: 'gene', name: 'Gene', hp: 4600, damage: 960, speed: 3.8, attackRange: 220, reloadTime: 900, bulletSpeed: 13, type: 'magic', description: 'Fires a smoke ball that splits into small pellets. Super pulls enemies directly to him!', rarity: 'Mythic' },

  // MORE ICONIC BRAWLERS!
  stu: { id: 'stu', name: 'Stu', hp: 4000, damage: 810, speed: 4.2, attackRange: 210, reloadTime: 650, bulletSpeed: 17, type: 'fireworks', description: 'Fires pyrotechnic fireworks! Landing a single hit fully charges his Nitro Dash Super!', rarity: 'Super Rare' },
  colette: { id: 'colette', name: 'Colette', hp: 4400, damage: 1000, speed: 3.9, attackRange: 230, reloadTime: 850, bulletSpeed: 16, type: 'tax', description: 'Shoots tax invoices dealing percentage damage! Super dashes forward and back, hitting targets twice!', rarity: 'Epic' },
  buzz: { id: 'buzz', name: 'Buzz', hp: 5800, damage: 420, speed: 4.2, attackRange: 120, reloadTime: 650, bulletSpeed: 15, type: 'whistle', description: 'Unleashes short whistle wave bursts! Super hooks his torpedo buoy to latch onto enemies and stun them!', rarity: 'Mythic' },
  chester: { id: 'chester', name: 'Chester', hp: 4800, damage: 640, speed: 4.0, attackRange: 200, reloadTime: 750, bulletSpeed: 15, type: 'jester', description: 'Fires 1, 2, 3, or 4 bells in sequence! Super grants 1 of 5 random jester surprise abilities!', rarity: 'Legendary' },
  cordelius: { id: 'cordelius', name: 'Cordelius', hp: 4400, damage: 730, speed: 4.3, attackRange: 150, reloadTime: 500, bulletSpeed: 16, type: 'mushroom', description: 'Fires fast mushroom spores! Super shadow-teleports target brawler into the isolated Shadow Realm!', rarity: 'Legendary' },
  mandy: { id: 'mandy', name: 'Mandy', hp: 3800, damage: 1200, speed: 3.7, attackRange: 260, reloadTime: 900, bulletSpeed: 18, type: 'candy', description: 'Standing still increases her attack range! Super fires a map-wide Sugar Ray laser ray!', rarity: 'Epic' },
  draco: { id: 'draco', name: 'Draco', hp: 6200, damage: 950, speed: 4.0, attackRange: 150, reloadTime: 800, bulletSpeed: 16, type: 'guitar', description: 'Heavy metal guitar strikes pierce enemies! Super mounts his fire-breathing inflatable Dragon!', rarity: 'Legendary' },
  pearl: { id: 'pearl', name: 'Pearl', hp: 5000, damage: 420, speed: 3.7, attackRange: 190, reloadTime: 800, bulletSpeed: 15, type: 'cookie', description: 'Fires batches of piping hot cookies! Heat builds over time, boosting her damage and explosion Super!', rarity: 'Epic' },
  clancy: { id: 'clancy', name: 'Clancy', hp: 4600, damage: 600, speed: 4.0, attackRange: 200, reloadTime: 700, bulletSpeed: 16, type: 'paintball', description: 'Fires paintballs! Landing hits collects upgrade tokens to evolve into Stage 2 and Stage 3!', rarity: 'Mythic' },
  berry: { id: 'berry', name: 'Berry', hp: 4000, damage: 660, speed: 3.8, attackRange: 190, reloadTime: 850, bulletSpeed: 13, type: 'icecream', description: 'Throws ice cream scoops that coat the ground in healing/damaging ice cream! Super spins forward!', rarity: 'Epic' },
  melodie: { id: 'melodie', name: 'Melodie', hp: 4100, damage: 920, speed: 4.2, attackRange: 220, reloadTime: 700, bulletSpeed: 16, type: 'singer', description: 'Fires musical notes that spawn orbiting notes around her! Super grants 3 consecutive dashes!', rarity: 'Mythic' },
  moe: { id: 'moe', name: 'Moe', hp: 4200, damage: 500, speed: 4.1, attackRange: 190, reloadTime: 650, bulletSpeed: 14, type: 'mole', description: 'Throws gravel stones that split into shards! Super pilot-mounts his heavy drilling vehicle!', rarity: 'Mythic' },
  willow: { id: 'willow', name: 'Willow', hp: 3800, damage: 700, speed: 3.8, attackRange: 210, reloadTime: 900, bulletSpeed: 12, type: 'witch', description: 'Lobs lantern puddles that deal damage over time! Super mind-controls an enemy brawler!', rarity: 'Mythic' },
  otis: { id: 'otis', name: 'Otis', hp: 4400, damage: 460, speed: 3.9, attackRange: 210, reloadTime: 750, bulletSpeed: 15, type: 'ink', description: 'Fires ink drops! Super attaches starfish Cil onto enemies to completely silence their attacks!', rarity: 'Mythic' },
  lou: { id: 'lou', name: 'Lou', hp: 4000, damage: 440, speed: 3.9, attackRange: 230, reloadTime: 700, bulletSpeed: 16, type: 'ice', description: 'Fires snow cones that fill a freeze gauge! Super creates a slippery ice rink that freezes enemies!', rarity: 'Mythic' },
  meg: { id: 'meg', name: 'Meg', hp: 3200, damage: 380, speed: 4.3, attackRange: 200, reloadTime: 600, bulletSpeed: 16, type: 'mecha', description: 'Fires quick blaster shots! Super calls down a gigantic armored Mecha Suit with twin cannons!', rarity: 'Legendary' },
  max: { id: 'max', name: 'Max', hp: 3800, damage: 340, speed: 4.5, attackRange: 220, reloadTime: 600, bulletSpeed: 17, type: 'speedster', description: 'Fires rapid 4-shot energy bursts! Super boosts movement speed for herself and nearby teammates!', rarity: 'Mythic' },
  '8bit': { id: '8bit', name: '8-Bit', hp: 4800, damage: 360, speed: 3.1, attackRange: 230, reloadTime: 700, bulletSpeed: 16, type: 'laser', description: 'Fires long-range laser bursts. Heavy arcade turret power!', rarity: 'Super Rare' },
  griff: { id: 'griff', name: 'Griff', hp: 4200, damage: 300, speed: 3.8, attackRange: 190, reloadTime: 850, bulletSpeed: 15, type: 'coins', description: 'Tosses coin bursts! Super throws razor-sharp banknotes that return!', rarity: 'Epic' }
};

export const SKIN_DATA: Record<string, BrawlerSkins> = {
  '8bit': {
    default: { name: 'Default 8-Bit', color: '#2563eb', skinColor: '#06b6d4', secondary: '#ef4444', cost: 0 },
    v8_bit: { name: 'V8-Bit', color: '#1e293b', skinColor: '#f59e0b', secondary: '#ef4444', cost: 1000 },
    virus: { name: 'Virus 8-Bit', color: '#15803d', skinColor: '#22c55e', secondary: '#a855f7', cost: 2500 },
    true_silver: { name: 'True Silver 8-Bit', color: '#e2e8f0', skinColor: '#f8fafc', secondary: '#cbd5e1', cost: 2500 },
    true_gold: { name: 'True Gold 8-Bit', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 5000 }
  },
  griff: {
    default: { name: 'Default Griff', color: '#dc2626', skinColor: '#facc15', secondary: '#16a34a', cost: 0 },
    sleigher: { name: 'Sleigher Griff', color: '#15803d', skinColor: '#facc15', secondary: '#ef4444', cost: 1000 },
    true_silver: { name: 'True Silver Griff', color: '#e2e8f0', skinColor: '#f8fafc', secondary: '#cbd5e1', cost: 2500 },
    true_gold: { name: 'True Gold Griff', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 5000 }
  },
  shelly: {
    default: { name: 'Default Shelly', color: '#a855f7', skinColor: '#ffedd5', secondary: '#facc15', cost: 0 },
    bandita: { name: 'Bandita Shelly', color: '#374151', skinColor: '#ffedd5', secondary: '#ef4444', cost: 1000 },
    star: { name: 'Star Shelly', color: '#8b5cf6', skinColor: '#ffedd5', secondary: '#2dd4bf', cost: 1500 },
    true_silver: { name: 'True Silver Shelly', color: '#e2e8f0', skinColor: '#f8fafc', secondary: '#cbd5e1', cost: 2500 },
    true_gold: { name: 'True Gold Shelly', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 5000 }
  },
  colt: {
    default: { name: 'Default Colt', color: '#2563eb', skinColor: '#ffedd5', secondary: '#ec4899', cost: 0 },
    rockstar: { name: 'Rockstar Colt', color: '#1f2937', skinColor: '#ffedd5', secondary: '#9ca3af', cost: 1000 },
    corsair: { name: 'Corsair Colt', color: '#064e3b', skinColor: '#ffedd5', secondary: '#fcd34d', cost: 1500 },
    true_silver: { name: 'True Silver Colt', color: '#e2e8f0', skinColor: '#f8fafc', secondary: '#cbd5e1', cost: 2500 },
    true_gold: { name: 'True Gold Colt', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 5000 }
  },
  el_primo: {
    default: { name: 'El Primo', color: '#1d4ed8', skinColor: '#d97736', secondary: '#ef4444', cost: 0 },
    el_rudo: { name: 'El Rudo Primo', color: '#111827', skinColor: '#b45309', secondary: '#8b5cf6', cost: 1000 },
    el_dragon: { name: 'El Dragon', color: '#14b8a6', skinColor: '#d97736', secondary: '#f59e0b', cost: 1500 },
    true_silver: { name: 'True Silver Primo', color: '#e2e8f0', skinColor: '#f8fafc', secondary: '#cbd5e1', cost: 2500 },
    true_gold: { name: 'True Gold Primo', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 5000 }
  },
  spike: {
    default: { name: 'Default Spike', color: '#22c55e', skinColor: '#111827', secondary: '#15803d', cost: 0 },
    sakura: { name: 'Sakura Spike', color: '#f472b6', skinColor: '#111827', secondary: '#be185d', cost: 1000 },
    dark_lord: { name: 'Dark Lord Spike', color: '#1f2937', skinColor: '#000000', secondary: '#ef4444', cost: 1500 },
    true_silver: { name: 'True Silver Spike', color: '#e2e8f0', skinColor: '#f8fafc', secondary: '#cbd5e1', cost: 2500 },
    true_gold: { name: 'True Gold Spike', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 5000 }
  },
  kenji: {
    default: { name: 'Default Kenji', color: '#1e1b4b', skinColor: '#fbcfe8', secondary: '#e2e8f0', cost: 0 },
    ronin: { name: 'Ronin Kenji', color: '#7f1d1d', skinColor: '#fbcfe8', secondary: '#facc15', cost: 1000 },
    cyber: { name: 'Cyber Kenji', color: '#0f172a', skinColor: '#38bdf8', secondary: '#f43f5e', cost: 1500 },
    true_silver: { name: 'True Silver Kenji', color: '#e2e8f0', skinColor: '#f8fafc', secondary: '#cbd5e1', cost: 2500 },
    true_gold: { name: 'True Gold Kenji', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 5000 }
  },
  edgar: {
    default: { name: 'Default Edgar', color: '#1f2937', skinColor: '#ffedd5', secondary: '#ef4444', cost: 0 },
    orochi: { name: 'Orochi Edgar', color: '#f8fafc', skinColor: '#ffedd5', secondary: '#10b981', cost: 1000 },
    angel: { name: 'Angel Edgar', color: '#f0fdf4', skinColor: '#ffedd5', secondary: '#facc15', cost: 1500 },
    true_silver: { name: 'True Silver Edgar', color: '#e2e8f0', skinColor: '#f8fafc', secondary: '#cbd5e1', cost: 2500 },
    true_gold: { name: 'True Gold Edgar', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 5000 }
  },
  bibi: {
    default: { name: 'Default Bibi', color: '#1e293b', skinColor: '#ffedd5', secondary: '#ec4899', cost: 0 },
    heroine: { name: 'Heroine Bibi', color: '#06b6d4', skinColor: '#ffedd5', secondary: '#a855f7', cost: 1000 },
    zombibi: { name: 'Zombibi', color: '#166534', skinColor: '#86efac', secondary: '#1e293b', cost: 1500 },
    true_silver: { name: 'True Silver Bibi', color: '#e2e8f0', skinColor: '#f8fafc', secondary: '#cbd5e1', cost: 2500 },
    true_gold: { name: 'True Gold Bibi', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 5000 }
  },
  leon: {
    default: { name: 'Default Leon', color: '#10b981', skinColor: '#ffedd5', secondary: '#064e3b', cost: 0 },
    shark: { name: 'Shark Leon', color: '#3b82f6', skinColor: '#ffedd5', secondary: '#1e3a8a', cost: 1000 },
    sally: { name: 'Sally Leon', color: '#f472b6', skinColor: '#ffedd5', secondary: '#be185d', cost: 1500 },
    true_silver: { name: 'True Silver Leon', color: '#e2e8f0', skinColor: '#f8fafc', secondary: '#cbd5e1', cost: 2500 },
    true_gold: { name: 'True Gold Leon', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 5000 }
  },
  crow: {
    default: { name: 'Default Crow', color: '#111827', skinColor: '#38bdf8', secondary: '#f59e0b', cost: 0 },
    white: { name: 'White Crow', color: '#f8fafc', skinColor: '#ffffff', secondary: '#f97316', cost: 1000 },
    crowbone: { name: 'Crowbone', color: '#4c1d95', skinColor: '#c084fc', secondary: '#06b6d4', cost: 1500 },
    night_mecha: { name: 'Night Mecha Crow', color: '#0f172a', skinColor: '#f1f5f9', secondary: '#ec4899', cost: 2500 },
    gold_mecha: { name: 'Gold Mecha Crow', color: '#eab308', skinColor: '#ffffff', secondary: '#ca8a04', cost: 5000 }
  },
  surge: {
    default: { name: 'Default Surge', color: '#dc2626', skinColor: '#facc15', secondary: '#3b82f6', cost: 0 }
  },
  fang: {
    default: { name: 'Default Fang', color: '#1d4ed8', skinColor: '#ffedd5', secondary: '#facc15', cost: 0 }
  },
  kit: {
    default: { name: 'Default Kit', color: '#fcd34d', skinColor: '#ffffff', secondary: '#fbbf24', cost: 0 }
  },
  gale: {
    default: { name: 'Default Gale', color: '#38bdf8', skinColor: '#ffedd5', secondary: '#0284c7', cost: 0 },
    merchant: { name: 'Merchant Gale', color: '#facc15', skinColor: '#ffedd5', secondary: '#b45309', cost: 1500 }
  },
  mico: {
    default: { name: 'Default Mico', color: '#b45309', skinColor: '#ffedd5', secondary: '#facc15', cost: 0 },
    grinch: { name: 'Grinch Mico', color: '#22c55e', skinColor: '#ffedd5', secondary: '#ef4444', cost: 1500 }
  },
  charlie: {
    default: { name: 'Default Charlie', color: '#ec4899', skinColor: '#ffedd5', secondary: '#a855f7', cost: 0 },
    spider: { name: 'Spider Charlie', color: '#111827', skinColor: '#ffedd5', secondary: '#e11d48', cost: 1500 }
  },
  mortis: {
    default: { name: 'Default Mortis', color: '#6b21a8', skinColor: '#e2e8f0', secondary: '#1e1b4b', cost: 0 },
    rogue: { name: 'Rogue Mortis', color: '#10b981', skinColor: '#e2e8f0', secondary: '#fbbf24', cost: 1500 },
    night_witch: { name: 'Night Witch Mortis', color: '#1e293b', skinColor: '#f1f5f9', secondary: '#d946ef', cost: 2000 }
  },
  piper: {
    default: { name: 'Default Piper', color: '#38bdf8', skinColor: '#ffedd5', secondary: '#ec4899', cost: 0 },
    cupid: { name: 'Cupid Piper', color: '#f43f5e', skinColor: '#ffedd5', secondary: '#fb7185', cost: 1500 },
    mariposa: { name: 'Mariposa Piper', color: '#8b5cf6', skinColor: '#fef08a', secondary: '#1e293b', cost: 2000 }
  },
  dynamike: {
    default: { name: 'Default Dynamike', color: '#ef4444', skinColor: '#fbcfe8', secondary: '#3b82f6', cost: 0 },
    robo: { name: 'Robo Mike', color: '#64748b', skinColor: '#94a3b8', secondary: '#ef4444', cost: 1500 },
    spicy: { name: 'Spicy Mike', color: '#b45309', skinColor: '#ff8a00', secondary: '#10b981', cost: 2000 }
  },
  frank: {
    default: { name: 'Default Frank', color: '#4b5563', skinColor: '#cbd5e1', secondary: '#a855f7', cost: 0 },
    caveman: { name: 'Caveman Frank', color: '#78350f', skinColor: '#9ca3af', secondary: '#eab308', cost: 1500 }
  },
  poco: {
    default: { name: 'Default Poco', color: '#facc15', skinColor: '#ffedd5', secondary: '#111827', cost: 0 },
    pirate: { name: 'Pirate Poco', color: '#0f172a', skinColor: '#ffedd5', secondary: '#ef4444', cost: 1500 }
  },
  tara: {
    default: { name: 'Default Tara', color: '#ec4899', skinColor: '#f43f5e', secondary: '#111827', cost: 0 },
    ninja: { name: 'Street Ninja Tara', color: '#1e1b4b', skinColor: '#a855f7', secondary: '#06b6d4', cost: 1500 }
  },
  tick: {
    default: { name: 'Default Tick', color: '#0284c7', skinColor: '#64748b', secondary: '#facc15', cost: 0 },
    snowman: { name: 'Snowman Tick', color: '#ffffff', skinColor: '#94a3b8', secondary: '#38bdf8', cost: 1500 }
  },
  amber: {
    default: { name: 'Default Amber', color: '#f97316', skinColor: '#ffedd5', secondary: '#ef4444', cost: 0 },
    frost_queen: { name: 'Frost Queen Amber', color: '#38bdf8', skinColor: '#e0f2fe', secondary: '#60a5fa', cost: 2000 }
  },
  bull: {
    default: { name: 'Default Bull', color: '#1e293b', skinColor: '#ffedd5', secondary: '#b45309', cost: 0 },
    linebacker: { name: 'Linebacker Bull', color: '#10b981', skinColor: '#ffedd5', secondary: '#ffffff', cost: 1500 }
  },
  brock: {
    default: { name: 'Default Brock', color: '#4f46e5', skinColor: '#854d0e', secondary: '#facc15', cost: 0 },
    beach: { name: 'Beach Brock', color: '#3b82f6', skinColor: '#854d0e', secondary: '#f97316', cost: 1000 }
  },
  barley: {
    default: { name: 'Default Barley', color: '#475569', skinColor: '#f1f5f9', secondary: '#e2e8f0', cost: 0 },
    golden: { name: 'Golden Barley', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 1500 }
  },
  nita: {
    default: { name: 'Default Nita', color: '#ef4444', skinColor: '#ffedd5', secondary: '#78350f', cost: 0 },
    shiba: { name: 'Shiba Nita', color: '#fbbf24', skinColor: '#ffedd5', secondary: '#f59e0b', cost: 1500 }
  },
  bo: {
    default: { name: 'Default Bo', color: '#15803d', skinColor: '#d97736', secondary: '#eab308', cost: 0 },
    mecha: { name: 'Mecha Bo', color: '#d97736', skinColor: '#ffffff', secondary: '#ef4444', cost: 2500 }
  },
  jessie: {
    default: { name: 'Default Jessie', color: '#f43f5e', skinColor: '#ffedd5', secondary: '#06b6d4', cost: 0 },
    shadow: { name: 'Shadow Knight Jessie', color: '#1e1b4b', skinColor: '#cbd5e1', secondary: '#e11d48', cost: 2000 }
  },
  emz: {
    default: { name: 'Default Emz', color: '#a855f7', skinColor: '#d8b4fe', secondary: '#db2777', cost: 0 },
    super_fan: { name: 'Super Fan Emz', color: '#e11d48', skinColor: '#d8b4fe', secondary: '#facc15', cost: 1500 }
  },
  rico: {
    default: { name: 'Default Rico', color: '#2563eb', skinColor: '#93c5fd', secondary: '#3b82f6', cost: 0 },
    loaded: { name: 'Loaded Rico', color: '#eab308', skinColor: '#fef08a', secondary: '#ca8a04', cost: 2500 }
  },
  darryl: {
    default: { name: 'Default Darryl', color: '#78350f', skinColor: '#e2e8f0', secondary: '#facc15', cost: 0 },
    dumpling: { name: 'Dumpling Darryl', color: '#dc2626', skinColor: '#fef08a', secondary: '#16a34a', cost: 1500 }
  },
  gene: {
    default: { name: 'Default Gene', color: '#c084fc', skinColor: '#fbcfe8', secondary: '#fbbf24', cost: 0 },
    evil: { name: 'Evil Gene', color: '#7f1d1d', skinColor: '#f43f5e', secondary: '#000000', cost: 2000 }
  },
  stu: {
    default: { name: 'Default Stu', color: '#2563eb', skinColor: '#facc15', secondary: '#ef4444', cost: 0 },
    wicked: { name: 'Wicked Stu', color: '#7c3aed', skinColor: '#06b6d4', secondary: '#f43f5e', cost: 1500 },
    headless: { name: 'Headless Rider Stu', color: '#15803d', skinColor: '#22c55e', secondary: '#eab308', cost: 2500 }
  },
  colette: {
    default: { name: 'Default Colette', color: '#ec4899', skinColor: '#fbcfe8', secondary: '#be185d', cost: 0 },
    trixie: { name: 'Trixie Colette', color: '#1e1b4b', skinColor: '#f43f5e', secondary: '#facc15', cost: 2000 },
    inspector: { name: 'Inspector Colette', color: '#0284c7', skinColor: '#f1f5f9', secondary: '#e11d48', cost: 1500 }
  },
  buzz: {
    default: { name: 'Default Buzz', color: '#16a34a', skinColor: '#fef08a', secondary: '#ef4444', cost: 0 },
    born_bad: { name: 'Born Bad Buzz', color: '#1e293b', skinColor: '#f59e0b', secondary: '#dc2626', cost: 2000 },
    godzilla: { name: 'Godzilla Buzz', color: '#2563eb', skinColor: '#38bdf8', secondary: '#7c3aed', cost: 2500 }
  },
  chester: {
    default: { name: 'Default Chester', color: '#eab308', skinColor: '#ffedd5', secondary: '#a855f7', cost: 0 },
    dark_chest: { name: 'Dark Chester', color: '#312e81', skinColor: '#c084fc', secondary: '#f43f5e', cost: 1500 },
    wood_spirit: { name: 'Wood Spirit Chester', color: '#15803d', skinColor: '#fef08a', secondary: '#b45309', cost: 1500 }
  },
  cordelius: {
    default: { name: 'Default Cordelius', color: '#7e22ce', skinColor: '#a855f7', secondary: '#0284c7', cost: 0 },
    spore: { name: 'Spore King Cordelius', color: '#15803d', skinColor: '#86efac', secondary: '#eab308', cost: 2000 },
    raider: { name: 'Raider Cordelius', color: '#b45309', skinColor: '#f59e0b', secondary: '#ef4444', cost: 1500 }
  },
  mandy: {
    default: { name: 'Default Mandy', color: '#f43f5e', skinColor: '#ffedd5', secondary: '#fbbf24', cost: 0 },
    magma: { name: 'Magma Mandy', color: '#b91c1c', skinColor: '#f97316', secondary: '#facc15', cost: 1500 },
    hanbok: { name: 'Hanbok Mandy', color: '#0284c7', skinColor: '#ffedd5', secondary: '#f472b6', cost: 2000 }
  },
  draco: {
    default: { name: 'Default Draco', color: '#1e1b4b', skinColor: '#ffedd5', secondary: '#4338ca', cost: 0 },
    dark_knight: { name: 'Dark Knight Draco', color: '#090a0f', skinColor: '#cbd5e1', secondary: '#ef4444', cost: 2000 }
  },
  pearl: {
    default: { name: 'Default Pearl', color: '#d97736', skinColor: '#78350f', secondary: '#f97316', cost: 0 },
    vintage: { name: 'Vintage Pearl', color: '#475569', skinColor: '#1e293b', secondary: '#06b6d4', cost: 1500 }
  },
  clancy: {
    default: { name: 'Default Clancy', color: '#ef4444', skinColor: '#dc2626', secondary: '#06b6d4', cost: 0 },
    cyber: { name: 'Cyber Clancy', color: '#0284c7', skinColor: '#38bdf8', secondary: '#facc15', cost: 1500 }
  },
  berry: {
    default: { name: 'Default Berry', color: '#f472b6', skinColor: '#ffedd5', secondary: '#fde047', cost: 0 },
    swirl: { name: 'Swirl Berry', color: '#0284c7', skinColor: '#f1f5f9', secondary: '#a855f7', cost: 1500 }
  },
  melodie: {
    default: { name: 'Default Melodie', color: '#c084fc', skinColor: '#ffedd5', secondary: '#ec4899', cost: 0 },
    harajuku: { name: 'Harajuku Melodie', color: '#f43f5e', skinColor: '#ffedd5', secondary: '#38bdf8', cost: 1500 }
  },
  moe: {
    default: { name: 'Default Moe', color: '#64748b', skinColor: '#cbd5e1', secondary: '#eab308', cost: 0 },
    mecha: { name: 'Mecha Moe', color: '#b91c1c', skinColor: '#f8fafc', secondary: '#f59e0b', cost: 2000 }
  },
  willow: {
    default: { name: 'Default Willow', color: '#15803d', skinColor: '#86efac', secondary: '#14532d', cost: 0 },
    axolotl: { name: 'Axolotl Willow', color: '#f472b6', skinColor: '#fbcfe8', secondary: '#38bdf8', cost: 1500 }
  },
  otis: {
    default: { name: 'Default Otis', color: '#0284c7', skinColor: '#facc15', secondary: '#e11d48', cost: 0 },
    pharaoh: { name: 'Pharaoh Otis', color: '#eab308', skinColor: '#fef08a', secondary: '#1e1b4b', cost: 2000 }
  },
  lou: {
    default: { name: 'Default Lou', color: '#38bdf8', skinColor: '#f1f5f9', secondary: '#ef4444', cost: 0 },
    smoothie: { name: 'Smoothie Lou', color: '#f43f5e', skinColor: '#22c55e', secondary: '#facc15', cost: 1500 }
  },
  meg: {
    default: { name: 'Default Meg', color: '#f59e0b', skinColor: '#ffedd5', secondary: '#2563eb', cost: 0 },
    monster: { name: 'Monster Truck Meg', color: '#15803d', skinColor: '#ffedd5', secondary: '#ef4444', cost: 2000 }
  },
  max: {
    default: { name: 'Default Max', color: '#ef4444', skinColor: '#facc15', secondary: '#ffffff', cost: 0 },
    streetwear: { name: 'Streetwear Max', color: '#8b5cf6', skinColor: '#06b6d4', secondary: '#fef08a', cost: 1500 }
  }
};

import { BuffyTheme, BuffyInfo } from './types';

export const BUFFY_THEMES: BuffyTheme[] = [
  {
    id: 'desert',
    name: 'Desert Outlaw Theme',
    icon: '🌵',
    color: 'from-amber-600 to-yellow-900',
    description: 'Scorching desert outlaws with quick draws and needle bursts!',
    brawlers: [
      { id: 'shelly', name: 'Shelly' },
      { id: 'colt', name: 'Colt' },
      { id: 'spike', name: 'Spike' }
    ],
    buffies: [
      {
        id: 'buffy_shelly',
        name: 'Buckshot Shelly',
        themeId: 'desert',
        themeName: 'Desert Outlaw Theme',
        themeIcon: '🌵',
        brawlerId: 'shelly',
        brawlerName: 'Shelly',
        icon: '👢',
        rarity: 'Epic',
        type: 'gadget',
        description: 'Heavy duty buckshot shell spread with extra impact.',
        gadgetBuffText: '+15% Clay Pigeons tight spread range',
        starPowerBuffText: '+12% Band-Aid heal burst speed',
        hyperchargeBuffText: '+15% Hypercharge Super knockback power',
        hpBonusPercent: 6,
        damageBonusPercent: 5,
        speedBonusPercent: 2
      },
      {
        id: 'buffy_colt',
        name: 'Gunslinger Colt',
        themeId: 'desert',
        themeName: 'Desert Outlaw Theme',
        themeIcon: '🌵',
        brawlerId: 'colt',
        brawlerName: 'Colt',
        icon: '🤠',
        rarity: 'Epic',
        type: 'star',
        description: 'Quick-draw revolver buffs for high velocity firefights.',
        gadgetBuffText: '+15% Silver Bullet piercer & extra ammo speed',
        starPowerBuffText: '+10% Slick Boots movement velocity',
        hyperchargeBuffText: '+15% Hypercharge bullet storm width',
        hpBonusPercent: 4,
        damageBonusPercent: 6,
        speedBonusPercent: 4
      },
      {
        id: 'buffy_spike',
        name: 'Cactus Spike',
        themeId: 'desert',
        themeName: 'Desert Outlaw Theme',
        themeIcon: '🌵',
        brawlerId: 'spike',
        brawlerName: 'Spike',
        icon: '🌵',
        rarity: 'Legendary',
        type: 'hyper',
        description: 'Prickly needle explosions that slice through opponents.',
        gadgetBuffText: '+2 Extra Popping Pincushion needles',
        starPowerBuffText: '+12% Curveball needle arc precision',
        hyperchargeBuffText: '+15% Hypercharge slow field damage',
        hpBonusPercent: 4,
        damageBonusPercent: 7,
        speedBonusPercent: 3
      }
    ]
  },
  {
    id: 'heavy',
    name: 'Heavy Weights Theme',
    icon: '⚙️',
    color: 'from-orange-800 to-amber-950',
    description: 'Armored brawlers, wrecking balls, and brute strength!',
    brawlers: [
      { id: 'bull', name: 'Bull' },
      { id: 'frank', name: 'Frank' },
      { id: 'bibi', name: 'Bibi' }
    ],
    buffies: [
      {
        id: 'buffy_bull',
        name: 'Raging Bull',
        themeId: 'heavy',
        themeName: 'Heavy Weights Theme',
        themeIcon: '⚙️',
        brawlerId: 'bull',
        brawlerName: 'Bull',
        icon: '🐂',
        rarity: 'Epic',
        type: 'gadget',
        description: 'Unstoppable charging bull force and iron hide.',
        gadgetBuffText: '+15% T-Bone Injector instant health recovery',
        starPowerBuffText: '+12% Berserker reload speed threshold',
        hyperchargeBuffText: '+15% Hypercharge Bulldozer shield reduction',
        hpBonusPercent: 7,
        damageBonusPercent: 5,
        speedBonusPercent: 3
      },
      {
        id: 'buffy_frank',
        name: 'Sponge Giant Frank',
        themeId: 'heavy',
        themeName: 'Heavy Weights Theme',
        themeIcon: '⚙️',
        brawlerId: 'frank',
        brawlerName: 'Frank',
        icon: '🔨',
        rarity: 'Epic',
        type: 'star',
        description: 'Colossal hammer slams that shatter the earth.',
        gadgetBuffText: '+1s Noise Cancel immunity duration',
        starPowerBuffText: '+10% Power Grab bonus damage after kill',
        hyperchargeBuffText: '+15% Hypercharge hammer shockwave radius',
        hpBonusPercent: 8,
        damageBonusPercent: 4,
        speedBonusPercent: 2
      },
      {
        id: 'buffy_bibi',
        name: 'Home Run Bibi',
        themeId: 'heavy',
        themeName: 'Heavy Weights Theme',
        themeIcon: '⚙️',
        brawlerId: 'bibi',
        brawlerName: 'Bibi',
        icon: '⚾',
        rarity: 'Mythic',
        type: 'hyper',
        description: 'Knockback baseball bat swings and bubblegum bounce.',
        gadgetBuffText: '+20% Vitamin Booster heal over time',
        starPowerBuffText: '+10% Home Run speed boost',
        hyperchargeBuffText: '+15% Hypercharge bubble split radius',
        hpBonusPercent: 5,
        damageBonusPercent: 6,
        speedBonusPercent: 4
      }
    ]
  },
  {
    id: 'arcade',
    name: 'Arcade Retro Theme',
    icon: '🕹️',
    color: 'from-purple-700 to-indigo-900',
    description: 'Neon 8-bit laser blasters and high score power-ups!',
    brawlers: [
      { id: 'brock', name: 'Brock' },
      { id: 'rico', name: 'Rico' },
      { id: '8bit', name: '8-Bit' }
    ],
    buffies: [
      {
        id: 'buffy_brock',
        name: 'Rocket Master Brock',
        themeId: 'arcade',
        themeName: 'Arcade Retro Theme',
        themeIcon: '🕹️',
        brawlerId: 'brock',
        brawlerName: 'Brock',
        icon: '🚀',
        rarity: 'Epic',
        type: 'gadget',
        description: 'Overcharged rocket fuel and high explosive radius.',
        gadgetBuffText: '+15% Rocket Fuel explosion radius',
        starPowerBuffText: '+1 Extra Rocket in Incendiary rain',
        hyperchargeBuffText: '+15% Hypercharge Rocket Barrage count',
        hpBonusPercent: 4,
        damageBonusPercent: 6,
        speedBonusPercent: 3
      },
      {
        id: 'buffy_rico',
        name: 'Bouncer Rico',
        themeId: 'arcade',
        themeName: 'Arcade Retro Theme',
        themeIcon: '🕹️',
        brawlerId: 'rico',
        brawlerName: 'Rico',
        icon: '🤖',
        rarity: 'Mythic',
        type: 'star',
        description: 'Pinball bounce multipliers for trick shot masters.',
        gadgetBuffText: '+2 Extra Multiball Launcher projectiles',
        starPowerBuffText: '+12% Super Bouncy extra damage on wall bounce',
        hyperchargeBuffText: '+15% Hypercharge bounce distance',
        hpBonusPercent: 5,
        damageBonusPercent: 5,
        speedBonusPercent: 4
      },
      {
        id: 'buffy_8bit',
        name: 'Arcade Blaster 8-Bit',
        themeId: 'arcade',
        themeName: 'Arcade Retro Theme',
        themeIcon: '🕹️',
        brawlerId: '8bit',
        brawlerName: '8-Bit',
        icon: '👾',
        rarity: 'Legendary',
        type: 'hyper',
        description: 'High score laser beams and damage booster aura power.',
        gadgetBuffText: '+1 Extra Cheat Cartridge teleport charge',
        starPowerBuffText: '+15% Damage Booster aura area & damage bonus',
        hyperchargeBuffText: '+20% Hypercharge arcade laser speed',
        hpBonusPercent: 6,
        damageBonusPercent: 7,
        speedBonusPercent: 2
      }
    ]
  },
  {
    id: 'speed_mecha',
    name: 'Speed & Mecha Theme',
    icon: '⚡',
    color: 'from-red-600 to-yellow-600',
    description: 'High-speed speedsters and giant mecha armor suits!',
    brawlers: [
      { id: 'max', name: 'Max' },
      { id: 'surge', name: 'Surge' },
      { id: 'meg', name: 'Meg' }
    ],
    buffies: [
      {
        id: 'buffy_max',
        name: 'Energy Drink Max',
        themeId: 'speed_mecha',
        themeName: 'Speed & Mecha Theme',
        themeIcon: '⚡',
        brawlerId: 'max',
        brawlerName: 'Max',
        icon: '🥤',
        rarity: 'Mythic',
        type: 'gadget',
        description: 'Overclocked energy drink bursts for hyper velocity.',
        gadgetBuffText: '+1s Phase Shifter invulnerability shield',
        starPowerBuffText: '+10% Run n Gun reload speed while moving',
        hyperchargeBuffText: '+15% Hypercharge team speed aura duration',
        hpBonusPercent: 4,
        damageBonusPercent: 5,
        speedBonusPercent: 7
      },
      {
        id: 'buffy_surge',
        name: 'Juiced Surge',
        themeId: 'speed_mecha',
        themeName: 'Speed & Mecha Theme',
        themeIcon: '⚡',
        brawlerId: 'surge',
        brawlerName: 'Surge',
        icon: '🧃',
        rarity: 'Legendary',
        type: 'star',
        description: 'Evolves juice stage stats with explosive splitting shots.',
        gadgetBuffText: '+1 Stage boost from Power Surge gadget',
        starPowerBuffText: '+12% To The Max split shot range',
        hyperchargeBuffText: '+15% Hypercharge level-5 upgrade leap',
        hpBonusPercent: 5,
        damageBonusPercent: 7,
        speedBonusPercent: 4
      },
      {
        id: 'buffy_meg',
        name: 'Mecha Pilot Meg',
        themeId: 'speed_mecha',
        themeName: 'Speed & Mecha Theme',
        themeIcon: '⚡',
        brawlerId: 'meg',
        brawlerName: 'Meg',
        icon: '🤖',
        rarity: 'Legendary',
        type: 'hyper',
        description: 'Reinforced mecha plating and dual cannon fire.',
        gadgetBuffText: '+20% Jolting Volts mecha repair rate',
        starPowerBuffText: '+15% Force Field damage reduction shield',
        hyperchargeBuffText: '+15% Hypercharge mecha swipe range',
        hpBonusPercent: 7,
        damageBonusPercent: 5,
        speedBonusPercent: 3
      }
    ]
  },
  {
    id: 'shadow_assassin',
    name: 'Shadow Assassin Theme',
    icon: '🗡️',
    color: 'from-slate-800 to-indigo-950',
    description: 'Stealthy cloak strikes, scarves, and lethal poison daggers!',
    brawlers: [
      { id: 'edgar', name: 'Edgar' },
      { id: 'leon', name: 'Leon' },
      { id: 'crow', name: 'Crow' }
    ],
    buffies: [
      {
        id: 'buffy_edgar',
        name: 'Scarf Striker Edgar',
        themeId: 'shadow_assassin',
        themeName: 'Shadow Assassin Theme',
        themeIcon: '🗡️',
        brawlerId: 'edgar',
        brawlerName: 'Edgar',
        icon: '🧣',
        rarity: 'Epic',
        type: 'gadget',
        description: 'Vampiric scarf strikes and auto-charging vault leaps.',
        gadgetBuffText: '+25% Let\'s Fly Super charge rate boost',
        starPowerBuffText: '+12% Hard Landing land explosion damage',
        hyperchargeBuffText: '+15% Hypercharge attack lifesteal percentage',
        hpBonusPercent: 4,
        damageBonusPercent: 7,
        speedBonusPercent: 5
      },
      {
        id: 'buffy_leon',
        name: 'Invisi-Chameleon Leon',
        themeId: 'shadow_assassin',
        themeName: 'Shadow Assassin Theme',
        themeIcon: '🗡️',
        brawlerId: 'leon',
        brawlerName: 'Leon',
        icon: '🦎',
        rarity: 'Legendary',
        type: 'star',
        description: 'Cloaks attacks in shimmer foliage and stealth shadows.',
        gadgetBuffText: '+1.5s Clone Projector & Lollipop Drop duration',
        starPowerBuffText: '+10% Invisiheal HP regeneration',
        hyperchargeBuffText: '+20% Hypercharge stealth movement speed',
        hpBonusPercent: 4,
        damageBonusPercent: 6,
        speedBonusPercent: 5
      },
      {
        id: 'buffy_crow',
        name: 'Poison Feather Crow',
        themeId: 'shadow_assassin',
        themeName: 'Shadow Assassin Theme',
        themeIcon: '🗡️',
        brawlerId: 'crow',
        brawlerName: 'Crow',
        icon: '🦅',
        rarity: 'Legendary',
        type: 'hyper',
        description: 'Toxic dagger poison that cuts healing completely.',
        gadgetBuffText: '+1s Defense Toxin shield & slow duration',
        starPowerBuffText: '+10% Extra Toxic enemy damage reduction',
        hyperchargeBuffText: '+15% Hypercharge ring dagger spread',
        hpBonusPercent: 3,
        damageBonusPercent: 7,
        speedBonusPercent: 6
      }
    ]
  },
  {
    id: 'graveyard_mystic',
    name: 'Graveyard & Mystics Theme',
    icon: '💀',
    color: 'from-purple-900 to-slate-950',
    description: 'Spooky soul harvest, toxic sprays, and sniper umbrellas!',
    brawlers: [
      { id: 'mortis', name: 'Mortis' },
      { id: 'emz', name: 'Emz' },
      { id: 'piper', name: 'Piper' }
    ],
    buffies: [
      {
        id: 'buffy_mortis',
        name: 'Soul Harvester Mortis',
        themeId: 'graveyard_mystic',
        themeName: 'Graveyard & Mystics Theme',
        themeIcon: '💀',
        brawlerId: 'mortis',
        brawlerName: 'Mortis',
        icon: '🦇',
        rarity: 'Legendary',
        type: 'gadget',
        description: 'Vampiric shovel strikes that leech life from victims.',
        gadgetBuffText: '+2s Survival Shovel reload speed boost duration',
        starPowerBuffText: '+12% Creepy Harvest soul heal value',
        hyperchargeBuffText: '+15% Hypercharge Bat Swarm lifesteal',
        hpBonusPercent: 5,
        damageBonusPercent: 5,
        speedBonusPercent: 5
      },
      {
        id: 'buffy_emz',
        name: 'Toxic Spray Emz',
        themeId: 'graveyard_mystic',
        themeName: 'Graveyard & Mystics Theme',
        themeIcon: '💀',
        brawlerId: 'emz',
        brawlerName: 'Emz',
        icon: '📱',
        rarity: 'Mythic',
        type: 'star',
        description: 'Choking toxic cloud sprays with social media flair.',
        gadgetBuffText: '+15% Friend Zoner knockback push distance',
        starPowerBuffText: '+8% Bad Karma damage stacking per cloud tick',
        hyperchargeBuffText: '+15% Hypercharge slow spray radius',
        hpBonusPercent: 5,
        damageBonusPercent: 6,
        speedBonusPercent: 3
      },
      {
        id: 'buffy_piper',
        name: 'Sugar Sniper Piper',
        themeId: 'graveyard_mystic',
        themeName: 'Graveyard & Mystics Theme',
        themeIcon: '💀',
        brawlerId: 'piper',
        brawlerName: 'Piper',
        icon: '☂️',
        rarity: 'Legendary',
        type: 'hyper',
        description: 'Ultra long-range sniper bullet precision.',
        gadgetBuffText: '+15% Auto-Aimer knockback slow duration',
        starPowerBuffText: '+10% Ambush extra bush damage',
        hyperchargeBuffText: '+15% Hypercharge grenade jump speed',
        hpBonusPercent: 3,
        damageBonusPercent: 8,
        speedBonusPercent: 3
      }
    ]
  },
  {
    id: 'gift_shop',
    name: 'Gift Shop & Companions Theme',
    icon: '🎁',
    color: 'from-pink-700 to-rose-950',
    description: 'Scrapbooks, loyal bear spirits, and money registers!',
    brawlers: [
      { id: 'colette', name: 'Colette' },
      { id: 'nita', name: 'Nita' },
      { id: 'griff', name: 'Griff' }
    ],
    buffies: [
      {
        id: 'buffy_colette',
        name: 'Collector Colette',
        themeId: 'gift_shop',
        themeName: 'Gift Shop & Companions Theme',
        themeIcon: '🎁',
        brawlerId: 'colette',
        brawlerName: 'Colette',
        icon: '📕',
        rarity: 'Epic',
        type: 'gadget',
        description: 'Percentage scrapbooking damage and double dash attacks.',
        gadgetBuffText: '+15% Na-Ah! extra damage on next hit',
        starPowerBuffText: '+12% Push-It dash push distance',
        hyperchargeBuffText: '+15% Hypercharge spirit clone damage',
        hpBonusPercent: 5,
        damageBonusPercent: 6,
        speedBonusPercent: 3
      },
      {
        id: 'buffy_nita',
        name: 'Bear Buddy Nita',
        themeId: 'gift_shop',
        themeName: 'Gift Shop & Companions Theme',
        themeIcon: '🎁',
        brawlerId: 'nita',
        brawlerName: 'Nita',
        icon: '🐻',
        rarity: 'Mythic',
        type: 'star',
        description: 'Summons fierce forest bear spirits to protect and heal.',
        gadgetBuffText: '+20% Bear Paws stun duration & shield strength',
        starPowerBuffText: '+12% Bear With Me healing synergy',
        hyperchargeBuffText: '+15% Hypercharge bear attack speed boost',
        hpBonusPercent: 6,
        damageBonusPercent: 4,
        speedBonusPercent: 2
      },
      {
        id: 'buffy_griff',
        name: 'Cash Register Griff',
        themeId: 'gift_shop',
        themeName: 'Gift Shop & Companions Theme',
        themeIcon: '🎁',
        brawlerId: 'griff',
        brawlerName: 'Griff',
        icon: '💸',
        rarity: 'Epic',
        type: 'hyper',
        description: 'Heavy coin tosses and return-ticket banknote razors.',
        gadgetBuffText: '+20% Piggy Bank explosion radius',
        starPowerBuffText: '+10% Keep the Change reload speed boost',
        hyperchargeBuffText: '+15% Hypercharge banknote razor return speed',
        hpBonusPercent: 5,
        damageBonusPercent: 6,
        speedBonusPercent: 3
      }
    ]
  }
];

export const ALL_BUFFIES: BuffyInfo[] = BUFFY_THEMES.flatMap(t => 
  t.buffies.map((b, idx) => ({
    ...b,
    type: b.type || (idx % 3 === 0 ? 'gadget' : idx % 3 === 1 ? 'star' : 'hyper')
  }))
);

export const BUFFY_MAP: Record<string, BuffyInfo> = ALL_BUFFIES.reduce((acc, b) => {
  acc[b.id] = b;
  return acc;
}, {} as Record<string, BuffyInfo>);

