import type { RouteNavItem } from './types';

export const SITE_IDENTITY = {
  monogram: 'पु.श.',
  nameMarathi: 'पुणे शहर गणित अध्यापक मंडळ',
  nameEnglish: 'Pune Shahar Ganit Adhyapak Mandal',
  parentNameMarathi: 'महाराष्ट्र गणित अध्यापक महामंडळ',
  parentNameEnglish: 'Maharashtra Ganit Adhyapak Mahamandal (MGAM)',
  parentUrl: 'https://mgam.co.in/',
  openingWords: {
    top: 'पुणे',
    bottom: 'शहर',
  },
} as const;

export const NAVIGATION_ROUTES: readonly RouteNavItem[] = [
  {
    id: 'home',
    indexMarathi: '०१',
    path: '/',
    labelMarathi: 'मुख्यपृष्ठ',
    inPrimaryHeader: false,
    pageTitleMarathi: 'पुणे शहर गणित अध्यापक मंडळ — Pune Shahar Ganit Adhyapak Mandal',
    metaDescriptionMarathi:
      'पुणे शहर गणित अध्यापक मंडळ (महाराष्ट्र गणित अध्यापक महामंडळ संलग्न) — गणित शिक्षण, अध्यापक विकास, उपक्रम आणि परीक्षांची अधिकृत मराठी माहिती.',
    editorialSubtitleMarathi: 'संपादकीय रचना व प्रारंभिक ओळख',
  },
  {
    id: 'about',
    indexMarathi: '०२',
    path: '/about',
    labelMarathi: 'आमच्याविषयी',
    shortHeaderLabel: 'आमच्याविषयी',
    inPrimaryHeader: true,
    pageTitleMarathi: 'आमच्याविषयी — पुणे शहर गणित अध्यापक मंडळ',
    metaDescriptionMarathi:
      'पुणे शहर गणित अध्यापक मंडळाची ओळख, शैक्षणिक उद्दिष्टे आणि महाराष्ट्र गणित अध्यापक महामंडळाशी असलेले संलग्न कार्य.',
    editorialSubtitleMarathi: 'संस्थेची ओळख व शैक्षणिक भूमिका',
  },
  {
    id: 'activities',
    indexMarathi: '०३',
    path: '/activities',
    labelMarathi: 'उपक्रम व कार्यक्रम',
    shortHeaderLabel: 'उपक्रम',
    inPrimaryHeader: true,
    pageTitleMarathi: 'उपक्रम व कार्यक्रम — पुणे शहर गणित अध्यापक मंडळ',
    metaDescriptionMarathi:
      'पुणे शहर मंडळ व महाराष्ट्र गणित अध्यापक महामंडळ यांच्यामार्फत आयोजित शैक्षणिक उपक्रम, चर्चासत्रे आणि अध्यापक विकास कार्यक्रम.',
    editorialSubtitleMarathi: 'अध्यापक विकास, कार्यशाळा व शैक्षणिक उपक्रम',
  },
  {
    id: 'examinations',
    indexMarathi: '०४',
    path: '/examinations',
    labelMarathi: 'परीक्षा व निकाल',
    shortHeaderLabel: 'परीक्षा',
    inPrimaryHeader: true,
    pageTitleMarathi: 'परीक्षा व निकाल — पुणे शहर गणित अध्यापक मंडळ',
    metaDescriptionMarathi:
      'महाराष्ट्र गणित अध्यापक महामंडळाच्या गणित संबोध, प्राविण्य, प्रज्ञा व पारंगत परीक्षांची अधिकृत माहिती.',
    editorialSubtitleMarathi: 'गणित परीक्षा प्रणाली व अधिकृत संदर्भ',
  },
  {
    id: 'committee',
    indexMarathi: '०५',
    path: '/committee',
    labelMarathi: 'कार्यकारिणी',
    inPrimaryHeader: false,
    pageTitleMarathi: 'कार्यकारिणी — पुणे शहर गणित अध्यापक मंडळ',
    metaDescriptionMarathi:
      'पुणे शहर गणित अध्यापक मंडळाची संघटनात्मक रचना व कार्यकारिणी तपशील.',
    editorialSubtitleMarathi: 'संघटनात्मक रचना व जबाबदारी',
  },
  {
    id: 'gallery',
    indexMarathi: '०६',
    path: '/gallery',
    labelMarathi: 'गॅलरी',
    inPrimaryHeader: false,
    pageTitleMarathi: 'गॅलरी — पुणे शहर गणित अध्यापक मंडळ',
    metaDescriptionMarathi:
      'गणित अध्यापक मंडळ व महामंडळाच्या उपक्रमांची, चर्चासत्रांची आणि विद्यार्थी सहभागाची छायाचित्रे.',
    editorialSubtitleMarathi: 'उपक्रम, चर्चासत्रे व समुदाय छायाचित्रे',
  },
  {
    id: 'news',
    indexMarathi: '०७',
    path: '/news',
    labelMarathi: 'बातम्या व सूचना',
    inPrimaryHeader: false,
    pageTitleMarathi: 'बातम्या व सूचना — पुणे शहर गणित अध्यापक मंडळ',
    metaDescriptionMarathi:
      'पुणे शहर गणित अध्यापक मंडळाच्या अधिकृत सूचना, परिपत्रके व अद्यतने.',
    editorialSubtitleMarathi: 'अधिकृत सूचना व परिपत्रके',
  },
  {
    id: 'contact',
    indexMarathi: '०८',
    path: '/contact',
    labelMarathi: 'संपर्क',
    inPrimaryHeader: false,
    pageTitleMarathi: 'संपर्क — पुणे शहर गणित अध्यापक मंडळ',
    metaDescriptionMarathi:
      'पुणे शहर गणित अध्यापक मंडळाशी संपर्क साधण्यासाठी अधिकृत माहिती.',
    editorialSubtitleMarathi: 'अधिकृत संवाद व संपर्क संदर्भ',
  },
];

export const PRIMARY_HEADER_LINKS = NAVIGATION_ROUTES.filter(
  (route) => route.inPrimaryHeader,
);

export function getRouteMeta(pathname: string): RouteNavItem {
  return (
    NAVIGATION_ROUTES.find((route) => route.path === pathname) ??
    NAVIGATION_ROUTES[0]
  );
}
