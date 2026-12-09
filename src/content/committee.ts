import type { CommitteeMember } from './types';

/**
 * Executive Committee Content Registry
 *
 * Strict Governance:
 * - Verified Pune Shahar Ganit Adhyapak Sangh executive committee records
 *   are maintained explicitly with `scope: 'pune'`.
 * - Verified state-level parent organisation (MGAM) references from https://mgam.co.in/
 *   are clearly separated and attributed exclusively to Maharashtra Ganit Adhyapak Mahamandal.
 */

export const COMMITTEE_INTRO = {
  leadMarathi:
    'पुणे शहर गणित अध्यापक संघाची कार्यकारिणी ही शालेय गणित अध्यापकांमधून संघटित केलेली शैक्षणिक जबाबदारीची रचना आहे. पुणे शहर गणित अध्यापक संघाचे पदाधिकारी व मार्गदर्शक येथे दिले आहेत.',
  puneStatusNoteMarathi:
    'पुणे शहर गणित अध्यापक संघाच्या सध्याच्या कार्यकारिणीतील पदाधिकाऱ्यांची अधिकृत नावे, पदनामे, कार्यकाळ व जबाबदाऱ्या अद्याप पडताळणी प्रक्रियेत आहेत. अपडताळलेली कोणतीही नावे किंवा काल्पनिक तपशील येथे प्रकाशित केलेले नाहीत.',
  previousCommitteesNoteMarathi:
    'मागील कार्यकारिण्यांच्या ऐतिहासिक नोंदी अधिकृत अभिलेखांच्या पडताळणीनंतर स्वतंत्र कालक्रमानुसार येथे जोडल्या जातील.',
} as const;

/**
 * Verified Pune Shahar Ganit Adhyapak Sangh executive committee records.
 */
export const PUNE_COMMITTEE_MEMBERS: readonly CommitteeMember[] = [
  {
    id: 'pune-president',
    indexMarathi: '०१',
    fullNameMarathi: 'श्री. भगवान पांडुरंग पांडेकर',
    designationMarathi: 'अध्यक्ष',
    schoolMarathi: 'लक्ष्मणराव आपटे प्रशाला, पुणे ४',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-working-president',
    indexMarathi: '०२',
    fullNameMarathi: 'श्री. दिपक दिनकर शिरसाट',
    designationMarathi: 'कार्याध्यक्ष',
    schoolMarathi: 'हायस्कूल, नाना पेठ, पुणे ०२',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-secretary',
    indexMarathi: '०३',
    fullNameMarathi: 'श्री. अंबादास तात्याबा बारगजे',
    designationMarathi: 'सचिव',
    schoolMarathi: 'मॉर्डन हायस्कूल (मुलांचे), शिवाजीनगर, पुणे ४',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-district-representative',
    indexMarathi: '०४',
    fullNameMarathi: 'श्री. राजेंद्र दत्तात्रय पाटेकर',
    designationMarathi: 'जिल्हा प्रतिनिधी',
    schoolMarathi: 'एरंडवणा माध्यमिक विद्यालय, पुणे',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-vice-president',
    indexMarathi: '०५',
    fullNameMarathi: 'श्री. अबिद वारुणकर',
    designationMarathi: 'उपाध्यक्ष',
    schoolMarathi: 'डॉ. डब्ल्यू. आर. खान उर्दू हायस्कूल, पुणे',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-treasurer',
    indexMarathi: '०६',
    fullNameMarathi: 'श्री. राजेंद्र सिताराम पारवे',
    designationMarathi: 'कोषाध्यक्ष',
    schoolMarathi: 'भावे हायस्कूल (मुलांचे), पुणे ३०',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-exam-committee-head',
    indexMarathi: '०७',
    fullNameMarathi: 'स्वाती संदिप कुलकर्णी',
    designationMarathi: 'परीक्षा समिती प्रमुख',
    schoolMarathi: 'ॲड. डी. आर. नगरकर प्रशाला, नवसह्याद्री, पुणे',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-exam-committee-secretary',
    indexMarathi: '०८',
    fullNameMarathi: 'अर्चना प्रसाद कजबजे',
    designationMarathi: 'परीक्षा समिती सचिव',
    schoolMarathi: 'अभिनव विद्यालय हायस्कूल मराठी माध्यम, एरंडवणा, पुणे',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-vidya-committee-head',
    indexMarathi: '०९',
    fullNameMarathi: 'श्री. अनिल रामचंद्र सूर्यवंशी',
    designationMarathi: 'विद्या समिती प्रमुख',
    schoolMarathi: 'कै. बंडोजी खंडोजी चव्हाण माध्यमिक विद्यालय धायरी, पुणे',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-vidya-committee-secretary',
    indexMarathi: '१०',
    fullNameMarathi: 'अनघा अभय कुलकर्णी',
    designationMarathi: 'विद्या समिती सचिव',
    schoolMarathi: 'महेश विद्यालय इंग्रजी माध्यम, कोथरूड, पुणे ३८',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-publicity-head',
    indexMarathi: '११',
    fullNameMarathi: 'श्री. योगेश टेकाळे',
    designationMarathi: 'प्रसिद्धी प्रमुख',
    schoolMarathi: 'मॉर्डन हायस्कूल, गणेशखिंड, पुणे',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-expert-advisor',
    indexMarathi: '१२',
    fullNameMarathi: 'शिवाजी बाबुराव शिंदे',
    designationMarathi: 'तज्ञ मार्गदर्शक',
    schoolMarathi: 'श्री. शिवाजी माध्यमिक विद्यालय, दत्तनगर, आंबेगाव बुद्रुक, पुणे',
    scope: 'pune',
    status: 'verified',
  },
  {
    id: 'pune-advisor',
    indexMarathi: '१३',
    fullNameMarathi: 'श्री. देविदास शिंदे सर',
    designationMarathi: 'सल्लागार',
    schoolMarathi: 'माध्यमिक विद्यालय, वारजे, पुणे',
    scope: 'pune',
    status: 'verified',
  },
];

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
