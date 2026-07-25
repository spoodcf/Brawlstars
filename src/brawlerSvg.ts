import { SKIN_DATA } from './brawlerTemplates';

export function getBrawlerSVG(id: string, skinId: string = 'default', dir: 'down' | 'up' | 'left' | 'right' = 'down'): string {
  if (dir === 'left') {
    const rightSvg = getBrawlerSVG(id, skinId, 'right');
    return rightSvg.replace(/<svg([^>]*)>([\s\S]*)<\/svg>/, '<svg$1><g transform="translate(60, 0) scale(-1, 1)">$2</g></svg>');
  }

  const skins = SKIN_DATA[id] || {};
  const skin = skins[skinId] || skins['default'] || { color: '#ffffff', skinColor: '#ffedd5', secondary: '#000000' };

  if (dir === 'up') {
    return getUpSVG(id, skinId, skin);
  }

  if (dir === 'right') {
    return getRightSVG(id, skinId, skin);
  }

  switch (id) {
    case 'shelly':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <path d="M 12 25 Q 30 5 48 25" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="24" cy="27" r="3" fill="#000" /> <circle cx="36" cy="27" r="3" fill="#000" />
        <rect x="20" y="38" width="20" height="4" fill="#ef4444" rx="2" />
        <rect x="42" y="15" width="8" height="30" fill="#475569" stroke="#000" stroke-width="1.5" transform="rotate(20 42 10)"/></svg>`;
    case 'colt':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <path d="M 14 26 Q 30 8 46 26 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="23" cy="27" r="3" fill="#000" /> <circle cx="37" cy="27" r="3" fill="#000" />
        <path d="M 22 36 Q 30 42 38 36" fill="none" stroke="#000" stroke-width="2" />
        <rect x="5" y="32" width="10" height="14" fill="#94a3b8" stroke="#000" stroke-width="1" />
        <rect x="45" y="32" width="10" height="14" fill="#94a3b8" stroke="#000" stroke-width="1" /></svg>`;
    case 'el_primo':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <path d="M 16 30 Q 30 44 44 30 Q 42 18 30 22 Q 18 18 16 30 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <ellipse cx="23" cy="26" rx="4" ry="5" fill="#fff" stroke="${skin.secondary}" stroke-width="1.5" />
        <ellipse cx="37" cy="26" rx="4" ry="5" fill="#fff" stroke="${skin.secondary}" stroke-width="1.5" />
        <circle cx="23" cy="26" r="1.5" fill="#000"/> <circle cx="37" cy="26" r="1.5" fill="#000"/>
        <path d="M 22 36 Q 30 44 38 36 Z" fill="#fff" stroke="#000" stroke-width="1.5"/></svg>`;
    case 'spike':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="23" cy="27" r="4" fill="${skin.skinColor}" /> <circle cx="37" cy="27" r="4" fill="${skin.skinColor}" />
        <ellipse cx="30" cy="38" rx="5" ry="6" fill="${skin.skinColor}" />
        <path d="M 22 10 Q 30 -4 38 10 Z" fill="#ef4444" stroke="#000" stroke-width="1.5"/>
        <circle cx="15" cy="35" r="5" fill="${skin.secondary}" />
        <circle cx="45" cy="35" r="5" fill="${skin.secondary}" /></svg>`;
    case 'kenji':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <rect x="18" y="14" width="24" height="6" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="17" r="2.5" fill="#ef4444" />
        <circle cx="24" cy="27" r="3" fill="#000" /> <circle cx="36" cy="27" r="3" fill="#000" />
        <rect x="43" y="15" width="5" height="32" fill="#e2e8f0" stroke="#000" stroke-width="1" transform="rotate(15 43 15)"/></svg>`;
    case 'edgar':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 12 30 Q 30 10 48 30 C 44 14, 16 14, 12 30 Z" fill="#111827" stroke="#000" stroke-width="1.5"/>
        <path d="M 8 38 C 5 55, 25 55, 25 38 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <path d="M 52 38 C 55 55, 35 55, 35 38 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <circle cx="24" cy="27" r="3" fill="#000" /> <circle cx="36" cy="27" r="3" fill="#000" /></svg>`;
    case 'bibi':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <path d="M 14 18 Q 30 8 46 18" fill="none" stroke="#000" stroke-width="4"/>
        <circle cx="38" cy="34" r="6" fill="${skin.secondary}" stroke="#be185d" stroke-width="1.5"/>
        <circle cx="24" cy="27" r="3" fill="#000" /> <circle cx="36" cy="27" r="3" fill="#000" />
        <rect x="12" y="38" width="36" height="6" fill="#cbd5e1" stroke="#000" stroke-width="1.5" transform="rotate(-15 30 38)"/></svg>`;
    case 'leon':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="30" r="12" fill="${skin.secondary}"/>
        <circle cx="24" cy="22" r="4.5" fill="#fff" stroke="#000" stroke-width="1.5"/>
        <circle cx="36" cy="22" r="4.5" fill="#fff" stroke="#000" stroke-width="1.5"/>
        <circle cx="24" cy="22" r="1.5" fill="#000"/> <circle cx="36" cy="22" r="1.5" fill="#000"/>
        <path d="M 30 32 L 30 42" stroke="#f43f5e" stroke-width="3" stroke-linecap="round"/></svg>`;
    case 'crow':
      if (skinId === 'night_mecha' || skinId === 'gold_mecha') {
        return `<svg class="w-full h-full" viewBox="0 0 60 60">
          <rect x="14" y="14" width="32" height="32" rx="6" fill="${skin.color}" stroke="#000" stroke-width="2"/>
          <polygon points="26,24 48,28 26,36" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
          <rect x="20" y="20" width="16" height="4" fill="#ef4444" rx="2" stroke="#000" stroke-width="1"/>
          <path d="M 14 14 L 6 6 L 16 10 M 46 14 L 54 6 L 44 10" fill="none" stroke="${skin.secondary}" stroke-width="2.5"/>
        </svg>`;
      } else {
        return `<svg class="w-full h-full" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
          <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
          <path d="M 24 24 Q 38 18 48 30 Q 32 36 24 28 Z" fill="${skinId === 'crowbone' ? '#06b6d4' : '#f59e0b'}" stroke="#000" stroke-width="1.5"/>
          <circle cx="23" cy="26" r="3" fill="#000"/> <circle cx="37" cy="26" r="3" fill="#000"/>
          <path d="M 18 19 L 28 23 M 38 19 L 28 23" stroke="#ef4444" stroke-width="2"/>
        </svg>`;
      }
    case 'surge':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="20" y="10" width="20" height="15" fill="${skin.secondary}" />
        <circle cx="30" cy="28" r="10" fill="${skin.skinColor}"/>
        <path d="M 22 25 L 30 18 L 38 25" fill="none" stroke="#000" stroke-width="2"/>
        <circle cx="26" cy="27" r="2" fill="#000" /> <circle cx="34" cy="27" r="2" fill="#000" />
      </svg>`;
    case 'fang':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <path d="M 16 16 Q 30 10 44 16 L 44 22 L 16 22 Z" fill="#1e40af" stroke="#000" stroke-width="1.5"/>
        <circle cx="24" cy="27" r="3" fill="#000" /> <circle cx="36" cy="27" r="3" fill="#000" />
        <path d="M 20 40 L 40 40 L 35 45 L 25 45 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'kit':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="30" r="14" fill="${skin.skinColor}"/>
        <path d="M 15 15 L 22 8 L 25 15 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <path d="M 45 15 L 38 8 L 35 15 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <circle cx="24" cy="27" r="2.5" fill="#000" /> <circle cx="36" cy="27" r="2.5" fill="#000" />
        <path d="M 27 32 Q 30 35 33 32" fill="none" stroke="#000" stroke-width="1.5"/>
      </svg>`;
      
    // NEW BRAWLERS!
    case 'gale':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <!-- Snow Hat / Cap -->
        <path d="M 14 22 Q 30 2 46 22 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="4" r="4" fill="#fff" stroke="#000" stroke-width="1"/>
        <!-- Fluffy white eyebrows / mustache -->
        <path d="M 18 25 Q 23 21 28 25 M 32 25 Q 37 21 42 25" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
        <path d="M 16 35 Q 30 45 44 35" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="23" cy="29" r="2.5" fill="#000" /> <circle cx="37" cy="29" r="2.5" fill="#000" />
      </svg>`;
    case 'mico':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Big ears -->
        <circle cx="10" cy="28" r="8" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <circle cx="10" cy="28" r="5" fill="${skin.skinColor}"/>
        <circle cx="50" cy="28" r="8" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <circle cx="50" cy="28" r="5" fill="${skin.skinColor}"/>
        <!-- Face and cheeky smile -->
        <circle cx="30" cy="29" r="13" fill="${skin.skinColor}"/>
        <circle cx="23" cy="26" r="3" fill="#000" /> <circle cx="37" cy="26" r="3" fill="#000" />
        <!-- Headphone band / crown -->
        <path d="M 12 20 Q 30 8 48 20" fill="none" stroke="${skin.secondary}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M 22 36 Q 30 42 38 36" fill="none" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
    case 'charlie':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <!-- Chic modern hair bangs -->
        <path d="M 12 24 Q 30 10 48 24 Q 38 15 30 22 Q 22 15 12 24 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <path d="M 12 24 L 8 40 L 14 30 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <path d="M 48 24 L 52 40 L 46 30 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <!-- Makeup eyes -->
        <ellipse cx="23" cy="27" rx="3.5" ry="4.5" fill="#fff" stroke="#ec4899" stroke-width="1.5"/>
        <ellipse cx="37" cy="27" rx="3.5" ry="4.5" fill="#fff" stroke="#ec4899" stroke-width="1.5"/>
        <circle cx="23" cy="27" r="1.5" fill="#000"/> <circle cx="37" cy="27" r="1.5" fill="#000"/>
        <!-- Spider web cheek tattoos -->
        <path d="M 15 34 L 19 36 M 45 34 L 41 36" stroke="#a855f7" stroke-width="1.5"/>
      </svg>`;
    case 'mortis':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 36 Q 30 14 48 36" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="28" r="12" fill="${skin.skinColor}"/>
        <!-- Top Hat -->
        <path d="M 18 20 L 42 20 L 36 6 L 24 6 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <rect x="15" y="17" width="30" height="4" fill="#e11d48" rx="1" stroke="#000" stroke-width="1"/>
        <circle cx="24" cy="27" r="2.5" fill="#000" /> <circle cx="36" cy="27" r="2.5" fill="#000" />
        <path d="M 23 35 Q 30 38 37 35" fill="none" stroke="#000" stroke-width="2" />
      </svg>`;
    case 'piper':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Hair -->
        <circle cx="18" cy="24" r="8" fill="#fef08a" stroke="#000" stroke-width="1"/>
        <circle cx="42" cy="24" r="8" fill="#fef08a" stroke="#000" stroke-width="1"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 15 22 Q 30 8 45 22 Z" fill="#fef08a" stroke="#000" stroke-width="1.5"/>
        <!-- Parasol on the back -->
        <circle cx="48" cy="20" r="7" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <line x1="48" y1="20" x2="48" y2="35" stroke="#4b5563" stroke-width="2"/>
        <circle cx="23" cy="28" r="2.5" fill="#000" /> <circle cx="37" cy="28" r="2.5" fill="#000" />
        <path d="M 24 35 Q 30 40 36 35" fill="none" stroke="#000" stroke-width="1.5" />
      </svg>`;
    case 'dynamike':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <!-- Big white beard -->
        <path d="M 15 32 Q 30 52 45 32 Z" fill="#ffffff" stroke="#000" stroke-width="1.5"/>
        <!-- Miner's Helmet -->
        <path d="M 14 22 Q 30 4 46 22 Z" fill="#facc15" stroke="#000" stroke-width="1.5"/>
        <rect x="25" y="10" width="10" height="6" fill="#ffffff" stroke="#000" stroke-width="1" rx="1"/>
        <!-- Helmet strap/band -->
        <path d="M 14 21 L 46 21" stroke="#ca8a04" stroke-width="3"/>
        <circle cx="24" cy="26" r="2.5" fill="#000" /> <circle cx="36" cy="26" r="2.5" fill="#000" />
        <path d="M 25 31 Q 30 35 35 31" fill="none" stroke="#000" stroke-width="2" />
      </svg>`;
    case 'frank':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Bolt on sides -->
        <rect x="4" y="26" width="6" height="8" fill="#94a3b8" stroke="#000" stroke-width="1.5" rx="1"/>
        <rect x="50" y="26" width="6" height="8" fill="#94a3b8" stroke="#000" stroke-width="1.5" rx="1"/>
        <!-- Head -->
        <rect x="10" y="10" width="40" height="40" rx="4" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="14" y="14" width="32" height="28" rx="2" fill="${skin.skinColor}"/>
        <!-- Big dark unibrow/hair -->
        <path d="M 10 10 L 50 10 L 50 18 L 42 22 L 30 15 L 18 22 L 10 18 Z" fill="#111827" stroke="#000" stroke-width="1"/>
        <!-- Eyes with purple highlight -->
        <circle cx="22" cy="26" r="3.5" fill="#000" /> <circle cx="38" cy="26" r="3.5" fill="#000" />
        <circle cx="22" cy="26" r="1.5" fill="#c084fc" /> <circle cx="38" cy="26" r="1.5" fill="#c084fc" />
        <!-- Stitches -->
        <line x1="30" y1="28" x2="30" y2="38" stroke="#4b5563" stroke-width="2"/>
        <line x1="26" y1="33" x2="34" y2="33" stroke="#4b5563" stroke-width="2"/>
        <!-- Headphones -->
        <path d="M 10 26 Q 30 14 50 26" fill="none" stroke="${skin.secondary}" stroke-width="4.5"/>
      </svg>`;
    case 'poco':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Skull face -->
        <circle cx="30" cy="28" r="13" fill="#f8fafc" stroke="#000" stroke-width="1.5"/>
        <!-- Mariachi Sombrero -->
        <path d="M 6 20 C 6 4, 54 4, 54 20 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <path d="M 6 20 L 54 20" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
        <!-- Skull face patterns (flower eyes) -->
        <circle cx="23" cy="26" r="5" fill="#ef4444" />
        <circle cx="37" cy="26" r="5" fill="#ef4444" />
        <circle cx="23" cy="26" r="2.5" fill="#000" />
        <circle cx="37" cy="26" r="2.5" fill="#000" />
        <!-- Nose cavity -->
        <polygon points="30,30 28,33 32,33" fill="#000"/>
        <!-- Teeth stitches -->
        <line x1="22" y1="36" x2="38" y2="36" stroke="#000" stroke-width="1.5"/>
        <line x1="26" y1="34" x2="26" y2="38" stroke="#000" stroke-width="1.5"/>
        <line x1="30" y1="34" x2="30" y2="38" stroke="#000" stroke-width="1.5"/>
        <line x1="34" y1="34" x2="34" y2="38" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'tara':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Wrapped face -->
        <circle cx="30" cy="28" r="13" fill="${skin.color}"/>
        <!-- Mask bands -->
        <path d="M 18 19 L 42 35 M 18 35 L 42 19" stroke="${skin.secondary}" stroke-width="3"/>
        <!-- Third Eye on forehead -->
        <ellipse cx="30" cy="18" rx="6" ry="4" fill="#fff" stroke="#000" stroke-width="1"/>
        <circle cx="30" cy="18" r="2" fill="#e11d48"/>
        <!-- Normal Eye slot (only one visible, stylized) -->
        <polygon points="20,28 28,26 26,31" fill="#facc15" stroke="#000" stroke-width="1"/>
        <circle cx="24" cy="28" r="1.5" fill="#000"/>
      </svg>`;
    case 'tick':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Spherical Bomb head -->
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Metallic Faceplate -->
        <circle cx="30" cy="30" r="14" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <!-- Cute glowing eyes -->
        <circle cx="23" cy="28" r="3.5" fill="#ef4444" stroke="#000" stroke-width="1"/>
        <circle cx="37" cy="28" r="3.5" fill="#ef4444" stroke="#000" stroke-width="1"/>
        <!-- Windup Key on head -->
        <path d="M 30 8 L 30 2 M 25 2 L 35 2" stroke="${skin.secondary}" stroke-width="3" stroke-linecap="round"/>
        <!-- Mouth lines (robo grin) -->
        <path d="M 22 36 Q 30 42 38 36" fill="none" stroke="#111827" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
    case 'amber':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <!-- Dynamic fire hair -->
        <path d="M 12 24 C 10 10, 24 -2, 30 8 C 36 -2, 50 10, 48 24 C 52 35, 42 42, 30 42 C 18 42, 8 35, 12 24 Z" fill="${skin.secondary}" opacity="0.8" stroke="#000" stroke-width="1"/>
        <path d="M 16 26 C 14 15, 25 4, 30 12 C 35 4, 46 15, 44 26 Z" fill="#facc15" opacity="0.9"/>
        <circle cx="23" cy="28" r="2.5" fill="#000" /> <circle cx="37" cy="28" r="2.5" fill="#000" />
        <path d="M 24 35 Q 30 39 36 35" fill="none" stroke="#000" stroke-width="2" />
      </svg>`;
    case 'bull':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <!-- Big black hair tuft / sideburns -->
        <path d="M 10 24 Q 30 2 50 24" fill="#0f172a" stroke="#000" stroke-width="1.5"/>
        <path d="M 20 12 L 30 4 L 40 12 Z" fill="#0f172a"/>
        <circle cx="23" cy="28" r="3" fill="#000" /> <circle cx="37" cy="28" r="3" fill="#000" />
        <!-- Bull Golden nose ring -->
        <circle cx="30" cy="36" r="4.5" fill="none" stroke="#f59e0b" stroke-width="2.5" />
      </svg>`;
    case 'brock':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <!-- Cool blue cap -->
        <path d="M 14 20 Q 30 6 46 20 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <path d="M 16 20 L 44 20 L 40 24 L 20 24 Z" fill="#1e3a8a"/>
        <!-- Star / Cool shades -->
        <rect x="18" y="25" width="10" height="7" rx="1.5" fill="#0f172a" stroke="#000" stroke-width="1"/>
        <rect x="32" y="25" width="10" height="7" rx="1.5" fill="#0f172a" stroke="#000" stroke-width="1"/>
        <line x1="28" y1="28" x2="32" y2="28" stroke="#000" stroke-width="1.5"/>
        <path d="M 24 37 Q 30 41 36 37" fill="none" stroke="#000" stroke-width="2" />
      </svg>`;
    case 'barley':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Robotic headplate -->
        <circle cx="30" cy="28" r="13" fill="#cbd5e1" stroke="#000" stroke-width="1.5"/>
        <!-- One glowing golden eye -->
        <circle cx="30" cy="24" r="5.5" fill="#fbbf24" stroke="#ca8a04" stroke-width="1.5" />
        <circle cx="30" cy="24" r="2" fill="#fff" />
        <!-- Big gentleman mustache -->
        <path d="M 18 34 Q 30 26 42 34 C 36 38, 24 38, 18 34 Z" fill="#78350f" stroke="#000" stroke-width="1.5"/>
        <!-- Bowtie -->
        <polygon points="24,42 36,42 30,46" fill="#ef4444" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'nita':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="30" r="13" fill="${skin.skinColor}"/>
        <!-- Red Bear cowl hat with ears -->
        <path d="M 12 26 C 10 10, 50 10, 48 26 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="16" cy="12" r="5" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="44" cy="12" r="5" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <!-- Eyes & Nose -->
        <circle cx="23" cy="28" r="3" fill="#000" /> <circle cx="37" cy="28" r="3" fill="#000" />
        <polygon points="28,33 32,33 30,36" fill="#000"/>
        <!-- Tribal paint markings -->
        <path d="M 15 28 L 20 29 M 45 28 L 40 29" stroke="#ef4444" stroke-width="2" />
      </svg>`;
    case 'bo':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="31" r="13" fill="${skin.skinColor}"/>
        <!-- Eagle cowl with beak -->
        <path d="M 12 24 C 12 6, 48 6, 48 24 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <polygon points="27,15 33,15 30,24" fill="#fbbf24" stroke="#000" stroke-width="1.5"/>
        <!-- Feather on cap -->
        <path d="M 40 8 L 46 -2 L 44 6 Z" fill="#ffffff" stroke="#000" stroke-width="1"/>
        <!-- Aviator sunglasses -->
        <polygon points="18,26 29,26 27,31 19,31" fill="#1e293b" />
        <polygon points="31,26 42,26 41,31 33,31" fill="#1e293b" />
        <line x1="28" y1="26" x2="32" y2="26" stroke="#111827" stroke-width="2" />
      </svg>`;
    case 'jessie':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <!-- Red/Orange hair + yellow helmet/cap -->
        <path d="M 14 22 C 14 8, 46 8, 46 22 Z" fill="#fbbf24" stroke="#000" stroke-width="1.5"/>
        <path d="M 10 24 C 10 38, 20 40, 20 28 M 50 24 C 50 38, 40 40, 40 28" fill="#f43f5e" stroke="#000" stroke-width="1"/>
        <circle cx="23" cy="28" r="3" fill="#000" /> <circle cx="37" cy="28" r="3" fill="#000" />
        <!-- Blue Goggles on helmet -->
        <circle cx="24" cy="16" r="5" fill="#38bdf8" stroke="#000" stroke-width="1.5" />
        <circle cx="36" cy="16" r="5" fill="#38bdf8" stroke="#000" stroke-width="1.5" />
        <line x1="29" y1="16" x2="31" y2="16" stroke="#000" stroke-width="2"/>
      </svg>`;
    case 'emz':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Wrapped mummy face -->
        <circle cx="30" cy="28" r="13" fill="#db2777" />
        <!-- Mummy bandage horizontal strips -->
        <line x1="17" y1="22" x2="43" y2="22" stroke="#f1f5f9" stroke-width="2.5" opacity="0.8"/>
        <line x1="17" y1="30" x2="43" y2="30" stroke="#f1f5f9" stroke-width="2.5" opacity="0.8"/>
        <line x1="19" y1="36" x2="41" y2="36" stroke="#f1f5f9" stroke-width="2.5" opacity="0.8"/>
        <!-- Big purple punk locks -->
        <path d="M 12 18 Q -4 14, 10 6 Q 30 -6, 50 6 Q 64 14, 48 18" fill="none" stroke="${skin.color}" stroke-width="5" stroke-linecap="round"/>
        <!-- Makeup eyes -->
        <circle cx="23" cy="27" r="3" fill="#fff" stroke="#000" stroke-width="1" /> <circle cx="23" cy="27" r="1.5" fill="#06b6d4" />
        <circle cx="37" cy="27" r="3" fill="#fff" stroke="#000" stroke-width="1" /> <circle cx="37" cy="27" r="1.5" fill="#06b6d4" />
      </svg>`;
    case 'rico':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Transparent glass head -->
        <circle cx="30" cy="30" r="22" fill="rgba(147,197,253,0.35)" stroke="${skin.color}" stroke-width="2.5"/>
        <!-- Internal eye turret -->
        <rect x="24" y="16" width="12" height="12" rx="2" fill="#1e293b" stroke="#000" stroke-width="1"/>
        <circle cx="30" cy="22" r="3.5" fill="#ef4444" />
        <circle cx="30" cy="22" r="1" fill="#fff" />
        <!-- Bouncy balls loaded inside head -->
        <circle cx="20" cy="38" r="3.5" fill="#ef4444" />
        <circle cx="30" cy="42" r="3.5" fill="#3b82f6" />
        <circle cx="40" cy="38" r="3.5" fill="#10b981" />
      </svg>`;
    case 'darryl':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Barrel Hat -->
        <rect x="14" y="6" width="32" height="34" rx="4" fill="#78350f" stroke="#000" stroke-width="2"/>
        <!-- Steel hoops on barrel -->
        <line x1="14" y1="14" x2="46" y2="14" stroke="#94a3b8" stroke-width="3"/>
        <line x1="14" y1="30" x2="46" y2="30" stroke="#94a3b8" stroke-width="3"/>
        <!-- Center opening with glowing golden robotic eye -->
        <rect x="22" y="18" width="16" height="8" fill="#111827" stroke="#000" stroke-width="1"/>
        <circle cx="30" cy="22" r="3" fill="#fbbf24" />
        <!-- Pirate hat crown on top -->
        <path d="M 20 6 Q 30 -4 40 6 Z" fill="#0f172a" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'gene':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="#f43f5e" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="29" r="13" fill="#ffccd5"/>
        <!-- Purple Genie turban -->
        <path d="M 12 22 Q 30 2 48 22 Z" fill="#c084fc" stroke="#000" stroke-width="1.5"/>
        <ellipse cx="30" cy="14" rx="3.5" ry="5.5" fill="#fbbf24" stroke="#000" stroke-width="1"/>
        <circle cx="30" cy="14" r="1.5" fill="#3b82f6" />
        <!-- Glowing black eyes & mouth -->
        <ellipse cx="23" cy="27" rx="3" ry="2" fill="#000" />
        <ellipse cx="37" cy="27" rx="3" ry="2" fill="#000" />
        <path d="M 22 35 Q 30 42 38 35 Z" fill="#4c1d95" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'stu':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Crash Helmet -->
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Stunt visor and flame star pattern -->
        <path d="M 14 20 Q 30 6 46 20 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <rect x="18" y="22" width="24" height="10" rx="3" fill="#090a0f" stroke="#000" stroke-width="1"/>
        <circle cx="25" cy="27" r="2.5" fill="#38bdf8"/>
        <circle cx="35" cy="27" r="2.5" fill="#38bdf8"/>
        <polygon points="30,12 32,16 36,16 33,18 34,22 30,19 26,22 27,18 24,16 28,16" fill="${skin.skinColor}"/>
      </svg>`;
    case 'colette':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- White wild hair -->
        <path d="M 12 28 Q 16 10 30 8 Q 44 10 48 28 Z" fill="#f8fafc" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="30" r="12" fill="${skin.skinColor}"/>
        <!-- Sharp toothy smile & headband -->
        <circle cx="23" cy="27" r="3" fill="#000" /> <circle cx="37" cy="27" r="3" fill="#000" />
        <path d="M 22 36 Q 30 44 38 36 Z" fill="#fff" stroke="#000" stroke-width="1.5"/>
        <path d="M 14 18 L 46 18" stroke="${skin.secondary}" stroke-width="3"/>
      </svg>`;
    case 'buzz':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Green Dino Lifeguard Hood -->
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Red Lifeguard Visor -->
        <path d="M 12 22 Q 30 10 48 22 L 44 26 L 16 26 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <!-- Dino Snout & Whistle -->
        <ellipse cx="30" cy="34" rx="10" ry="7" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <circle cx="24" cy="22" r="3" fill="#000"/> <circle cx="36" cy="22" r="3" fill="#000"/>
        <rect x="27" y="36" width="6" height="8" rx="1" fill="#ca8a04" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'chester':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Jester Hat with Bells -->
        <path d="M 10 24 L 20 6 L 30 18 L 40 6 L 50 24 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="20" cy="6" r="3.5" fill="#facc15" stroke="#000" stroke-width="1"/>
        <circle cx="40" cy="6" r="3.5" fill="#facc15" stroke="#000" stroke-width="1"/>
        <circle cx="30" cy="30" r="12" fill="${skin.skinColor}"/>
        <!-- Cheeky Jester Wink -->
        <circle cx="23" cy="28" r="3" fill="#000"/>
        <path d="M 33 28 Q 37 25 41 28" stroke="#000" stroke-width="2" fill="none"/>
        <path d="M 23 36 Q 30 42 37 36" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
    case 'cordelius':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Gas mask & purple mushroom hat -->
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Mushroom cap top with spots -->
        <path d="M 10 24 Q 30 2 50 24 Z" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <circle cx="22" cy="14" r="3.5" fill="#e9d5ff"/>
        <circle cx="38" cy="14" r="3.5" fill="#e9d5ff"/>
        <!-- Gas Mask Goggles -->
        <circle cx="22" cy="28" r="5" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="38" cy="28" r="5" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <rect x="25" y="34" width="10" height="8" rx="2" fill="#334155" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'mandy':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Blonde Queen Pigtails & Crown -->
        <circle cx="14" cy="20" r="7" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <circle cx="46" cy="20" r="7" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <circle cx="30" cy="30" r="12" fill="${skin.skinColor}"/>
        <polygon points="22,14 26,6 30,12 34,6 38,14" fill="#fbbf24" stroke="#000" stroke-width="1"/>
        <circle cx="23" cy="28" r="2.5" fill="#000"/> <circle cx="37" cy="28" r="2.5" fill="#000"/>
        <path d="M 25 35 Q 30 38 35 35" stroke="#e11d48" stroke-width="2" fill="none"/>
      </svg>`;
    case 'draco':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Heavy Metal Rocker spikes & band -->
        <path d="M 12 22 L 18 6 L 24 16 L 30 4 L 36 16 L 42 6 L 48 22 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="30" r="12" fill="${skin.skinColor}"/>
        <rect x="18" y="24" width="24" height="6" fill="#090a0f" stroke="#000" stroke-width="1"/>
        <circle cx="24" cy="27" r="1.5" fill="#38bdf8"/> <circle cx="36" cy="27" r="1.5" fill="#38bdf8"/>
        <path d="M 24 36 L 36 36 M 30 33 L 30 39" stroke="#ef4444" stroke-width="2"/>
      </svg>`;
    case 'pearl':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Copper oven head -->
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Oven door / grate face -->
        <rect x="16" y="16" width="28" height="24" rx="4" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <rect x="20" y="20" width="20" height="12" rx="2" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <line x1="22" y1="26" x2="38" y2="26" stroke="#fef08a" stroke-width="2"/>
        <circle cx="24" cy="24" r="2" fill="#000"/> <circle cx="36" cy="24" r="2" fill="#000"/>
      </svg>`;
    case 'clancy':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Lobster claws & eyes on stalk -->
        <path d="M 8 18 Q 2 6 16 12 Z" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <path d="M 52 18 Q 58 6 44 12 Z" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <circle cx="22" cy="18" r="4" fill="#fff" stroke="#000" stroke-width="1"/> <circle cx="22" cy="18" r="2" fill="#000"/>
        <circle cx="38" cy="18" r="4" fill="#fff" stroke="#000" stroke-width="1"/> <circle cx="38" cy="18" r="2" fill="#000"/>
        <rect x="20" y="28" width="20" height="10" rx="3" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'berry':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Unicorn horn & ice cream swirl -->
        <polygon points="26,16 30,2 34,16" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="30" r="12" fill="${skin.skinColor}"/>
        <circle cx="23" cy="28" r="2.5" fill="#000"/> <circle cx="37" cy="28" r="2.5" fill="#000"/>
        <path d="M 23 35 Q 30 42 37 35" fill="none" stroke="#ec4899" stroke-width="2"/>
      </svg>`;
    case 'melodie':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Bright pink K-pop hair & headphones -->
        <path d="M 10 24 C 10 6, 50 6, 50 24 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <rect x="8" y="22" width="6" height="12" rx="2" fill="#000"/>
        <rect x="46" y="22" width="6" height="12" rx="2" fill="#000"/>
        <circle cx="30" cy="31" r="11" fill="${skin.skinColor}"/>
        <circle cx="24" cy="30" r="2.5" fill="#000"/> <circle cx="36" cy="30" r="2.5" fill="#000"/>
        <path d="M 25 36 Q 30 39 35 36" fill="none" stroke="#be185d" stroke-width="2"/>
      </svg>`;
    case 'moe':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Mole nose & goggles -->
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="30" r="13" fill="${skin.skinColor}"/>
        <ellipse cx="30" cy="32" rx="6" ry="4" fill="#f43f5e" stroke="#000" stroke-width="1"/>
        <!-- Golden aviator goggles -->
        <rect x="16" y="18" width="12" height="10" rx="3" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <rect x="32" y="18" width="12" height="10" rx="3" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'willow':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Swamp Witch cowl -->
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 24 C 12 6, 48 6, 48 24 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="31" r="11" fill="${skin.skinColor}"/>
        <circle cx="23" cy="28" r="3" fill="#facc15" stroke="#000" stroke-width="1"/>
        <circle cx="37" cy="28" r="3" fill="#facc15" stroke="#000" stroke-width="1"/>
        <circle cx="23" cy="28" r="1" fill="#000"/> <circle cx="37" cy="28" r="1" fill="#000"/>
      </svg>`;
    case 'otis':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Diver Helmet with ink splatters -->
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="12" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="28" r="8" fill="#0f172a" stroke="#000" stroke-width="1"/>
        <circle cx="30" cy="28" r="3" fill="${skin.secondary}"/>
        <path d="M 10 35 Q 20 50 30 38 Q 40 50 50 35" fill="none" stroke="#e11d48" stroke-width="3"/>
      </svg>`;
    case 'lou':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Ice cream slushie cup head -->
        <rect x="14" y="12" width="32" height="34" rx="6" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 16 12 Q 30 2 44 12 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <!-- Cute robot face -->
        <circle cx="23" cy="28" r="3.5" fill="#fff" stroke="#000" stroke-width="1"/>
        <circle cx="37" cy="28" r="3.5" fill="#fff" stroke="#000" stroke-width="1"/>
        <circle cx="23" cy="28" r="1.5" fill="#000"/> <circle cx="37" cy="28" r="1.5" fill="#000"/>
        <path d="M 23 36 Q 30 42 37 36" stroke="#000" stroke-width="2" fill="none"/>
      </svg>`;
    case 'meg':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Tech goggles & headset -->
        <circle cx="30" cy="30" r="12" fill="${skin.skinColor}"/>
        <rect x="16" y="20" width="28" height="8" rx="2" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <circle cx="23" cy="24" r="2" fill="#fff"/> <circle cx="37" cy="24" r="2" fill="#fff"/>
        <circle cx="23" cy="31" r="2" fill="#000"/> <circle cx="37" cy="31" r="2" fill="#000"/>
      </svg>`;
    case 'max':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <!-- Speedster Helmet -->
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <!-- Golden lightning visor -->
        <path d="M 12 24 Q 30 8 48 24 L 40 34 L 20 34 Z" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <polygon points="30,12 33,20 28,20 31,28" fill="${skin.secondary}"/>
      </svg>`;
    case '8bit':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <rect x="12" y="10" width="36" height="40" rx="6" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="18" y="16" width="24" height="18" rx="3" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <rect x="22" y="21" width="4" height="4" fill="#000"/>
        <rect x="34" y="21" width="4" height="4" fill="#000"/>
        <rect x="25" y="28" width="10" height="2" fill="#000"/>
        <rect x="18" y="38" width="8" height="3" fill="#000"/>
        <rect x="20" y="36" width="4" height="7" fill="#000"/>
        <circle cx="34" cy="38" r="2.5" fill="${skin.secondary}"/>
        <circle cx="40" cy="38" r="2.5" fill="#facc15"/>
        <rect x="42" y="24" width="14" height="8" rx="2" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <rect x="52" y="26" width="6" height="4" fill="#38bdf8"/>
      </svg>`;
    case 'griff':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <rect x="10" y="10" width="40" height="38" rx="5" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="20" y="4" width="20" height="8" rx="2" fill="#facc15" stroke="#000" stroke-width="1.5"/>
        <text x="30" y="10" font-size="6" font-weight="bold" text-anchor="middle" fill="#000">$0.99</text>
        <circle cx="22" cy="24" r="6" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <circle cx="38" cy="24" r="6" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <rect x="20" y="23" width="4" height="2" fill="#000"/>
        <rect x="36" y="23" width="4" height="2" fill="#000"/>
        <rect x="20" y="34" width="20" height="10" fill="#f8fafc" stroke="#000" stroke-width="1.5"/>
        <line x1="22" y1="37" x2="38" y2="37" stroke="#000" stroke-width="1"/>
        <line x1="22" y1="40" x2="38" y2="40" stroke="#000" stroke-width="1"/>
        <circle cx="48" cy="38" r="7" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <text x="48" y="41" font-size="8" font-weight="bold" text-anchor="middle" fill="#fff">$</text>
      </svg>`;
    default:
      return `<svg class="w-full h-full" viewBox="0 0 60 60"><circle cx="30" cy="30" r="22" fill="#94a3b8"/></svg>`;
  }
}

function getUpSVG(id: string, skinId: string, skin: any): string {
  switch (id) {
    case 'shelly':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 24 Q 30 6 48 24 Q 46 42 14 42 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <line x1="15" y1="18" x2="45" y2="40" stroke="#78350f" stroke-width="3"/>
        <rect x="38" y="10" width="8" height="28" fill="#475569" stroke="#000" stroke-width="1.5" transform="rotate(25 38 10)"/>
      </svg>`;
    case 'colt':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 14 26 Q 30 8 46 26 Q 44 40 16 40 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <path d="M 20 32 L 40 32 L 40 48 L 20 48 Z" fill="${skin.color}" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'el_primo':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 16 16 Q 30 6 44 16 L 44 38 Q 30 44 16 38 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <line x1="27" y1="20" x2="33" y2="20" stroke="#fff" stroke-width="2"/>
        <line x1="26" y1="26" x2="34" y2="26" stroke="#fff" stroke-width="2"/>
        <line x1="27" y1="32" x2="33" y2="32" stroke="#fff" stroke-width="2"/>
      </svg>`;
    case 'spike':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="20" cy="20" r="2" fill="#000"/>
        <circle cx="40" cy="22" r="2" fill="#000"/>
        <circle cx="30" cy="35" r="2" fill="#000"/>
        <path d="M 22 10 Q 30 -4 38 10 Z" fill="#ef4444" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'kenji':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="18" r="6" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <rect x="20" y="24" width="20" height="20" fill="#1e293b" rx="2" stroke="#000" stroke-width="1.5"/>
        <line x1="14" y1="18" x2="46" y2="42" stroke="#e2e8f0" stroke-width="3"/>
      </svg>`;
    case 'edgar':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 20 Q 30 6 48 20 Q 48 34 12 34 Z" fill="#111827" stroke="#000" stroke-width="1.5"/>
        <path d="M 10 32 Q 30 46 50 32 Q 40 52 20 52 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'bibi':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="22" r="14" fill="#0f172a" stroke="#000" stroke-width="1.5"/>
        <line x1="12" y1="36" x2="48" y2="36" stroke="#cbd5e1" stroke-width="4"/>
      </svg>`;
    case 'leon':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="15" fill="${skin.secondary}"/>
        <path d="M 28 38 C 28 54, 38 54, 38 42" fill="none" stroke="${skin.color}" stroke-width="6" stroke-linecap="round"/>
      </svg>`;
    case 'crow':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 10 24 L 20 18 L 30 24 L 40 18 L 50 24 L 30 45 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <path d="M 14 28 L 4 36 L 16 38 M 46 28 L 56 36 L 44 38" stroke="${skin.secondary}" stroke-width="2.5" fill="none"/>
      </svg>`;
    case 'surge':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="22" y="16" width="16" height="24" fill="${skin.secondary}" rx="3" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="28" r="4" fill="#38bdf8"/>
      </svg>`;
    case 'fang':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 16 16 Q 30 6 44 16 L 44 32 L 16 32 Z" fill="#1e40af" stroke="#000" stroke-width="1.5"/>
        <rect x="22" y="32" width="16" height="12" fill="${skin.secondary}" rx="2" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'kit':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 15 15 L 22 8 L 25 15 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <path d="M 45 15 L 38 8 L 35 15 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <path d="M 30 38 Q 30 54 42 46" fill="none" stroke="${skin.color}" stroke-width="4" stroke-linecap="round"/>
      </svg>`;
    case 'gale':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 14 22 Q 30 2 46 22 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="4" r="4" fill="#fff" stroke="#000" stroke-width="1"/>
        <rect x="20" y="32" width="20" height="16" fill="#1e3a8a" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'mico':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="10" cy="28" r="8" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <circle cx="50" cy="28" r="8" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <path d="M 12 20 Q 30 8 48 20" fill="none" stroke="${skin.secondary}" stroke-width="3.5"/>
        <path d="M 30 36 Q 30 52 18 48" fill="none" stroke="${skin.color}" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`;
    case 'charlie':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 18 Q 30 6 48 18 Q 48 40 12 40 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="42" r="6" fill="#a855f7" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'mortis':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 18 20 L 42 20 L 36 6 L 24 6 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <path d="M 10 32 Q 30 18 50 32 L 46 52 L 14 52 Z" fill="#4c1d95" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'piper':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 14 20 Q 30 4 46 20 Q 46 38 14 38 Z" fill="#fef08a" stroke="#000" stroke-width="1.5"/>
        <line x1="44" y1="12" x2="44" y2="44" stroke="#4b5563" stroke-width="2.5"/>
        <circle cx="44" cy="12" r="7" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'dynamike':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 14 22 Q 30 4 46 22 Z" fill="#facc15" stroke="#000" stroke-width="1.5"/>
        <rect x="20" y="28" width="20" height="20" fill="#b91c1c" stroke="#000" stroke-width="1.5" rx="3"/>
        <line x1="20" y1="34" x2="40" y2="34" stroke="#facc15" stroke-width="2"/>
        <line x1="20" y1="42" x2="40" y2="42" stroke="#facc15" stroke-width="2"/>
      </svg>`;
    case 'frank':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 16 14 L 44 14 L 44 36 L 16 36 Z" fill="#3b0764" stroke="#000" stroke-width="1.5"/>
        <rect x="22" y="22" width="16" height="24" fill="#475569" stroke="#000" stroke-width="1.5" rx="2"/>
      </svg>`;
    case 'poco':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <ellipse cx="30" cy="22" rx="24" ry="12" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <path d="M 16 34 Q 30 20 44 34 L 38 52 L 22 52 Z" fill="#eab308" stroke="#000" stroke-width="1.5"/>
        <line x1="12" y1="48" x2="48" y2="20" stroke="#78350f" stroke-width="3"/>
      </svg>`;
    case 'gene':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="#f43f5e" stroke="#000" stroke-width="2"/>
        <path d="M 12 22 Q 30 2 48 22 Z" fill="#c084fc" stroke="#000" stroke-width="1.5"/>
        <ellipse cx="30" cy="14" rx="3.5" ry="5.5" fill="#fbbf24" stroke="#000" stroke-width="1"/>
        <circle cx="30" cy="14" r="1.5" fill="#3b82f6"/>
        <ellipse cx="10" cy="28" rx="4" ry="5" fill="#ffccd5" stroke="#000" stroke-width="1"/>
        <ellipse cx="50" cy="28" rx="4" ry="5" fill="#ffccd5" stroke="#000" stroke-width="1"/>
        <path d="M 22 42 Q 30 38 38 42 Q 38 48 30 50 Q 22 48 22 42 Z" fill="#fbbf24" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="40" r="3" fill="#a855f7"/>
      </svg>`;
    case 'stu':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="25" r="15" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <path d="M 18 32 L 42 32 L 46 54 L 14 54 Z" fill="#ef4444" stroke="#000" stroke-width="1.5"/>
        <text x="30" y="48" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">1</text>
      </svg>`;
    case 'tara':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 16 18 Q 30 8 44 18 L 40 40 L 20 40 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'tick':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 30 8 L 30 2 M 25 2 L 35 2" stroke="${skin.secondary}" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    case 'amber':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 16 26 C 14 15, 25 4, 30 12 C 35 4, 46 15, 44 26 Z" fill="#facc15" opacity="0.9"/>
      </svg>`;
    case 'bull':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 10 24 Q 30 2 50 24 Z" fill="#0f172a" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'brock':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 14 20 Q 30 6 46 20 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <rect x="36" y="16" width="10" height="28" fill="#1e293b" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'barley':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 20 16 L 40 16 L 36 6 L 24 6 Z" fill="#1e293b" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'nita':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 26 C 10 10, 50 10, 48 26 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="16" cy="12" r="5" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="44" cy="12" r="5" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'bo':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 24 C 12 6, 48 6, 48 24 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <rect x="22" y="28" width="16" height="20" fill="#78350f" rx="3" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'jessie':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 14 22 C 14 8, 46 8, 46 22 Z" fill="#fbbf24" stroke="#000" stroke-width="1.5"/>
        <circle cx="12" cy="32" r="6" fill="#f43f5e"/> <circle cx="48" cy="32" r="6" fill="#f43f5e"/>
      </svg>`;
    case 'emz':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 18 Q -4 14, 10 6 Q 30 -6, 50 6 Q 64 14, 48 18" fill="none" stroke="${skin.color}" stroke-width="5" stroke-linecap="round"/>
      </svg>`;
    case 'rico':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="rgba(147,197,253,0.35)" stroke="${skin.color}" stroke-width="2.5"/>
        <circle cx="24" cy="32" r="3.5" fill="#ef4444" />
        <circle cx="36" cy="32" r="3.5" fill="#3b82f6" />
      </svg>`;
    case 'darryl':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <rect x="14" y="6" width="32" height="34" rx="4" fill="#78350f" stroke="#000" stroke-width="2"/>
        <line x1="14" y1="14" x2="46" y2="14" stroke="#94a3b8" stroke-width="3"/>
        <line x1="14" y1="30" x2="46" y2="30" stroke="#94a3b8" stroke-width="3"/>
      </svg>`;
    case 'colette':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 28 Q 16 10 30 8 Q 44 10 48 28 Z" fill="#f8fafc" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'buzz':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 22 Q 30 10 48 22 L 44 26 L 16 26 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <path d="M 30 36 Q 30 52 42 46" fill="none" stroke="${skin.color}" stroke-width="5" stroke-linecap="round"/>
      </svg>`;
    case 'chester':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 10 24 L 20 6 L 30 18 L 40 6 L 50 24 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'cordelius':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 10 24 Q 30 2 50 24 Z" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'mandy':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <polygon points="22,14 26,6 30,12 34,6 38,14" fill="#fbbf24" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'draco':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 22 L 18 6 L 24 16 L 30 4 L 36 16 L 42 6 L 48 22 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'pearl':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="24" y="6" width="12" height="10" fill="#475569" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'clancy':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 22 36 Q 30 50 38 36" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'berry':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <polygon points="26,16 30,2 34,16" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'melodie':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 10 24 C 10 6, 50 6, 50 24 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'moe':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 30 38 Q 30 54 18 50" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    case 'willow':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 12 24 C 12 6, 48 6, 48 24 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'otis':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="22" y="32" width="16" height="16" rx="3" fill="#0f172a" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'lou':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <rect x="14" y="12" width="32" height="34" rx="6" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 16 12 Q 30 2 44 12 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'meg':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="20" y="32" width="20" height="14" fill="${skin.secondary}" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'max':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <polygon points="30,12 33,20 28,20 31,28" fill="${skin.secondary}"/>
      </svg>`;
    case '8bit':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <rect x="12" y="10" width="36" height="40" rx="6" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="20" y="16" width="20" height="12" rx="2" fill="#0f172a" stroke="#000" stroke-width="1.5"/>
        <rect x="24" y="20" width="12" height="4" fill="#e2e8f0"/>
        <rect x="22" y="34" width="16" height="8" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <rect x="28" y="36" width="4" height="1.5" fill="#facc15"/>
      </svg>`;
    case 'griff':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <rect x="10" y="10" width="40" height="38" rx="5" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="20" y="4" width="20" height="8" rx="2" fill="#facc15" stroke="#000" stroke-width="1.5"/>
        <line x1="10" y1="28" x2="50" y2="28" stroke="#000" stroke-width="2"/>
        <circle cx="53" cy="28" r="4" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    default:
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 14 22 Q 30 6 46 22 Q 44 42 16 42 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
  }
}

function getRightSVG(id: string, skinId: string, skin: any): string {
  switch (id) {
    case 'shelly':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <path d="M 12 25 Q 30 5 48 22" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="26" cy="27" r="3" fill="#000"/><circle cx="38" cy="27" r="3" fill="#000"/>
        <rect x="34" y="32" width="22" height="7" fill="#475569" stroke="#000" stroke-width="1.5" rx="1.5"/>
      </svg>`;
    case 'colt':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <path d="M 14 26 Q 32 8 46 22 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/>
        <rect x="36" y="24" width="16" height="6" fill="#94a3b8" rx="1" stroke="#000" stroke-width="1"/>
        <rect x="38" y="34" width="16" height="6" fill="#94a3b8" rx="1" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'el_primo':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <path d="M 16 30 Q 30 44 44 28 Q 42 18 30 22 Q 18 18 16 30 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <ellipse cx="25" cy="26" rx="4" ry="5" fill="#fff" stroke="${skin.secondary}" stroke-width="1.5"/>
        <ellipse cx="37" cy="26" rx="4" ry="5" fill="#fff" stroke="${skin.secondary}" stroke-width="1.5"/>
        <circle cx="26" cy="26" r="1.5" fill="#000"/><circle cx="38" cy="26" r="1.5" fill="#000"/>
        <circle cx="48" cy="32" r="7" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'spike':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="25" cy="27" r="4" fill="${skin.skinColor}"/><circle cx="37" cy="27" r="4" fill="${skin.skinColor}"/>
        <ellipse cx="32" cy="38" rx="5" ry="6" fill="${skin.skinColor}"/>
        <path d="M 22 10 Q 30 -4 38 10 Z" fill="#ef4444" stroke="#000" stroke-width="1.5"/>
        <circle cx="48" cy="32" r="6" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'kenji':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <rect x="18" y="14" width="24" height="6" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="17" r="2.5" fill="#ef4444"/>
        <circle cx="25" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/>
        <line x1="30" y1="32" x2="56" y2="28" stroke="#e2e8f0" stroke-width="3"/>
      </svg>`;
    case 'edgar':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 12 30 Q 30 10 48 28 C 44 14, 16 14, 12 30 Z" fill="#111827" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/>
        <path d="M 30 34 C 40 32, 52 44, 58 34 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'bibi':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.skinColor}"/>
        <path d="M 14 18 Q 30 8 46 18" fill="none" stroke="#000" stroke-width="4"/>
        <circle cx="25" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/>
        <rect x="30" y="16" width="24" height="6" fill="#cbd5e1" stroke="#000" stroke-width="1.5" rx="2" transform="rotate(20 30 16)"/>
      </svg>`;
    case 'leon':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="14" fill="${skin.secondary}"/>
        <circle cx="25" cy="24" r="3.5" fill="#fff" stroke="#000" stroke-width="1"/><circle cx="37" cy="24" r="3.5" fill="#fff" stroke="#000" stroke-width="1"/>
        <circle cx="26" cy="24" r="1.5" fill="#000"/><circle cx="38" cy="24" r="1.5" fill="#000"/>
        <circle cx="48" cy="32" r="6" fill="#f43f5e" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'crow':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <polygon points="32,22 54,28 32,34" fill="${skinId === 'crowbone' ? '#06b6d4' : '#f59e0b'}" stroke="#000" stroke-width="1.5"/>
        <circle cx="26" cy="24" r="3" fill="#000"/><circle cx="38" cy="24" r="3" fill="#000"/>
        <polygon points="42,34 54,32 46,40" fill="#22c55e" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'surge':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="22" y="16" width="16" height="24" fill="${skin.secondary}" rx="3" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="28" r="4" fill="#38bdf8"/>
        <rect x="36" y="28" width="18" height="10" fill="${skin.secondary}" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'fang':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 16 16 Q 30 6 44 16 L 44 32 L 16 32 Z" fill="#1e40af" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/>
        <rect x="38" y="32" width="18" height="8" fill="${skin.secondary}" rx="2" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'kit':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <circle cx="25" cy="27" r="2.5" fill="#000"/><circle cx="37" cy="27" r="2.5" fill="#000"/>
        <path d="M 12 36 Q 6 48 20 44" fill="none" stroke="${skin.color}" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`;
    case 'gale':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 14 22 Q 30 2 46 22 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="27" r="2.5" fill="#000"/><circle cx="37" cy="27" r="2.5" fill="#000"/>
        <rect x="36" y="30" width="20" height="9" fill="#1e3a8a" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'mico':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <circle cx="25" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/>
        <line x1="30" y1="32" x2="52" y2="28" stroke="#ca8a04" stroke-width="3"/>
      </svg>`;
    case 'charlie':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 12 24 Q 30 10 46 22 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1"/>
        <circle cx="25" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/>
        <circle cx="48" cy="32" r="6" fill="#a855f7" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'mortis':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 18 20 L 42 20 L 36 6 L 24 6 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="27" r="2.5" fill="#000"/><circle cx="37" cy="27" r="2.5" fill="#000"/>
        <polygon points="36,18 54,12 48,32" fill="#94a3b8" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'piper':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 14 20 Q 30 4 46 20 Z" fill="#fef08a" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="27" r="2.5" fill="#000"/><circle cx="37" cy="27" r="2.5" fill="#000"/>
        <line x1="30" y1="32" x2="56" y2="32" stroke="#4b5563" stroke-width="3"/>
      </svg>`;
    case 'dynamike':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 14 22 Q 30 4 46 22 Z" fill="#facc15" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="27" r="2.5" fill="#000"/><circle cx="37" cy="27" r="2.5" fill="#000"/>
        <rect x="38" y="30" width="18" height="8" fill="#b91c1c" rx="2" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'frank':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="18" y="14" width="28" height="28" rx="2" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="26" r="3.5" fill="#000"/><circle cx="37" cy="26" r="3.5" fill="#000"/>
        <rect x="38" y="18" width="18" height="24" fill="#475569" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'poco':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="#f8fafc" stroke="#000" stroke-width="1.5"/>
        <ellipse cx="30" cy="18" rx="24" ry="10" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="26" r="3.5" fill="#ef4444"/><circle cx="37" cy="26" r="3.5" fill="#ef4444"/>
        <line x1="26" y1="36" x2="54" y2="24" stroke="#78350f" stroke-width="3.5"/>
      </svg>`;
    case 'tara':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.color}"/>
        <rect x="38" y="26" width="14" height="10" fill="#facc15" stroke="#000" stroke-width="1" transform="rotate(15 38 26)"/>
      </svg>`;
    case 'tick':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="30" r="13" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="28" r="3" fill="#ef4444"/><circle cx="37" cy="28" r="3" fill="#ef4444"/>
        <rect x="36" y="28" width="18" height="9" fill="${skin.color}" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'amber':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <circle cx="25" cy="27" r="2.5" fill="#000"/><circle cx="37" cy="27" r="2.5" fill="#000"/>
        <path d="M 48 18 C 44 12, 54 8, 52 22 Z" fill="#ef4444"/>
      </svg>`;
    case 'bull':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 10 24 Q 30 2 50 24 Z" fill="#0f172a" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/>
        <rect x="36" y="32" width="20" height="8" fill="#1e293b" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'brock':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 14 20 Q 30 6 46 20 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <rect x="28" y="16" width="26" height="12" fill="#1e293b" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'barley':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="#cbd5e1" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="24" r="4.5" fill="#fbbf24" stroke="#ca8a04" stroke-width="1.5"/>
        <rect x="40" y="28" width="10" height="14" fill="#0284c7" rx="2" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'nita':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="30" r="13" fill="${skin.skinColor}"/>
        <path d="M 12 26 C 10 10, 50 10, 48 24 Z" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="28" r="3" fill="#000"/><circle cx="37" cy="28" r="3" fill="#000"/>
        <circle cx="48" cy="32" r="7" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'bo':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="31" r="13" fill="${skin.skinColor}"/>
        <path d="M 12 24 C 12 6, 48 10, 48 24 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
        <path d="M 42 16 Q 52 30 42 44" fill="none" stroke="#78350f" stroke-width="2.5"/>
      </svg>`;
    case 'jessie':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <path d="M 14 22 C 14 8, 46 8, 46 22 Z" fill="#fbbf24" stroke="#000" stroke-width="1.5"/>
        <circle cx="25" cy="28" r="3" fill="#000"/><circle cx="37" cy="28" r="3" fill="#000"/>
        <rect x="38" y="30" width="18" height="7" fill="#0284c7" rx="1.5" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'emz':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="#db2777"/>
        <circle cx="25" cy="27" r="3" fill="#fff"/><circle cx="37" cy="27" r="3" fill="#fff"/>
        <rect x="38" y="28" width="12" height="14" fill="#db2777" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'rico':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="rgba(147,197,253,0.35)" stroke="${skin.color}" stroke-width="2.5"/>
        <circle cx="25" cy="30" r="3.5" fill="#ef4444"/><circle cx="37" cy="30" r="3.5" fill="#3b82f6"/>
        <rect x="38" y="30" width="18" height="7" fill="#475569" rx="1.5" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'darryl':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <rect x="14" y="6" width="32" height="34" rx="4" fill="#78350f" stroke="#000" stroke-width="2"/>
        <line x1="14" y1="14" x2="46" y2="14" stroke="#94a3b8" stroke-width="3"/>
        <line x1="14" y1="30" x2="46" y2="30" stroke="#94a3b8" stroke-width="3"/>
        <rect x="38" y="30" width="18" height="8" fill="#475569" rx="1.5" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'gene':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="#f43f5e" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="29" r="13" fill="#ffccd5"/>
        <path d="M 12 22 Q 30 2 48 22 Z" fill="#c084fc" stroke="#000" stroke-width="1.5"/>
        <ellipse cx="48" cy="34" rx="7" ry="5" fill="#fbbf24" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'stu':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="25" r="15" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <circle cx="30" cy="25" r="4" fill="#38bdf8"/>
        <rect x="36" y="30" width="18" height="8" fill="#ef4444" rx="2" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'colette':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <circle cx="25" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/>
        <rect x="38" y="30" width="16" height="12" fill="#be185d" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'buzz':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <circle cx="25" cy="24" r="3" fill="#000"/><circle cx="37" cy="24" r="3" fill="#000"/>
        <circle cx="48" cy="32" r="7" fill="#ef4444" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'chester':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <circle cx="25" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/>
        <rect x="38" y="30" width="14" height="12" fill="#facc15" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'cordelius':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 10 24 Q 30 2 50 24 Z" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <rect x="36" y="32" width="18" height="8" fill="#334155" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'mandy':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <line x1="36" y1="16" x2="54" y2="44" stroke="#ef4444" stroke-width="3"/>
      </svg>`;
    case 'draco':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <polygon points="36,32 56,28 44,38" fill="#dc2626" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'pearl':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="18" y="14" width="28" height="28" rx="4" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <rect x="38" y="26" width="16" height="12" fill="#475569" rx="2" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'clancy':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 36 24 Q 52 18 48 34 Z" fill="${skin.color}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case 'berry':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="30" r="12" fill="${skin.skinColor}"/>
        <circle cx="25" cy="28" r="2.5" fill="#000"/><circle cx="37" cy="28" r="2.5" fill="#000"/>
      </svg>`;
    case 'melodie':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="31" r="11" fill="${skin.skinColor}"/>
        <circle cx="25" cy="30" r="2.5" fill="#000"/><circle cx="37" cy="30" r="2.5" fill="#000"/>
      </svg>`;
    case 'moe':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="30" r="13" fill="${skin.skinColor}"/>
        <circle cx="25" cy="28" r="2.5" fill="#000"/><circle cx="37" cy="28" r="2.5" fill="#000"/>
      </svg>`;
    case 'willow':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="31" r="11" fill="${skin.skinColor}"/>
        <circle cx="48" cy="36" r="5" fill="#22c55e" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'otis':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="12" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <rect x="38" y="32" width="16" height="8" fill="#e11d48" rx="2" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'lou':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <rect x="14" y="12" width="32" height="34" rx="6" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="25" cy="28" r="3.5" fill="#fff" stroke="#000" stroke-width="1"/><circle cx="37" cy="28" r="3.5" fill="#fff" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'meg':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="30" r="12" fill="${skin.skinColor}"/>
        <rect x="38" y="32" width="16" height="6" fill="#0f172a" rx="1" stroke="#000" stroke-width="1"/>
      </svg>`;
    case 'max':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <path d="M 14 24 Q 30 8 48 24 L 42 34 L 22 34 Z" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    case '8bit':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <path d="M 16 10 L 40 10 L 46 22 L 40 50 L 16 50 Z" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <polygon points="32,16 42,22 38,32 30,32" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <rect x="34" y="36" width="4" height="4" fill="${skin.secondary}"/>
        <rect x="36" y="24" width="18" height="8" rx="2" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
        <rect x="50" y="26" width="6" height="4" fill="#38bdf8"/>
      </svg>`;
    case 'griff':
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <rect x="12" y="10" width="32" height="38" rx="5" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <rect x="18" y="4" width="16" height="8" rx="2" fill="#facc15" stroke="#000" stroke-width="1.5"/>
        <circle cx="36" cy="24" r="6" fill="${skin.skinColor}" stroke="#000" stroke-width="1.5"/>
        <rect x="34" y="23" width="4" height="2" fill="#000"/>
        <rect x="32" y="34" width="12" height="8" fill="#f8fafc" stroke="#000" stroke-width="1.5"/>
        <rect x="42" y="22" width="12" height="6" fill="${skin.secondary}" stroke="#000" stroke-width="1.5"/>
      </svg>`;
    default:
      return `<svg class="w-full h-full" viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="22" fill="${skin.color}" stroke="#000" stroke-width="2"/>
        <circle cx="30" cy="28" r="13" fill="${skin.skinColor}"/>
        <circle cx="25" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/>
        <rect x="36" y="32" width="16" height="6" fill="${skin.color}" stroke="#000" stroke-width="1"/>
      </svg>`;
  }
}
