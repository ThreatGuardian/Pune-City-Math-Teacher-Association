import type { AnnouncementEntry } from './types';

/**
 * News & Announcements Content Registry (CMS-Ready)
 *
 * Strict Governance:
 * - Zero fabricated announcements, artificial dates, or invented Pune notices.
 * - Only verified official references from https://mgam.co.in/ carry `status: 'verified'`
 *   and are explicitly attributed to Maharashtra Ganit Adhyapak Mahamandal.
 * - Future Pune Mandal circulars plug directly into this typed array with `scope: 'pune'`.
 */

export const VERIFIED_ANNOUNCEMENTS: readonly AnnouncementEntry[] = [
  {
    id: 'mgam-pradnya-result-2024-25',
    titleMarathi: 'गणित प्रज्ञा स्पर्धा २०२४–२०२५ निकाल संदर्भ',
    shortDescriptionMarathi:
      'महाराष्ट्र गणित अध्यापक महामंडळाच्या गणित प्रज्ञा स्पर्धा २०२४–२०२५ चे अधिकृत निकाल महामंडळाच्या संकेतस्थळावर उपलब्ध आहेत.',
    fullBodyMarathi: [
      'महाराष्ट्र गणित अध्यापक महामंडळामार्फत आयोजित गणित प्रज्ञा स्पर्धा २०२४–२०२५ (तसेच २०२३ व २०२२ चे मागील निकाल) महामंडळाच्या अधिकृत संकेतस्थळावर प्रसिद्ध करण्यात आले आहेत.',
      'विद्यार्थी, पालक व शाळांनी अधिकृत निकाल व पुनर्तपासणी अद्यतनांसाठी खालील थेट महामंडळ दुव्याचा वापर करावा.',
    ],
    publicationDateMarathi: 'शैक्षणिक वर्ष २०२४–२०२५',
    categoryMarathi: 'परीक्षा व निकाल',
    organisingBodyMarathi: 'महाराष्ट्र गणित अध्यापक महामंडळ (MGAM)',
    scope: 'mgam',
    externalUrl: 'https://mgam.co.in/sprdha.php',
    externalLabelMarathi: 'महामंडळ निकाल विभाग पहा (mgam.co.in)',
    status: 'verified',
  },
  {
    id: 'mgam-annual-circular-policy',
    titleMarathi: 'वार्षिक परीक्षा वेळापत्रक व जूनमधील परिपत्रक प्रक्रिया',
    shortDescriptionMarathi:
      'सर्व परीक्षा व स्पर्धांचा कार्यक्रम, फॉर्म भरण्याच्या तारखा, शुल्क व अभ्यासक्रम दरवर्षी जून महिन्यात जिल्हाप्रमुखांना परिपत्रकाद्वारे कळविला जातो.',
    fullBodyMarathi: [
      'महाराष्ट्र गणित अध्यापक महामंडळाच्या अधिकृत परीक्षा नियमावलीनुसार गणित संबोध, प्राविण्य, प्रज्ञा व पारंगत या सर्व परीक्षांचा वार्षिक कार्यक्रम, अर्ज भरण्याच्या अंतिम तारखा, परीक्षा फी आणि अभ्यासक्रम दरवर्षी जून महिन्यात सविस्तर परिपत्रक पाठवून प्रत्येक जिल्ह्याच्या जिल्हाप्रमुखांना कळविण्यात येतो.',
      'पुणे शहर पातळीवरील चालू वर्षाचे अधिकृत परिपत्रक प्राप्त झाल्यावर ते येथे थेट दस्तऐवजासह प्रकाशित केले जाईल.',
    ],
    categoryMarathi: 'अधिकृत धोरण',
    organisingBodyMarathi: 'महाराष्ट्र गणित अध्यापक महामंडळ (MGAM)',
    scope: 'mgam',
    externalUrl: 'https://mgam.co.in/exam_info.php?id=4',
    externalLabelMarathi: 'महामंडळ परीक्षा सूचना संदर्भ',
    status: 'verified',
  },
  {
    id: 'mgam-ganit-shikshan-edition',
    titleMarathi: '‘गणित शिक्षण’ नियतकालिक व मार्गदर्शक प्रकाशने',
    shortDescriptionMarathi:
      'महामंडळाचे ‘गणित शिक्षण’ नियतकालिक व इयत्ता ५ वी व ८ वीसाठी गणित संबोध, प्राविण्य व प्रज्ञा मार्गदर्शिका महामंडळाच्या प्रकाशन समितीकडे उपलब्ध आहेत.',
    fullBodyMarathi: [
      'गणित विषयाच्या सरावासाठी व परीक्षा पूर्वतयारीसाठी महाराष्ट्र गणित अध्यापक महामंडळामार्फत ‘गणित संबोध मार्गदर्शिका’, ‘गणित प्राविण्य’, ‘गणित प्रज्ञा मार्गदर्शिका’ व ‘गणित शिक्षण’ नियतकालिक प्रकाशित केले जाते.',
      'पुस्तकांच्या उपलब्धतेसाठी महामंडळाच्या अधिकृत प्रकाशन विभागाशी संपर्क साधता येतो.',
    ],
    categoryMarathi: 'प्रकाशन संदर्भ',
    organisingBodyMarathi: 'महाराष्ट्र गणित अध्यापक महामंडळ प्रकाशन समिती',
    scope: 'mgam',
    externalUrl: 'https://mgam.co.in/ganitshikshanEdition.php',
    externalLabelMarathi: 'गणित शिक्षण विभाग पहा (mgam.co.in)',
    status: 'verified',
  },
  {
    id: 'pune-local-notice-pending',
    titleMarathi: 'पुणे शहर मंडळाच्या स्थानिक सूचना',
    shortDescriptionMarathi:
      'पुणे शहर मंडळाच्या अधिकृत सूचना पडताळणीनंतर येथे प्रकाशित केल्या जातील.',
    fullBodyMarathi: [],
    categoryMarathi: 'पुणे शहर सूचना',
    organisingBodyMarathi: 'पुणे शहर गणित अध्यापक मंडळ',
    scope: 'pune',
    status: 'unpublished',
  },
];
