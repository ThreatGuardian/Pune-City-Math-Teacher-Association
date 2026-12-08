import type { ActivityEntry } from './types';

/**
 * Activities & Programmes Content Registry
 *
 * Strictly separates:
 *   A. पुणे शहर मंडळाचे उपक्रम (scope: 'pune')
 *   B. महाराष्ट्र गणित अध्यापक महामंडळाचे उपक्रम (scope: 'mgam')
 *
 * No Maharashtra-level MGAM event is ever labelled as a Pune Mandal activity.
 * Unverified Pune dates/locations remain unpublished (`status: 'unpublished'`).
 */

export const PUNE_ACTIVITY_AREAS_OVERVIEW = [
  {
    id: 'pune-area-workshops',
    indexMarathi: '०१',
    titleMarathi: 'अध्यापक कार्यशाळा व कृतीसत्रे',
    summaryMarathi:
      'पुणे शहरातील गणित शिक्षकांसाठी अध्यापन पद्धती, संकल्पना स्पष्टीकरण व अभ्यासक्रम आकलनावर आधारित कार्यशाळांचे नियोजन.',
  },
  {
    id: 'pune-area-exam-coordination',
    indexMarathi: '०२',
    titleMarathi: 'जिल्हा व शहरस्तरीय परीक्षा समन्वय',
    summaryMarathi:
      'महामंडळाच्या मार्गदर्शक तत्त्वांनुसार गणित संबोध चाचणी तसेच प्राविण्य-प्रज्ञा परीक्षांचे स्थानिक पातळीवरील शैक्षणिक समन्वय कार्य.',
  },
  {
    id: 'pune-area-gatherings',
    indexMarathi: '०३',
    titleMarathi: 'अध्यापक संवाद व विचारमंथन मेळावे',
    summaryMarathi:
      'शाळांमधील गणित शिक्षकांना एकत्र आणून प्रत्यक्ष वर्गअध्यापनातील अनुभव व उपक्रमांची देवाणघेवाण घडवून आणणे.',
  },
] as const;

export const ACTIVITIES_CATALOG: readonly ActivityEntry[] = [
  // Verified Maharashtra-level MGAM programmes (mgam.co.in)
  {
    id: 'mgam-activity-state-conference',
    titleMarathi: 'राज्यस्तरीय गणित अध्यापक अधिवेशन',
    categoryMarathi: 'राज्य अधिवेशन',
    descriptionMarathi:
      'महाराष्ट्र गणित अध्यापक महामंडळामार्फत राज्यातील गणित शिक्षकांसाठी राज्य अधिवेशने आयोजित केली जातात. अमरावती येथे ४२ वे राज्य अधिवेशन तसेच विद्यार्थी व शिक्षकांचा गुणगौरव समारंभ संपन्न झाला.',
    organisingBodyMarathi: 'महाराष्ट्र गणित अध्यापक महामंडळ (MGAM)',
    scope: 'mgam',
    dateMarathi: 'जानेवारी २०२३ (४२ वे अधिवेशन)',
    locationMarathi: 'अमरावती, महाराष्ट्र',
    photoId: 'mgam-adhiveshan-1',
    externalUrl: 'https://mgam.co.in/photoGallery.php',
    externalLabelMarathi: 'महामंडळ अधिकृत संदर्भ (mgam.co.in)',
    status: 'verified',
  },
  {
    id: 'mgam-activity-agm',
    titleMarathi: 'कार्यकारिणी व वार्षिक सर्वसाधारण सभा',
    categoryMarathi: 'संघटनात्मक सभा',
    descriptionMarathi:
      'महामंडळाच्या राज्यस्तरीय कार्यकारिणी व वार्षिक सर्वसाधारण सभेमध्ये राज्यातील सर्व जिल्ह्यांतील प्रतिनिधी एकत्र येऊन वार्षिक परीक्षा नियोजन, प्रकाशने व शैक्षणिक उपक्रमांचा आढावा घेतात.',
    organisingBodyMarathi: 'महाराष्ट्र गणित अध्यापक महामंडळ (MGAM)',
    scope: 'mgam',
    locationMarathi: 'नागपूर (वार्षिक सर्वसाधारण सभा संदर्भ)',
    photoId: 'mgam-sabha-4',
    externalUrl: 'https://mgam.co.in/photoGallery.php',
    externalLabelMarathi: 'सभा छायाचित्र संदर्भ',
    status: 'verified',
  },
  {
    id: 'mgam-activity-exams',
    titleMarathi: 'चार स्तरीय गणित परीक्षा उपक्रम',
    categoryMarathi: 'विद्यार्थी परीक्षा उपक्रम',
    descriptionMarathi:
      'इयत्ता ५ वी, ८ वी व १० वीच्या विद्यार्थ्यांसाठी गणित संबोध चाचणी, गणित प्राविण्य (MATHEX-I), गणित प्रज्ञा (MATHEX-II) आणि गणित पारंगत या चार स्तरीय परीक्षांचे राज्यभर आयोजन केले जाते.',
    organisingBodyMarathi: 'महाराष्ट्र गणित अध्यापक महामंडळ व संलग्न जिल्हा मंडळे',
    scope: 'mgam',
    photoId: 'mgam-adhiveshan-2',
    status: 'verified',
  },
  {
    id: 'mgam-activity-publications',
    titleMarathi: 'गणित मार्गदर्शक पुस्तके व ‘गणित शिक्षण’ नियतकालिक',
    categoryMarathi: 'अभ्यास साहित्य व प्रकाशन',
    descriptionMarathi:
      'विद्यार्थ्यांच्या परीक्षा पूर्वतयारीसाठी आणि गणित सरावासाठी महामंडळामार्फत ‘गणित संबोध मार्गदर्शिका (इ. ५ वी व ८ वी)’, ‘गणित प्राविण्य (इ. ५ वी व ८ वी)’, ‘गणित प्रज्ञा मार्गदर्शिका’ व ‘गणित शिक्षण’ नियतकालिक अल्प दरात प्रकाशित केले जाते.',
    organisingBodyMarathi: 'महाराष्ट्र गणित अध्यापक महामंडळ प्रकाशन समिती',
    scope: 'mgam',
    externalUrl: 'https://mgam.co.in/ganitshikshanEdition.php',
    externalLabelMarathi: 'गणित शिक्षण नियतकालिक (mgam.co.in)',
    status: 'verified',
  },
  {
    id: 'mgam-activity-gungourav',
    titleMarathi: 'गुणगौरव समारंभ व अध्यापक चर्चासत्रे',
    categoryMarathi: 'गुणगौरव व चर्चासत्र',
    descriptionMarathi:
      'गणित परीक्षांमधील गुणवंत विद्यार्थी व मार्गदर्शक शिक्षकांचा गौरव करण्यासाठी तसेच गणित अध्यापनातील अनुभवांवर चर्चा घडवून आणण्यासाठी जिल्हा व राज्य स्तरावर गुणगौरव समारंभ आयोजित केले जातात.',
    organisingBodyMarathi: 'महाराष्ट्र गणित अध्यापक महामंडळ (परीक्षा समिती संदर्भ)',
    scope: 'mgam',
    photoId: 'mgam-sabha-7',
    status: 'verified',
  },

  // Unpublished Pune Mandal event slot (stays hidden in public feed until verified)
  {
    id: 'pune-activity-pending-slot',
    titleMarathi: 'पुणे शहर मंडळाचे सत्यापित वार्षिक उपक्रम',
    categoryMarathi: 'पुणे शहर उपक्रम',
    descriptionMarathi:
      'पुणे शहर मंडळाच्या विशिष्ट दिनांक, स्थळ व उपक्रम अहवालाची अधिकृत माहिती पडताळणी प्रक्रियेत आहे.',
    organisingBodyMarathi: 'पुणे शहर गणित अध्यापक मंडळ',
    scope: 'pune',
    status: 'unpublished',
  },
];
