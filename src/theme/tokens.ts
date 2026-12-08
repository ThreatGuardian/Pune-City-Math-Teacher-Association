/**
 * Verified SAF India (Shyamchi Aai Foundation) Colour Audit & Theme Tokens
 *
 * Extracted directly from live CSS on https://safindia.org/ and pixel-level
 * inspection of the original transparent logo asset
 * (saf_transperant_logo-e1509950306185.png, 1375x753 RGBA).
 *
 * Strictly zero guessed values and zero Tailwind default palette substitutes.
 */

export interface VerifiedColorToken {
  id: string;
  cssVar: string;
  nameMarathi: string;
  nameEnglish: string;
  role: string;
  hex: string;
  rgb: string;
  source: string;
  group: 'surface' | 'brand' | 'ink' | 'border';
}

export interface ContrastPair {
  label: string;
  foregroundHex: string;
  backgroundHex: string;
  ratio: string;
  wcagLevel: 'AAA' | 'AA' | 'AA Large';
  usage: string;
}

export const SAF_COLORS = {
  canvas: '#FFFFFF',
  surfaceSubtle: '#FBFBFC',
  surfaceSand: '#F4D18B',

  brandCoral: '#F1766F',
  brandCoralHover: '#F17770',
  brandTeal: '#52C4C7',
  brandTealDeep: '#5DC0C7',
  brandAmber: '#F4BE58',

  inkPrimary: '#3A3A3A',
  inkNav: '#343434',
  inkSecondary: '#65615F',
  inkMuted: '#767676',

  borderHairline: '#EEEEEE',
  borderStrong: '#DEDEDE',
} as const;

export const VERIFIED_SAF_TOKENS: readonly VerifiedColorToken[] = [
  {
    id: 'canvas',
    cssVar: '--color-canvas',
    nameMarathi: 'मुख्य पृष्ठभूमी',
    nameEnglish: 'Primary Canvas',
    role: 'मुख्य पानाची स्वच्छ पार्श्वभूमी (६०% दृश्य अवकाश)',
    hex: '#FFFFFF',
    rgb: 'rgb(255, 255, 255)',
    source: 'safindia.org — body & .vc_custom_1700809764596',
    group: 'surface',
  },
  {
    id: 'surface-subtle',
    cssVar: '--color-surface-subtle',
    nameMarathi: 'सौम्य विभाग पार्श्वभूमी',
    nameEnglish: 'Subtle Alternate Surface',
    role: 'शांत पर्यायी विभाग व संदर्भ पट्टी',
    hex: '#FBFBFC',
    rgb: 'rgb(251, 251, 252)',
    source: 'safindia.org — minified theme CSS (f434b.css)',
    group: 'surface',
  },
  {
    id: 'surface-sand',
    cssVar: '--color-surface-sand',
    nameMarathi: 'उबदार संपादकीय पार्श्वभूमी',
    nameEnglish: 'Warm Sand Editorial Band',
    role: 'संस्थेची ओळख व संपादकीय निवेदन विभाग',
    hex: '#F4D18B',
    rgb: 'rgb(244, 209, 139)',
    source: 'safindia.org — .vc_custom_1621588031960 & .padding-side',
    group: 'surface',
  },
  {
    id: 'brand-coral',
    cssVar: '--color-brand-coral',
    nameMarathi: 'प्राथमिक ब्रँड रंग (कोरल)',
    nameEnglish: 'Primary Coral Accent',
    role: 'मुख्य संपादकीय ठळक अधोरेखन व महत्त्वाचे निर्देश (safindia.org वर थेट पडताळलेला)',
    hex: '#F1766F',
    rgb: 'rgb(241, 118, 111)',
    source: 'safindia.org — .vc_custom_1583755891516 & .vc_custom_1582019697184',
    group: 'brand',
  },
  {
    id: 'brand-coral-hover',
    cssVar: '--color-brand-coral-hover',
    nameMarathi: 'परस्परसंवाद कोरल छटा',
    nameEnglish: 'Interactive Coral Hover',
    role: 'दुव्यांवरील व कृतींवरील सौम्य हॉव्हर अवस्था',
    hex: '#F17770',
    rgb: 'rgb(241, 119, 112)',
    source: 'safindia.org — .text-black:hover',
    group: 'brand',
  },
  {
    id: 'brand-teal',
    cssVar: '--color-brand-teal',
    nameMarathi: 'दुय्यम ब्रँड रंग (टील)',
    nameEnglish: 'Secondary Teal Brand',
    role: 'विभाग विभाजन, फोकस रिंग व शैक्षणिक उपक्रम निर्देश',
    hex: '#52C4C7',
    rgb: 'rgb(82, 196, 199)',
    source: 'safindia.org — .vc_custom_1580972641347 & .course-details .btn (Logo dot #50C3C7)',
    group: 'brand',
  },
  {
    id: 'brand-teal-deep',
    cssVar: '--color-brand-teal-deep',
    nameMarathi: 'प्रगती रेषा टील',
    nameEnglish: 'Deep Teal Indicator',
    role: 'सूक्ष्म प्रगती रेषा व सक्रिय नियंत्रण निर्देश',
    hex: '#5DC0C7',
    rgb: 'rgb(93, 192, 199)',
    source: 'safindia.org — .preloader-plus .prog-bar',
    group: 'brand',
  },
  {
    id: 'brand-amber',
    cssVar: '--color-brand-amber',
    nameMarathi: 'अँबर सुवर्ण रंग',
    nameEnglish: 'Amber Action Accent',
    role: 'प्राथमिक कृती बटण व निवडक ठळक घटक',
    hex: '#F4BE58',
    rgb: 'rgb(244, 190, 88)',
    source: 'safindia.org — #menu-item-9152 a & .button',
    group: 'brand',
  },
  {
    id: 'ink-primary',
    cssVar: '--color-ink-primary',
    nameMarathi: 'मुख्य मजकूर व प्रारंभिक पटल',
    nameEnglish: 'Primary Charcoal Ink',
    role: 'प्रारंभिक अ‍ॅनिमेशन पटल, मुख्य शीर्षके व वाचन मजकूर',
    hex: '#3A3A3A',
    rgb: 'rgb(58, 58, 58)',
    source: 'safindia.org — .theme-text, .text-color, .home-wrap a',
    group: 'ink',
  },
  {
    id: 'ink-nav',
    cssVar: '--color-ink-nav',
    nameMarathi: 'नेव्हिगेशन मजकूर',
    nameEnglish: 'Navigation Dark Ink',
    role: 'हेडरमधील मुख्य नेव्हिगेशन दुवे',
    hex: '#343434',
    rgb: 'rgb(52, 52, 52)',
    source: 'safindia.org — ul.menu > li > a',
    group: 'ink',
  },
  {
    id: 'ink-secondary',
    cssVar: '--color-ink-secondary',
    nameMarathi: 'दुय्यम मजकूर',
    nameEnglish: 'Secondary Editorial Ink',
    role: 'संपादकीय उप-मजकूर, छायाचित्र टिपा व स्पष्टीकरणे',
    hex: '#65615F',
    rgb: 'rgb(101, 97, 95)',
    source: 'safindia.org — inline editorial copy & preloader text',
    group: 'ink',
  },
  {
    id: 'ink-muted',
    cssVar: '--color-ink-muted',
    nameMarathi: 'सूक्ष्म संदर्भ मजकूर',
    nameEnglish: 'Muted Metadata Ink',
    role: 'तारीख, संदर्भ व तळटीप मेटाडेटा',
    hex: '#767676',
    rgb: 'rgb(118, 118, 118)',
    source: 'safindia.org — .btn-block-1 a',
    group: 'ink',
  },
  {
    id: 'border-hairline',
    cssVar: '--color-border-hairline',
    nameMarathi: 'सूक्ष्म विभाजक रेषा',
    nameEnglish: 'Hairline Divider',
    role: 'पांढऱ्या पृष्ठभागावरील १px संपादकीय विभाजक रेषा',
    hex: '#EEEEEE',
    rgb: 'rgb(238, 238, 238)',
    source: 'safindia.org — base structural border rules',
    group: 'border',
  },
  {
    id: 'border-strong',
    cssVar: '--color-border-strong',
    nameMarathi: 'स्पष्ट विभाजक रेषा',
    nameEnglish: 'Strong Structural Divider',
    role: 'उबदार किंवा सौम्य पृष्ठभागावरील स्पष्ट १px सीमारेषा',
    hex: '#DEDEDE',
    rgb: 'rgb(222, 222, 222)',
    source: 'safindia.org — structural container rules',
    group: 'border',
  },
];

export const VERIFIED_CONTRAST_PAIRS: readonly ContrastPair[] = [
  {
    label: 'नेव्हिगेशन मजकूर / स्वच्छ पृष्ठभूमी',
    foregroundHex: '#343434',
    backgroundHex: '#FFFFFF',
    ratio: '12.45 : 1',
    wcagLevel: 'AAA',
    usage: 'हेडर दुवे व प्राथमिक नेव्हिगेशन मजकूर',
  },
  {
    label: 'मुख्य मजकूर / स्वच्छ पृष्ठभूमी',
    foregroundHex: '#3A3A3A',
    backgroundHex: '#FFFFFF',
    ratio: '11.37 : 1',
    wcagLevel: 'AAA',
    usage: 'शीर्षके, दीर्घ मराठी मजकूर व फोकस निर्देश',
  },
  {
    label: 'श्वेत अक्षरे / चारकोल पटल',
    foregroundHex: '#FFFFFF',
    backgroundHex: '#3A3A3A',
    ratio: '11.37 : 1',
    wcagLevel: 'AAA',
    usage: 'प्रारंभिक अ‍ॅनिमेशन, पूर्ण-स्क्रीन मेनू, छायाचित्र कक्ष व तळटीप',
  },
  {
    label: 'मुख्य मजकूर / उबदार संपादकीय पार्श्वभूमी',
    foregroundHex: '#3A3A3A',
    backgroundHex: '#F4D18B',
    ratio: '7.77 : 1',
    wcagLevel: 'AAA',
    usage: 'संस्था ओळख विभाग व संपादकीय निवेदन',
  },
  {
    label: 'मुख्य मजकूर / अँबर कृती बटण',
    foregroundHex: '#3A3A3A',
    backgroundHex: '#F4BE58',
    ratio: '6.69 : 1',
    wcagLevel: 'AA',
    usage: 'प्राथमिक कृती बटण व उच्च-विरोधाभास हॉव्हर अवस्था',
  },
  {
    label: 'दुय्यम मजकूर / स्वच्छ व सौम्य पृष्ठभूमी',
    foregroundHex: '#65615F',
    backgroundHex: '#FBFBFC',
    ratio: '5.92 : 1',
    wcagLevel: 'AA',
    usage: 'सौम्य पृष्ठभूमीवरील उप-मजकूर, मेटाडेटा व स्पष्टीकरणे (#FFFFFF वर 6.13 : 1)',
  },
  {
    label: 'टील दुवा / चारकोल पटल',
    foregroundHex: '#52C4C7',
    backgroundHex: '#3A3A3A',
    ratio: '5.46 : 1',
    wcagLevel: 'AA',
    usage: 'केवळ चारकोल पृष्ठभागावरील सक्रिय दुवे व बाह्य संदर्भ (पांढऱ्यावर केवळ रेषा निर्देश)',
  },
  {
    label: 'मेटाडेटा मजकूर / शुद्ध पांढरी पृष्ठभूमी',
    foregroundHex: '#767676',
    backgroundHex: '#FFFFFF',
    ratio: '4.54 : 1',
    wcagLevel: 'AA',
    usage: 'केवळ शुद्ध #FFFFFF वरील शांत संदर्भ व छायाचित्र टिपा (#FBFBFC वर वापर नाही)',
  },
];

export const SPACING_SCALE_4PX = [
  { token: '--space-1', px: 4, role: 'सूक्ष्म अक्षर व चिन्ह अंतर' },
  { token: '--space-2', px: 8, role: 'लगतचे घटक व रेषा अंतर' },
  { token: '--space-3', px: 12, role: 'सूचीतील घटक व दुवे' },
  { token: '--space-4', px: 16, role: 'किमान कंटेनर अंतर्गत अंतर' },
  { token: '--space-6', px: 24, role: 'परिच्छेद व स्तंभ अंतर' },
  { token: '--space-8', px: 32, role: 'उप-विभाग विभाजन' },
  { token: '--space-12', px: 48, role: 'शीर्षक व मजकूर गट अंतर' },
  { token: '--space-16', px: 64, role: 'मोबाईल विभाग उभ्या मर्यादा' },
  { token: '--space-24', px: 96, role: 'डेस्कटॉप संपादकीय विभाग अंतर' },
  { token: '--space-32', px: 128, role: 'प्रमुख कथा विभाग मोकळीक' },
] as const;
