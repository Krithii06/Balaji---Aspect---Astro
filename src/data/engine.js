// ═══════════════════════════════════════════════════════════════
// NADI ASTROLOGY CORE ENGINE
// ═══════════════════════════════════════════════════════════════

export const RASHIS = [
  { num:1, name:'Mesha',    tamil:'மேஷம்',    english:'Aries',       lord:'Kuja',   element:'Fire',  direction:'East',  gender:'M', nature:'Chara',  dikbalaFor:['Kuja'] },
  { num:2, name:'Vrishaba', tamil:'ரிஷபம்',   english:'Taurus',      lord:'Sukra',  element:'Earth', direction:'South', gender:'F', nature:'Sthira', dikbalaFor:[] },
  { num:3, name:'Mithuna',  tamil:'மிதுனம்',  english:'Gemini',      lord:'Budha',  element:'Air',   direction:'West',  gender:'M', nature:'Ubhaya', dikbalaFor:[] },
  { num:4, name:'Kataka',   tamil:'கடகம்',    english:'Cancer',      lord:'Chandra',element:'Water', direction:'North', gender:'F', nature:'Chara',  dikbalaFor:['Guru'] },
  { num:5, name:'Simha',    tamil:'சிம்மம்',  english:'Leo',         lord:'Surya',  element:'Fire',  direction:'East',  gender:'M', nature:'Sthira', dikbalaFor:[] },
  { num:6, name:'Kanya',    tamil:'கன்னி',    english:'Virgo',       lord:'Budha',  element:'Earth', direction:'South', gender:'F', nature:'Ubhaya', dikbalaFor:['Budha','Sukra'] },
  { num:7, name:'Thula',    tamil:'துலாம்',   english:'Libra',       lord:'Sukra',  element:'Air',   direction:'West',  gender:'M', nature:'Chara',  dikbalaFor:['Sani'] },
  { num:8, name:'Vrischika',tamil:'விருச்சிகம்',english:'Scorpio',   lord:'Kuja',   element:'Water', direction:'North', gender:'F', nature:'Sthira', dikbalaFor:[] },
  { num:9, name:'Dhanus',   tamil:'தனுசு',    english:'Sagittarius', lord:'Guru',   element:'Fire',  direction:'East',  gender:'M', nature:'Ubhaya', dikbalaFor:[] },
  { num:10,name:'Makara',   tamil:'மகரம்',    english:'Capricorn',   lord:'Sani',   element:'Earth', direction:'South', gender:'F', nature:'Chara',  dikbalaFor:['Kuja'] },
  { num:11,name:'Kumbha',   tamil:'கும்பம்',  english:'Aquarius',    lord:'Sani',   element:'Air',   direction:'West',  gender:'M', nature:'Sthira', dikbalaFor:[] },
  { num:12,name:'Meena',    tamil:'மீனம்',    english:'Pisces',      lord:'Guru',   element:'Water', direction:'North', gender:'F', nature:'Ubhaya', dikbalaFor:['Sukra'] },
];

// Dikbala: planets get directional strength in specific houses
// Surya+Kuja=10th, Guru+Budha=1st, Chandra+Sukra=4th, Sani=7th
export const DIKBALA_HOUSE = { Surya:10, Kuja:10, Guru:1, Budha:1, Chandra:4, Sukra:4, Sani:7 };

export const PLANETS = [
  { id:'Surya',  tamil:'சூரியன்',  english:'Sun',     symbol:'☉', dasa:6,  exalt:'Mesha',    debil:'Thula',    own:['Simha'],              navamsaExalt:'Mesha',    element:'Fire',  gender:'M', karaka:'Father, Authority, Soul', bodyPart:'Right Eye, Bone, Heart', disease:'Fever, Eye, Headache', profession:'Govt, Politics, Medicine, Gold' },
  { id:'Chandra',tamil:'சந்திரன்', english:'Moon',    symbol:'☽', dasa:10, exalt:'Vrishaba', debil:'Vrischika',own:['Kataka'],             navamsaExalt:'Vrishaba', element:'Water', gender:'F', karaka:'Mother, Mind, Emotions',  bodyPart:'Left Eye, Chest, Blood', disease:'Cold, Mental, Skin', profession:'Farming, Nursing, Travel, Cook' },
  { id:'Kuja',   tamil:'செவ்வாய்', english:'Mars',    symbol:'♂', dasa:7,  exalt:'Makara',   debil:'Kataka',   own:['Mesha','Vrischika'],  navamsaExalt:'Makara',   element:'Fire',  gender:'M', karaka:'Brother, Energy, Courage', bodyPart:'Blood, Muscles, Bone Marrow', disease:'Accidents, BP, Wounds', profession:'Military, Police, Engineer, Sports' },
  { id:'Budha',  tamil:'புதன்',    english:'Mercury', symbol:'☿', dasa:17, exalt:'Kanya',    debil:'Meena',    own:['Mithuna','Kanya'],    navamsaExalt:'Kanya',    element:'Air',   gender:'N', karaka:'Intelligence, Communication', bodyPart:'Nerves, Skin, Hands', disease:'Skin, Intestinal, Nerves', profession:'Teacher, Writer, Lawyer, IT' },
  { id:'Guru',   tamil:'குரு',     english:'Jupiter', symbol:'♃', dasa:16, exalt:'Kataka',   debil:'Makara',   own:['Dhanus','Meena'],     navamsaExalt:'Kataka',   element:'Ether', gender:'M', karaka:'Wisdom, Fortune, Children', bodyPart:'Liver, Thighs, Fatty tissue', disease:'Liver, Jaundice, Obesity', profession:'Judge, Lawyer, Priest, Banker' },
  { id:'Sukra',  tamil:'சுக்கிரன்',english:'Venus',   symbol:'♀', dasa:20, exalt:'Meena',    debil:'Kanya',    own:['Vrishaba','Thula'],   navamsaExalt:'Meena',    element:'Water', gender:'F', karaka:'Wife, Beauty, Luxury',      bodyPart:'Reproductive, Face, Kidneys', disease:'Venereal, Diabetes, Kidney', profession:'Arts, Cinema, Finance, Luxury' },
  { id:'Sani',   tamil:'சனி',      english:'Saturn',  symbol:'♄', dasa:19, exalt:'Thula',    debil:'Mesha',    own:['Makara','Kumbha'],    navamsaExalt:'Thula',    element:'Air',   gender:'M', karaka:'Karma, Discipline, Longevity',bodyPart:'Knees, Teeth, Joints', disease:'Arthritis, Rheumatism, Asthma', profession:'Service, Mining, Labour, Law' },
  { id:'Rahu',   tamil:'ராகு',     english:'Rahu',    symbol:'☊', dasa:18, exalt:'Vrishaba', debil:'Vrischika',own:['Kumbha'],             navamsaExalt:'Mithuna',  element:'Air',   gender:'M', karaka:'Foreign, Illusion, Sudden Change',bodyPart:'Head, Intestines', disease:'Cataract, Leprosy, Poison', profession:'Foreign Trade, CBI, Chemical' },
  { id:'Ketu',   tamil:'கேது',     english:'Ketu',    symbol:'☋', dasa:7,  exalt:'Vrischika',debil:'Vrishaba', own:['Vrischika'],          navamsaExalt:'Dhanus',   element:'Fire',  gender:'M', karaka:'Moksha, Spirituality, Past Life',bodyPart:'Nails, Nerves, Feet', disease:'Cancer, Wounds, Piles', profession:'Astrologer, Doctor, Priest, Healer' },
];

export const DASA_YEARS = { Surya:6, Chandra:10, Kuja:7, Budha:17, Guru:16, Sukra:20, Sani:19, Rahu:18, Ketu:7 };
export const DASA_ORDER = ['Ketu','Sukra','Surya','Chandra','Kuja','Rahu','Guru','Sani','Budha'];

export const BIRTH_STARS = [
  'Aswini','Bharani','Krittika','Rohini','Mrigasira','Aridra','Punarvasu','Pushya','Aslesha',
  'Makha','Pubha','Uttara','Hasta','Chitta','Swathi','Vishaka','Anuradha','Jyesta',
  'Moola','Poorvashada','Utharashada','Sravana','Dhanishta','Sathabisha','Poorvabhadra','Uttarabhadra','Revathi'
];

// ═══════════════════════════════════════════════════════════════
// ASPECT RULES
// Jupiter: 5,7,9 (trinal + opposite + sextile from its position)
// Mars: 4,7,8
// Moon: 7
// Saturn: 3,7,10
// Sun: 7 | Mercury: 7 | Venus: 7
// Rahu/Ketu: 5,7,9
// ═══════════════════════════════════════════════════════════════
export const PLANET_ASPECTS = {
  Surya:[7], Chandra:[7], Kuja:[4,7,8], Budha:[7], Guru:[5,7,9],
  Sukra:[7], Sani:[3,7,10], Rahu:[5,7,9], Ketu:[5,7,9]
};

export const aspectsHouse = (fromHouse, toHouse, planet) => {
  if (!fromHouse || !toHouse) return false;
  const aspects = PLANET_ASPECTS[planet] || [7];
  return aspects.some(a => ((Number(fromHouse) + a - 2) % 12) + 1 === Number(toHouse));
};

export const aspectsEachOther = (h1, h2, p1, p2) => {
  return aspectsHouse(h1, h2, p1) || aspectsHouse(h2, h1, p2) || Number(h1) === Number(h2);
};

// ═══════════════════════════════════════════════════════════════
// PLANET DIGNITY
// ═══════════════════════════════════════════════════════════════
export const getRashiOfHouse = (house, ascendant) => {
  const ascIdx = RASHIS.findIndex(r => r.name === ascendant);
  if (ascIdx === -1) return null;
  return RASHIS[(ascIdx + Number(house) - 1) % 12];
};

export const getPlanetDignity = (planetId, house, ascendant, vargottamaList, retrogradeList, combustList) => {
  const planet = PLANETS.find(p => p.id === planetId);
  if (!planet || !house || !ascendant) return null;
  const rashi = getRashiOfHouse(house, ascendant);
  if (!rashi) return null;
  const isExalted = planet.exalt === rashi.name;
  const isDebilitated = planet.debil === rashi.name;
  const isOwnSign = planet.own.includes(rashi.name);
  const dikbalaHouse = DIKBALA_HOUSE[planetId];
  const hasDikbala = dikbalaHouse === Number(house);
  const isVargottama = (vargottamaList || []).includes(planetId);
  const isRetrograde = (retrogradeList || []).includes(planetId);
  const isCombust = (combustList || []).includes(planetId);

  // Star rating 1-5
  let stars = 1;
  if (isExalted) stars = 4;
  else if (isOwnSign) stars = 3;
  else if (isDebilitated) stars = 1;
  else stars = 2;
  if (isVargottama && (isExalted || isOwnSign)) stars = 5;
  else if (isVargottama) stars += 1;
  if (hasDikbala && (isExalted || isOwnSign)) stars = 5;
  else if (hasDikbala) stars = Math.min(stars + 1, 5);
  if (isRetrograde || isCombust) stars = Math.max(stars - 1, 1);
  stars = Math.min(stars, 5);

  let statusLabel = 'Normal';
  let statusColor = 'var(--text3)';
  if (isExalted && isVargottama && hasDikbala) { statusLabel = 'Exalted + Vargottama + Dikbala'; statusColor = '#FFD700'; }
  else if (isExalted && isVargottama) { statusLabel = 'Exalted + Vargottama'; statusColor = '#FFD700'; }
  else if (isExalted && hasDikbala) { statusLabel = 'Exalted + Dikbala'; statusColor = '#FFD700'; }
  else if (isExalted) { statusLabel = 'Exalted'; statusColor = 'var(--green)'; }
  else if (isOwnSign && isVargottama) { statusLabel = 'Own + Vargottama'; statusColor = '#40C8FF'; }
  else if (isOwnSign) { statusLabel = 'Own Sign'; statusColor = '#40C8FF'; }
  else if (isVargottama) { statusLabel = 'Vargottama'; statusColor = '#E8D040'; }
  else if (hasDikbala) { statusLabel = 'Dikbala'; statusColor = '#9D6FE0'; }
  else if (isDebilitated && isRetrograde) { statusLabel = 'Neecha Bhanga (Debil+Retro)'; statusColor = '#FF8C42'; }
  else if (isDebilitated) { statusLabel = 'Debilitated'; statusColor = 'var(--red)'; }
  else if (isRetrograde) { statusLabel = 'Retrograde'; statusColor = '#FF8C42'; }
  else if (isCombust) { statusLabel = 'Combust'; statusColor = 'var(--red)'; }

  return { rashi, isExalted, isDebilitated, isOwnSign, hasDikbala, isVargottama, isRetrograde, isCombust, stars, statusLabel, statusColor };
};

// ═══════════════════════════════════════════════════════════════
// THIKA BALAM
// ═══════════════════════════════════════════════════════════════
export const getThikaBalam = (planets, vargottamaList, ascendant, dignity) => {
  const results = [];
  const p = planets;
  const isVarg = (pid) => (vargottamaList || []).includes(pid);
  const isExalted = (pid) => dignity[pid]?.isExalted;
  const getDig = (pid) => dignity[pid];

  const check = (condition, planet, house, rule, explanation) => {
    if (!condition) return;
    const varg = isVarg(planet);
    const exalt = isExalted(planet);
    const stars = exalt && varg ? 5 : exalt || varg ? 5 : 4;
    results.push({ planet, house, rule, explanation, stars, varg, exalt });
  };

  check(Number(p.Budha) === 1, 'Budha', 1, 'Mercury in Lagna', 'Exceptional intelligence, eloquence, sharp intellect. Wins in debates and education.');
  check(Number(p.Guru) === 1, 'Guru', 1, 'Jupiter in Lagna', 'Noble character, wisdom, respected in society. Great teacher/guide qualities.');
  check(Number(p.Surya) === 1, 'Surya', 1, 'Sun in Lagna', 'Powerful personality, authority, self-confidence. Sun in 1st = Dikbala + leadership.');
  check(Number(p.Kuja) === 10 && Number(p.Surya) === 10, 'Kuja', 10, 'Mars + Sun in 10th', 'Career in authority, government or defence. Extremely powerful 10th house. Fame and power.');
  check(Number(p.Kuja) === 10 && Number(p.Surya) !== 10, 'Kuja', 10, 'Mars in 10th House', 'Strong career drive. Ambition and success in profession. Leadership in career.');
  check(Number(p.Surya) === 10 && Number(p.Kuja) !== 10, 'Surya', 10, 'Sun in 10th House', 'Government career, fame, authority. Father of high status.');
  check(Number(p.Chandra) === 4, 'Chandra', 4, 'Moon in 4th House', 'Dikbala position. Domestic happiness, excellent mother bond, property, vehicles.');
  check(Number(p.Sukra) === 4, 'Sukra', 4, 'Venus in 4th House', 'Dikbala position. Luxury at home, beautiful family, artistic home environment.');
  check(Number(p.Sani) === 7, 'Sani', 7, 'Saturn in 7th House', 'Dikbala position. Discipline in marriage, hard-working spouse, late but stable marriage.');

  // Lagna lord exalted
  const lagnaRashi = RASHIS.find(r => r.name === ascendant);
  if (lagnaRashi) {
    const lagnaLord = lagnaRashi.lord;
    if (isExalted(lagnaLord)) {
      const stars = isVarg(lagnaLord) ? 5 : 5;
      results.push({ planet: lagnaLord, house: p[lagnaLord], rule: 'Lagna Lord Exalted', explanation: 'Most powerful yoga! Destiny is strong, freewill works, native succeeds in all endeavours. Life purpose is clear and supported by the universe.', stars, varg: isVarg(lagnaLord), exalt: true, isLagnaLord: true });
    }
  }

  // Sun Mercury Guru in Lagna
  const lagnaGroup = ['Surya','Budha','Guru'].filter(pid => Number(p[pid]) === 1);
  if (lagnaGroup.length >= 2) {
    results.push({ planet: 'Multiple', house: 1, rule: `${lagnaGroup.join('+')} in Lagna`, explanation: `${lagnaGroup.join(', ')} in Lagna = Supreme power combination! Wisdom (Guru) + Intelligence (Budha/Surya) = Unstoppable mind. Native is a master in education and leadership.`, stars: 5, varg: false, exalt: false, isSpecial: true });
  }

  return results;
};

// ═══════════════════════════════════════════════════════════════
// YOGAS
// ═══════════════════════════════════════════════════════════════
export const analyzeYogas = (planets, ascendant, vargottamaList, dignity) => {
  const yogas = [];
  const p = planets;
  const isVarg = (pid) => (vargottamaList || []).includes(pid);
  const isExalt = (pid) => dignity[pid]?.isExalted;
  const stars = (pid1, pid2) => {
    let s = 3;
    if (isExalt(pid1) || isExalt(pid2)) s++;
    if (isVarg(pid1) || isVarg(pid2)) s++;
    return Math.min(s, 5);
  };

  // Gaja Kesari
  if (p.Guru && p.Chandra && aspectsEachOther(p.Guru, p.Chandra, 'Guru', 'Chandra')) {
    yogas.push({ name:'Gaja Kesari Yoga', tamil:'கஜகேசரி யோகம்', type:'positive',
      stars: stars('Guru','Chandra'),
      desc:'Jupiter and Moon in conjunction/mutual aspect → Intelligence, wealth, fame, respected like a lion-elephant. Good memory, eloquence, and lifelong prosperity.',
      detail: isExalt('Guru') ? 'Jupiter is Exalted — Extremely powerful Gaja Kesari!' : ''
    });
  }

  // Guru Mangal
  if (p.Guru && p.Kuja && aspectsEachOther(p.Guru, p.Kuja, 'Guru', 'Kuja')) {
    yogas.push({ name:'Guru Mangal Yoga', tamil:'குரு மங்கள யோகம்', type:'positive',
      stars: stars('Guru','Kuja'),
      desc:'Jupiter and Mars in conjunction/mutual aspect → Strongest Body yoga! Immense physical strength combined with wisdom. Courage + righteousness. Excellent for sports, defence, leadership.',
      detail: isExalt('Kuja') ? 'Mars is Exalted — Peak physical strength and warrior energy!' : ''
    });
  }

  // Chandra Mangal
  if (p.Chandra && p.Kuja && aspectsEachOther(p.Chandra, p.Kuja, 'Chandra', 'Kuja')) {
    yogas.push({ name:'Chandra Mangal Yoga', tamil:'சந்திர மங்கள யோகம்', type:'positive',
      stars: stars('Chandra','Kuja'),
      desc:'Moon and Mars in conjunction/mutual aspect → Hardworker yoga! Strong material ambition, real estate gains, determined effort, bold action. Financial success through business.',
      detail: ''
    });
  }

  // Dhana Yoga
  if (p.Sukra && p.Sani && aspectsEachOther(p.Sukra, p.Sani, 'Sukra', 'Sani')) {
    yogas.push({ name:'Dhana Yoga', tamil:'தன யோகம்', type:'positive', stars: stars('Sukra','Sani'),
      desc:'Venus aspects Saturn → Wealthy life. Own house, own vehicle. Financial prosperity through spouse or business partner.', detail:'' });
  }

  // Moksha Yoga
  if (p.Guru && p.Ketu && aspectsEachOther(p.Guru, p.Ketu, 'Guru', 'Ketu')) {
    yogas.push({ name:'Moksha Yoga', tamil:'மோட்ச யோகம்', type:'positive', stars:4,
      desc:'Jupiter and Ketu conjunction/aspect → Spiritual liberation in this birth. Inclination towards spirituality, moksha, and liberation.', detail:'' });
  }

  // Mars in 6th
  if (Number(p.Kuja) === 6) {
    const exSun = isExalt('Surya'), exMerc = isExalt('Budha');
    yogas.push({ name:'Shatrunjaya Yoga (Fighter)', tamil:'சத்ருஞ்சய யோகம்', type:'positive',
      stars: (exSun && exMerc) ? 5 : exSun || exMerc ? 4 : 3,
      desc:`Mars in 6th house → Powerful fighter. Defeats all enemies, overcomes all debts and diseases. Strong competitive instinct.${exSun?' + Exalted Sun = Government authority, unbeatable in power!':''}${exMerc?' + Exalted Mercury = Supreme strategist, wins all arguments and legal battles!':''}`,
      detail:'' });
  }

  // Lagna lord in Lagna
  const lagnaRashi = RASHIS.find(r => r.name === ascendant);
  if (lagnaRashi) {
    const ll = lagnaRashi.lord;
    if (Number(p[ll]) === 1) {
      yogas.push({ name:'Lagna Lord in Lagna', tamil:'லக்னாதிபதி யோகம்', type:'positive', stars: isExalt(ll) ? 5 : 4,
        desc:`${ll} (Lagna Lord) is in the Lagna itself → Excellent! Self-driven, strong constitution, clear life purpose. Native is confident and achieves goals.`, detail:'' });
    }
  }

  // Rahu-Venus
  if (p.Sukra && p.Rahu && Number(p.Sukra) === Number(p.Rahu)) {
    yogas.push({ name:'Rahu-Venus Conjunction', tamil:'ராகு சுக்கிர சேர்க்கை', type:'negative', stars:1,
      desc:'Rahu and Venus in same house → Lower caste marriage (SC/ST/Dalit). No proper-age sexual experiences; difficulty in natural intimacy timeline. Venus results distorted by Rahu illusion.', detail:'' });
  }

  // Ketu-Venus
  if (p.Sukra && p.Ketu && Number(p.Sukra) === Number(p.Ketu)) {
    yogas.push({ name:'Ketu-Venus Conjunction', tamil:'கேது சுக்கிர சேர்க்கை', type:'neutral', stars:3,
      desc:'Ketu and Venus in same house → Higher caste marriage (Brahmin/FC category). Spiritual connection with partner. Ketu purifies Venus energy.', detail:'' });
  }

  // Hardship
  if (p.Kuja && p.Sani && aspectsEachOther(p.Kuja, p.Sani, 'Kuja', 'Sani')) {
    yogas.push({ name:'Hardship Yoga', tamil:'கஷ்ட யோகம்', type:'negative', stars:1,
      desc:'Mars aspects Saturn → Hardship throughout life. Enemies harass. Obstacles in career. But native eventually overcomes through perseverance.', detail:'' });
  }

  return yogas;
};

// ═══════════════════════════════════════════════════════════════
// CAREER
// ═══════════════════════════════════════════════════════════════
const ELEMENT_JOBS = {
  Fire: {
    label: 'Fire Element Careers',
    jobs: ['Military Officer', 'Police Inspector', 'Fire Fighter', 'Surgeon', 'Chef / Baker', 'Metallurgist', 'Power Plant Engineer', 'Sports Coach', 'CEO / Executive', 'Government Administrator'],
    color: '#E84040',
    icon: '🔥'
  },
  Water: {
    label: 'Water Element Careers',
    jobs: ['Navy / Merchant Marine', 'Fisher / Aquaculture', 'Hydrologist', 'Swimmer / Water Sports', 'Oil & Gas Engineer', 'Beverage Industry', 'Hotel Manager', 'Cook / Nutritionist', 'Import-Export Trade', 'Nurse / Caregiver'],
    color: '#4A9FD4',
    icon: '💧'
  },
  Earth: {
    label: 'Earth / Land Element Careers',
    jobs: ['Agriculture / Farming', 'Civil Engineer', 'Geologist', 'Real Estate Developer', 'Mining Engineer', 'Architect', 'Land Surveyor', 'Horticulturist', 'Construction Manager', 'Forest Officer'],
    color: '#8B6914',
    icon: '🌍'
  },
  Air: {
    label: 'Air Element Careers',
    jobs: ['Pilot / Aviator', 'Air Traffic Controller', 'IT / Software Engineer', 'Journalist / Writer', 'Teacher / Professor', 'Lawyer', 'Accountant', 'Telecom Engineer', 'PR Manager', 'Research Scientist'],
    color: '#40C8FF',
    icon: '💨'
  },
  Ether: {
    label: 'Ether / Spiritual Careers',
    jobs: ['Judge / Legal Expert', 'Priest / Spiritual Teacher', 'Counsellor / Therapist', 'Astrologer', 'Philosopher', 'Banker / Finance', 'University Professor', 'Minister / Politician', 'Author / Poet', 'Diplomat'],
    color: '#9D6FE0',
    icon: '✨'
  }
};

export const analyzeCareer = (planets, ascendant, dignity) => {
  const p = planets;
  const results = { elements: [], tenth: [], jupitersInfluence: '', warnings: [], strong: [] };

  // 10th house planets
  const in10th = Object.entries(p).filter(([,h]) => Number(h) === 10).map(([pid]) => pid);
  results.tenth = in10th;

  // Jupiter aspects 10th
  const guruAspects10 = p.Guru && aspectsHouse(p.Guru, 10, 'Guru');

  if (guruAspects10 && in10th.length === 0) {
    results.jupitersInfluence = 'Jupiter alone aspects 10th house without other planets → Career instability possible. May face job changes or difficulties in maintaining steady employment. Better suited for self-employment or teaching.';
  } else if (guruAspects10) {
    results.jupitersInfluence = 'Jupiter aspects the 10th house → Ethical and respectable career. Legal, finance, education or management field favorable.';
  }

  // 10th house warnings
  if (in10th.some(pid => ['Sani','Surya','Kuja'].includes(pid))) {
    results.strong.push('Saturn/Sun/Mars in 10th → Government job, authority, or service sector is very suitable. High ambition and achievement.');
  }
  if (in10th.includes('Guru') && in10th.length === 1) {
    results.warnings.push('Jupiter alone in 10th → Problem in getting a stable job. May struggle with employment. Consider teaching, law, or spiritual work.');
  }

  // Determine dominant element from 10th house planets + jupiter aspect
  const elementCount = {};
  [...in10th].forEach(pid => {
    const pl = PLANETS.find(pl => pl.id === pid);
    if (pl) elementCount[pl.element] = (elementCount[pl.element] || 0) + 2;
  });

  // Also check Jupiter's aspect target rashi element
  if (p.Guru) {
    [5, 7, 9].forEach(aspect => {
      const targetH = ((Number(p.Guru) + aspect - 2) % 12) + 1;
      const rashi = getRashiOfHouse(targetH, ascendant);
      if (rashi) elementCount[rashi.element] = (elementCount[rashi.element] || 0) + 1;
    });
  }

  const dominantElements = Object.entries(elementCount).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([el])=>el);
  if (dominantElements.length === 0) {
    // fall back to 10th rashi element
    const tenth = getRashiOfHouse(10, ascendant);
    if (tenth) dominantElements.push(tenth.element);
  }
  results.elements = dominantElements.map(el => ELEMENT_JOBS[el]).filter(Boolean);

  // Saturn aspects
  const sHouse = p.Sani;
  const saturnCareer = [];
  if (sHouse) {
    if (aspectsHouse(sHouse, p.Surya, 'Sani') || aspectsHouse(sHouse, 10, 'Sani')) saturnCareer.push('Government / Public Service');
    if (aspectsHouse(sHouse, p.Chandra, 'Sani')) saturnCareer.push('Travel / Food Industry');
    if (aspectsHouse(sHouse, p.Kuja, 'Sani')) saturnCareer.push('Engineering / Defence');
    if (aspectsHouse(sHouse, p.Budha, 'Sani')) saturnCareer.push('Business / Writing / IT');
    if (aspectsHouse(sHouse, p.Guru, 'Sani')) saturnCareer.push('Law / Management / Finance');
    if (aspectsHouse(sHouse, p.Sukra, 'Sani')) saturnCareer.push('Arts / Cinema / Luxury');
  }
  results.saturnCareer = saturnCareer;

  return results;
};

// ═══════════════════════════════════════════════════════════════
// MARRIAGE
// ═══════════════════════════════════════════════════════════════
export const analyzeMarriage = (planets, ascendant, gender, vargottamaList) => {
  const results = [];
  const p = planets;

  // 7th house lord
  const seventh = getRashiOfHouse(7, ascendant);
  const seventhLord = seventh?.lord;
  const seventhLordHouse = seventhLord ? Number(p[seventhLord]) : null;

  // Delay indicators
  const saniIn7 = Number(p.Sani) === 7;
  const marsIn7 = Number(p.Kuja) === 7;
  const saniAspects7 = p.Sani && aspectsHouse(p.Sani, 7, 'Sani');
  const marsAspects7 = p.Kuja && aspectsHouse(p.Kuja, 7, 'Kuja');
  const sani7fromMoon = p.Chandra && Number(p.Sani) === ((Number(p.Chandra) + 5) % 12 + 1);
  const mars7fromMoon = p.Chandra && Number(p.Kuja) === ((Number(p.Chandra) + 5) % 12 + 1);

  if ((saniIn7 || marsIn7 || saniAspects7 || marsAspects7) && (sani7fromMoon || mars7fromMoon)) {
    results.push({ type:'negative', icon:'⚠', text:'Saturn/Mars in or aspecting 7th house from BOTH Lagna AND Moon → Marriage after age 30. Significant delay in marriage.' });
  } else if (saniIn7 || saniAspects7) {
    results.push({ type:'negative', icon:'⚠', text:'Saturn in/aspects 7th house → Late marriage (after 28-30). Spouse is disciplined and hardworking.' });
  }
  if (marsIn7 || marsAspects7) {
    results.push({ type:'negative', icon:'⚠', text:'Mars in/aspects 7th house → Kuja Dosha possible. Fiery or aggressive spouse. Marital tensions likely.' });
  }

  // Rahu-Venus same house
  if (p.Sukra && p.Rahu && Number(p.Sukra) === Number(p.Rahu)) {
    results.push({ type:'negative', icon:'☊', text:'Venus-Rahu Conjunction: Lower caste marriage (SC/ST/Dalit) strongly indicated. No proper-age sexual experience — difficulty losing virginity at natural age. If Venus also debilitated, challenges are severe.' });
  }
  // Venus debilitated check
  const sukraDignity = p.Sukra ? (getRashiOfHouse(p.Sukra, ascendant)?.name === 'Kanya' ? true : false) : false;
  if (sukraDignity) {
    results.push({ type:'negative', icon:'♀', text:'Venus (Sukra) is Debilitated in Kanya → Weak Venus. Relationship dissatisfaction, health issues in reproductive area, challenges with intimacy and love life.' });
  }

  // Ketu-Venus same house
  if (p.Sukra && p.Ketu && Number(p.Sukra) === Number(p.Ketu)) {
    results.push({ type:'positive', icon:'☋', text:'Venus-Ketu Conjunction: Higher caste marriage (Brahmin/FC) strongly indicated. Spiritual connection with partner. Ketu purifies Venus.' });
  }

  // 7th lord in 12th
  if (seventhLordHouse === 12) {
    results.push({ type:'neutral', icon:'✈', text:`7th house lord (${seventhLord}) is in 12th house → Marriage to someone from a foreign land. Inter-caste or inter-religion marriage highly possible.` });
  }

  // Sun/Mercury aspecting 7th → within family marriage
  const sunAspects7 = p.Surya && aspectsHouse(p.Surya, 7, 'Surya');
  const mercAspects7 = p.Budha && aspectsHouse(p.Budha, 7, 'Budha');
  if (sunAspects7 && mercAspects7) {
    results.push({ type:'neutral', icon:'👨‍👩‍👧', text:'Sun AND Mercury both aspect 7th house → Marriage likely within family circle. Athai ponnu (paternal aunt\'s daughter) or Mama ponnu (maternal uncle\'s daughter). Cousin marriage is strongly indicated.' });
  } else if (sunAspects7 || mercAspects7) {
    results.push({ type:'neutral', icon:'👨‍👩‍👧', text:`${sunAspects7?'Sun':'Mercury'} aspects 7th house → Possible family-circle marriage. Maternal uncle or paternal connections play a role in marriage.` });
  }

  // 7th house lord + 9th house lord + Sun/Mercury → within family
  const ninth = getRashiOfHouse(9, ascendant);
  const ninthLord = ninth?.lord;
  if (seventhLord && ninthLord && seventhLord !== ninthLord) {
    const seventhLordH = p[seventhLord];
    const ninthLordH = p[ninthLord];
    if (seventhLordH && ninthLordH && (Number(seventhLordH) === Number(ninthLordH) || aspectsEachOther(seventhLordH, ninthLordH, seventhLord, ninthLord))) {
      if (sunAspects7 || mercAspects7) {
        results.push({ type:'neutral', icon:'🔗', text:'7th lord, 9th lord, and Sun/Mercury are connected → Strong yoga for cousin/family marriage. Traditional family arrangement possible.' });
      }
    }
  }

  // Mercury-Ketu → love marriage
  if (p.Budha && p.Ketu && (Number(p.Budha) === Number(p.Ketu) || aspectsEachOther(p.Budha, p.Ketu, 'Budha', 'Ketu'))) {
    results.push({ type:'neutral', icon:'💕', text:'Mercury-Ketu conjunction/aspect → Love marriage is possible. Romantic relationship before marriage. Past-life connection with partner.' });
  }

  // Love marriage timing
  if (p.Sukra) {
    results.push({ type:'info', icon:'⏰', text:`Love attaining / Marriage timing: 7th house Dasha and Venus (Sukra) Dasha are the primary activation periods for love and marriage. Venus Dasha = ${DASA_YEARS.Sukra} years of romantic focus.` });
  }

  return results;
};

// ═══════════════════════════════════════════════════════════════
// FOREIGN TRAVEL
// ═══════════════════════════════════════════════════════════════
export const analyzeForeign = (planets, ascendant, dasas) => {
  const results = [];
  const p = planets;

  // Guru in 4th aspects 8th and 12th
  if (Number(p.Guru) === 4) {
    results.push({ type:'positive', icon:'✈', text:'Jupiter in 4th house aspects 8th house (5th aspect) and 12th house (9th aspect) → Strong foreign opportunity in future! Earning in dollars possible. Foreign education or settlement strongly indicated.' });
  }
  if (Number(p.Guru) === 8) {
    results.push({ type:'positive', icon:'✈', text:'Jupiter in 8th house → Aspects 12th house (5th aspect). Foreign opportunity through sudden change or inheritance. Foreign settlement possible.' });
  }
  if (Number(p.Guru) === 12) {
    const isExalt = getRashiOfHouse(12, ascendant)?.name === 'Kataka';
    results.push({ type:'positive', icon:'🌍', text:`Jupiter in 12th house → Strong foreign settlement yoga! Moksha bhava Jupiter indicates life purpose abroad.${isExalt?' Exalted Jupiter here = Supreme foreign fortune!' : ''}` });
  }

  // Nadi combination: Moon+Rahu+planet in same direction
  const rahuH = Number(p.Rahu);
  const moonH = Number(p.Chandra);
  const dirs = [[1,5,9],[2,6,10],[3,7,11],[4,8,12]];
  const sameDir = (a,b) => a && b && dirs.some(d => d.includes(Number(a)) && d.includes(Number(b)));

  ['Guru','Sani','Surya','Kuja','Sukra','Budha'].forEach(pid => {
    if (p[pid] && sameDir(p[pid], p.Chandra) && sameDir(p[pid], p.Rahu)) {
      const msgs = { Guru:'Native will travel to foreign countries', Sani:'Foreign settlement or long-term stay abroad', Surya:'Father or son goes abroad', Kuja:'Brother (or husband if female) goes abroad', Sukra:'Sister/wife or female native goes abroad', Budha:'Foreign travel for education or business' };
      results.push({ type:'positive', icon:'☊', text:`${pid}, Moon, Rahu in same direction → ${msgs[pid] || 'Foreign travel indicated'}` });
    }
  });

  // 12th house dasha
  if (dasas && dasas.length > 0) {
    const in12 = Object.entries(p).filter(([,h]) => Number(h) === 12).map(([pid]) => pid);
    const in8  = Object.entries(p).filter(([,h]) => Number(h) === 8).map(([pid]) => pid);
    const now = new Date().getFullYear();
    const foreign12dashas = dasas.filter(d => in12.includes(d.lord) || d.lord === 'Rahu' || d.lord === 'Ketu' || in8.includes(d.lord));
    if (foreign12dashas.length > 0) {
      results.push({ type:'info', icon:'📅', text:'FOREIGN DASHA ACTIVATION PERIODS:', isDashaHeader: true });
      foreign12dashas.forEach(d => {
        const isActive = d.start <= now && d.end > now;
        const reason = in12.includes(d.lord) ? '12th house planet' : in8.includes(d.lord) ? '8th house planet' : d.lord === 'Rahu' ? 'Rahu = foreign karaka' : 'Ketu = spiritual foreign travel';
        results.push({ type: isActive ? 'positive' : 'info', icon: isActive ? '🔴' : '📍',
          text: `${d.lord} Dasha: ${Math.round(d.start)}–${Math.round(d.end)} (${reason})${isActive ? ' ← ACTIVE NOW' : ''}`,
          isDasha: true, isActive });
      });
    }
  }

  if (results.filter(r => r.type === 'positive').length === 0) {
    results.push({ type:'neutral', icon:'ℹ', text:'No strong foreign travel yoga found. 12th/8th house planets or Rahu combination with Moon needed for strong foreign yoga.' });
  }

  return results;
};

// ═══════════════════════════════════════════════════════════════
// PARENTS & HEALTH
// ═══════════════════════════════════════════════════════════════
export const analyzeParentsHealth = (planets, ascendant, gender, dignity) => {
  const results = { father: [], mother: [], health: [], libido: [] };
  const p = planets;

  // Father
  const sunIn1 = Number(p.Surya) === 1;
  const ninth = getRashiOfHouse(9, ascendant);
  const ninthStrong = p.Surya && dignity?.Surya?.stars >= 3;
  if (sunIn1 && dignity?.Surya?.hasDikbala && (Number(p.Guru) === 9 || Number(p.Surya) === 9)) {
    results.father.push({ type:'positive', text:'Sun in Lagna with Dikbala strength + 9th house strong → Father is strong, dominating, authoritative figure. Father has high social standing.' });
  }
  if (p.Rahu && p.Surya && (Number(p.Rahu) === Number(p.Surya) || aspectsEachOther(p.Rahu, p.Surya, 'Rahu', 'Surya'))) {
    results.father.push({ type:'negative', text:'Rahu aspects/conjoins Sun → Father faces problems — health issues, sudden troubles, or estrangement. Risk of early loss of father.' });
  }
  if (p.Sani && p.Surya && aspectsEachOther(p.Sani, p.Surya, 'Sani', 'Surya')) {
    results.father.push({ type:'negative', text:'Saturn aspects Sun → Father has government/authority troubles. Father may be strict or distant. No strict government job for father.' });
    // Check if Saturn aspects Simha (Leo = Sun's own sign)
    const simhaH = Object.entries(p).find(([pid,h]) => getRashiOfHouse(h, ascendant)?.name === 'Simha');
    if (aspectsHouse(p.Sani, 5, 'Sani') && getRashiOfHouse(5, ascendant)?.name === 'Simha') {
      results.father.push({ type:'negative', text:'Saturn aspects Simha (Leo) → Father is a problem person. Difficult relationship with father.' });
    }
  }
  if (p.Guru && p.Surya && aspectsEachOther(p.Guru, p.Surya, 'Guru', 'Surya')) {
    results.father.push({ type:'positive', text:'Jupiter aspects Sun → Good relationship with father. Father is wise, respectable, and supportive.' });
  }
  if (results.father.length === 0) results.father.push({ type:'neutral', text:'Father relationship is generally normal. Check Sun placement for more specifics.' });

  // Mother
  if (p.Rahu && p.Chandra && aspectsEachOther(p.Rahu, p.Chandra, 'Rahu', 'Chandra')) {
    results.mother.push({ type:'negative', text:'Rahu aspects/conjoins Moon → Mother faces mental disturbances or health problems. Risk of separation from mother. Emotional instability at home.' });
  }
  if (p.Sani && p.Chandra && aspectsEachOther(p.Sani, p.Chandra, 'Sani', 'Chandra')) {
    results.mother.push({ type:'negative', text:'Saturn aspects Moon → Mother faces hardship. Cold relationship with mother. Mother may suffer health issues.' });
  }
  if (p.Guru && p.Chandra && aspectsEachOther(p.Guru, p.Chandra, 'Guru', 'Chandra')) {
    results.mother.push({ type:'positive', text:'Jupiter aspects Moon → Excellent relationship with mother. Mother is wise, caring, and supportive.' });
  }
  const fourth = getRashiOfHouse(4, ascendant);
  const fourthLord = fourth?.lord;
  if (fourthLord && dignity?.[fourthLord]?.stars >= 3 && dignity?.Chandra?.stars >= 3) {
    results.mother.push({ type:'positive', text:'4th house lord is strong + Moon is strong → Mother is strong, dominating, and highly influential in native\'s life.' });
  }
  if (results.mother.length === 0) results.mother.push({ type:'neutral', text:'Mother relationship is generally normal. Check Moon placement for more specifics.' });

  // Health
  if (p.Rahu && p.Kuja && aspectsEachOther(p.Rahu, p.Kuja, 'Rahu', 'Kuja')) {
    results.health.push({ type:'negative', text:'Rahu-Mars conjunction/aspect → Health issues: Blood pressure, accidents, sudden injuries. Inflammation-related diseases. Be cautious in sports and driving.' });
    results.libido.push({ type:'negative', text:'Rahu-Mars connection → Male native faces health issues affecting sexual drive. Low libido (reduced sexual desire). Possible hormonal imbalance or performance anxiety.' });
  }

  // High libido
  const seventhRashi = getRashiOfHouse(7, ascendant);
  const seventhLord = seventhRashi?.lord;
  const seventhLordH = seventhLord ? p[seventhLord] : null;
  if (seventhLordH && p.Kuja && (Number(seventhLordH) === Number(p.Kuja) || aspectsEachOther(seventhLordH, p.Kuja, seventhLord, 'Kuja'))) {
    if (seventhLordH && p.Sukra && (Number(seventhLordH) === Number(p.Sukra) || aspectsEachOther(seventhLordH, p.Sukra, seventhLord, 'Sukra'))) {
      results.libido.push({ type:'positive', text:'7th house lord connected with Mars AND Venus → High libido. Strong sexual drive and vitality. Active and passionate romantic life.' });
    }
  }

  // Rahu in 8th + 7th lord in 12th → playboy/affairs
  if (Number(p.Rahu) === 8) {
    if (seventhLordHouse === 12) {
      results.libido.push({ type:'negative', text:'Rahu in 8th house + 7th lord in 12th house → Playboy/playgirl chart! Native enjoys bed pleasures outside committed relationship. Strict affair-prone person. If Moon also connected, may lose virginity before marriage.' });
      if (p.Chandra && (Number(p.Chandra) === 12 || aspectsEachOther(p.Chandra, seventhLordH, 'Chandra', seventhLord))) {
        results.libido.push({ type:'negative', text:'Moon connection added → Will lose virginity before marriage. Pre-marital physical relationships are strongly indicated.' });
      }
    }
  }

  if (results.libido.length === 0) results.libido.push({ type:'neutral', text:'Normal sexual drive and health. No major afflictions to Venus/Mars/7th house.' });

  return results;
};

// ═══════════════════════════════════════════════════════════════
// DASHA CALCULATOR
// ═══════════════════════════════════════════════════════════════
export const calculateDasa = (birthStar, birthYear) => {
  const starIdx = BIRTH_STARS.indexOf(birthStar);
  if (starIdx === -1) return null;
  const dasaIndex = Math.floor(starIdx / 3) % 9;
  const dasas = [];
  let year = Number(birthYear) || 2000;
  for (let i = 0; i < 9; i++) {
    const idx = (dasaIndex + i) % 9;
    const lord = DASA_ORDER[idx];
    const years = DASA_YEARS[lord];
    dasas.push({ lord, years, start: year, end: year + years });
    year += years;
  }
  return dasas;
};

export const getCurrentDasha = (dasas) => {
  if (!dasas) return null;
  const now = new Date().getFullYear() + new Date().getMonth() / 12;
  return dasas.find(d => d.start <= now && d.end > now) || null;
};

export const getBhuktis = (dasaLord, dasaStart) => {
  const dasaYrs = DASA_YEARS[dasaLord];
  const idx = DASA_ORDER.indexOf(dasaLord);
  let start = dasaStart;
  return DASA_ORDER.map((_, i) => {
    const bLord = DASA_ORDER[(idx + i) % 9];
    const bYrs = (DASA_YEARS[bLord] / 120) * dasaYrs;
    const end = start + bYrs;
    const r = { lord: bLord, years: bYrs.toFixed(1), start: parseFloat(start.toFixed(1)), end: parseFloat(end.toFixed(1)) };
    start = end;
    return r;
  });
};
