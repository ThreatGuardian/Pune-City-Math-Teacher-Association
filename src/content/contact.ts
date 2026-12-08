import type { ContactChannel } from './types';

/**
 * Contact Page Configuration
 *
 * Strict Governance:
 * - Zero invented Pune postal address, phone number, office hours, email, or map coordinates.
 * - Pune Mandal contact fields are explicitly flagged `unpublished` until verified records are supplied.
 * - Parent organisation (MGAM) official contact references sourced directly from https://mgam.co.in/contact.php
 *   are clearly labelled as Maharashtra-level MGAM contacts.
 */

export const CONTACT_PAGE_CONFIG = {
  introMarathi:
    'पुणे शहरातील गणित शिक्षक, शाळा, विद्यार्थी, पालक व शैक्षणिक सहकाऱ्यांसाठी संवादाचे अधिकृत माध्यम. पुणे शहर मंडळाचा पडताळलेला कार्यालयीन पत्ता व स्वतंत्र संपर्क तपशील अधिकृत पुष्टीनंतर येथे प्रकाशित केला जाईल.',
  puneContactStatus: {
    addressStatus: 'unpublished' as const,
    phoneStatus: 'unpublished' as const,
    emailStatus: 'unpublished' as const,
    officeHoursStatus: 'unpublished' as const,
    mapStatus: 'unpublished' as const,
    noticeMarathi:
      'पुणे शहर गणित अध्यापक मंडळाचा अधिकृत टपाल पत्ता, दूरध्वनी क्रमांक, कार्यालयीन वेळ व नकाशा स्थान अद्याप पडताळणी प्रक्रियेत आहे. कोणताही अपडताळलेला पत्ता किंवा नकाशा येथे दिलेला नाही.',
  },
  backendIntegrationNoteMarathi:
    'सध्या या संपर्क फॉर्ममध्ये पूर्ण फ्रंटएंड पडताळणी व स्पॅम-संरक्षण (हनीपॉट क्षेत्र) कार्यान्वित आहे; मात्र ईमेल किंवा सर्व्हर बॅकएंड सेवा अद्याप जोडलेली नसल्याने हा फॉर्म प्रत्यक्षात संदेश पाठवत नाही. पुढील टप्प्यात अधिकृत बॅकएंड API किंवा ईमेल सेवा जोडली जाईल.',
  spamProtectionNoteMarathi:
    'स्पॅम संरक्षण धोरण: लपवलेले हनीपॉट क्षेत्र (bot-trap), किमान फॉर्म भरणे वेळ तपासणी व पुढील बॅकएंड टप्प्यात सर्व्हर-स्तरीय दर मर्यादा (rate limiting) व Turnstile/reCAPTCHA तपासणी नियोजित आहे.',
} as const;

export const MGAM_PARENT_CONTACTS: readonly ContactChannel[] = [
  {
    id: 'mgam-office-solapur',
    roleMarathi: 'महामंडळ प्रकाशन व कार्यालय पत्ता (महाराष्ट्र स्तर)',
    detailMarathi:
      'महाराष्ट्र गणित अध्यापक महामंडळ, २० ब, ओंकार गृहनिर्माण संस्था, होटगी रोड, मजरेवाडी, सोलापूर – ४१३२२४',
    scope: 'mgam',
    status: 'verified',
    sourceUrl: 'https://mgam.co.in/contact.php',
  },
  {
    id: 'mgam-email',
    roleMarathi: 'महामंडळ अधिकृत ईमेल (महाराष्ट्र स्तर)',
    detailMarathi: 'maharashtraganitadhypakmahamandal@gmail.com',
    scope: 'mgam',
    status: 'verified',
    sourceUrl: 'https://mgam.co.in/contact.php',
  },
  {
    id: 'mgam-exam-enquiry',
    roleMarathi: 'परीक्षा चौकशी — महामंडळ (महाराष्ट्र स्तर)',
    personNameMarathi: 'श्री. ओंकार अंबुलगेकर (नांदेड) / श्री. भागवत भोसले (लातूर)',
    detailMarathi: 'अधिकृत क्रमांकांसाठी mgam.co.in/contact.php पहा',
    timingsMarathi: 'सकाळी ८:०० ते १०:०० व सायंकाळी ६:०० ते ९:००',
    scope: 'mgam',
    status: 'verified',
    sourceUrl: 'https://mgam.co.in/contact.php',
  },
  {
    id: 'mgam-books-enquiry',
    roleMarathi: 'पुस्तके व प्रकाशने — महामंडळ (महाराष्ट्र स्तर)',
    personNameMarathi: 'प्रकाशन समिती, महाराष्ट्र गणित अध्यापक महामंडळ',
    detailMarathi: 'अधिकृत प्रकाशन संपर्कासाठी mgam.co.in/contact.php पहा',
    timingsMarathi: 'सकाळी ८:०० ते १०:०० व सायंकाळी ६:०० ते ९:००',
    scope: 'mgam',
    status: 'verified',
    sourceUrl: 'https://mgam.co.in/contact.php',
  },
];
