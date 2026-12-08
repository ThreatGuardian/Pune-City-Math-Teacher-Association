import type { CommitteeMember } from './types';

/**
 * Executive Committee Content Registry
 *
 * Strict Governance:
 * - Zero invented Pune Mandal office-bearers, names, initials, or profile avatars.
 * - Pune Shahar Mandal committee entries remain unpublished (`PUNE_COMMITTEE_MEMBERS = []`)
 *   until authorised names, designations, and tenure records are provided.
 * - Verified state-level parent organisation (MGAM) references from https://mgam.co.in/
 *   are clearly separated and attributed exclusively to Maharashtra Ganit Adhyapak Mahamandal.
 */

export const COMMITTEE_INTRO = {
  leadMarathi:
    'पुणे शहर गणित अध्यापक मंडळाची कार्यकारिणी ही शालेय गणित शिक्षकांमधून संघटित केलेली शैक्षणिक जबाबदारीची रचना आहे. अधिकृत व पडताळलेली कार्यकारिणी यादीच येथे प्रकाशित केली जाईल.',
  puneStatusNoteMarathi:
    'पुणे शहर गणित अध्यापक मंडळाच्या सध्याच्या कार्यकारिणीतील पदाधिकाऱ्यांची अधिकृत नावे, पदनामे, कार्यकाळ व जबाबदाऱ्या अद्याप पडताळणी प्रक्रियेत आहेत. अपडताळलेली कोणतीही नावे किंवा काल्पनिक तपशील येथे प्रकाशित केलेले नाहीत.',
  previousCommitteesNoteMarathi:
    'मागील कार्यकारिण्यांच्या ऐतिहासिक नोंदी अधिकृत अभिलेखांच्या पडताळणीनंतर स्वतंत्र कालक्रमानुसार येथे जोडल्या जातील.',
} as const;

/**
 * Verified Pune Mandal committee records (intentionally empty until verified list is supplied).
 */
export const PUNE_COMMITTEE_MEMBERS: readonly CommitteeMember[] = [];

/**
 * Verified Maharashtra Ganit Adhyapak Mahamandal (MGAM) State-Level Reference
 * Source: https://mgam.co.in/managementcomitte.php (strictly attributed to MGAM state level).
 */
export const MGAM_PARENT_OFFICE_BEARERS: readonly CommitteeMember[] = [
  {
    id: 'mgam-president',
    fullNameMarathi: 'श्री. संजयकुमार हरिचंद्र निक्रड',
    designationMarathi: 'अध्यक्ष — महाराष्ट्र गणित अध्यापक महामंडळ',
    divisionMarathi: 'अहमदनगर (पुणे विभाग)',
    responsibilityMarathi: 'राज्यस्तरीय महामंडळ नेतृत्व व संघटनात्मक मार्गदर्शन',
    scope: 'mgam',
    status: 'verified',
    sourceUrl: 'https://mgam.co.in/managementcomitte.php',
  },
  {
    id: 'mgam-secretary',
    fullNameMarathi: 'श्री. नरेंद्र भास्करराव पिंपरे',
    designationMarathi: 'कार्यवाह — महाराष्ट्र गणित अध्यापक महामंडळ',
    divisionMarathi: 'नागपूर विभाग',
    responsibilityMarathi: 'राज्यस्तरीय प्रशासकीय समन्वय व परिपत्रके',
    scope: 'mgam',
    status: 'verified',
    sourceUrl: 'https://mgam.co.in/managementcomitte.php',
  },
  {
    id: 'mgam-vp-latur',
    fullNameMarathi: 'श्री. कुमार गोविंद निकम',
    designationMarathi: 'उपाध्यक्ष — महाराष्ट्र गणित अध्यापक महामंडळ',
    divisionMarathi: 'धाराशिव (लातूर विभाग)',
    scope: 'mgam',
    status: 'verified',
    sourceUrl: 'https://mgam.co.in/managementcomitte.php',
  },
  {
    id: 'mgam-vp-amravati',
    fullNameMarathi: 'श्री. दिनेश किसनराव पळसकर',
    designationMarathi: 'उपाध्यक्ष — महाराष्ट्र गणित अध्यापक महामंडळ',
    divisionMarathi: 'वाशिम (अमरावती विभाग)',
    scope: 'mgam',
    status: 'verified',
    sourceUrl: 'https://mgam.co.in/managementcomitte.php',
  },
  {
    id: 'mgam-vp-mumbai',
    fullNameMarathi: 'श्री. दिलीप गोविंद मोरे',
    designationMarathi: 'उपाध्यक्ष — महाराष्ट्र गणित अध्यापक महामंडळ',
    divisionMarathi: 'रायगड (मुंबई विभाग)',
    scope: 'mgam',
    status: 'verified',
    sourceUrl: 'https://mgam.co.in/managementcomitte.php',
  },
  {
    id: 'mgam-joint-secretary',
    fullNameMarathi: 'श्री. योगेशकुमार रमेशराव गवते',
    designationMarathi: 'सहकार्यवाह — महाराष्ट्र गणित अध्यापक महामंडळ',
    divisionMarathi: 'नंदुरबार (नाशिक विभाग)',
    scope: 'mgam',
    status: 'verified',
    sourceUrl: 'https://mgam.co.in/managementcomitte.php',
  },
];
