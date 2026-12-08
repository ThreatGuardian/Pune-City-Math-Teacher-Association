import type { ExamFaqItem, ExamProgram } from './types';

/**
 * Examinations & Results Content Registry
 *
 * Strictly grounded in verified official text from https://mgam.co.in/exam_info.php?id=1..4.
 * Zero invented examination dates, fees, registration deadlines, or results.
 */

export const EXAMINATIONS_INTRO = {
  leadMarathi:
    'महाराष्ट्र गणित अध्यापक महामंडळामार्फत (MGAM) विद्यार्थ्यांचे गणितीय संबोध दृढ करण्यासाठी आणि तार्किक विचारक्षमता विकसित करण्यासाठी चार स्तरीय गणित परीक्षा घेतल्या जातात. या परीक्षांचे सविस्तर वार्षिक वेळापत्रक, अर्ज भरण्याच्या तारखा व शुल्क दरवर्षी जून महिन्यात अधिकृत परिपत्रकाद्वारे जिल्हा प्रमुखांना कळविले जाते.',
  officialPolicyNoteMarathi:
    'या पानावर केवळ महाराष्ट्र गणित अध्यापक महामंडळाच्या अधिकृत संकेतस्थळावरून (mgam.co.in) पडताळलेली परीक्षा रचना दिलेली आहे. चालू शैक्षणिक वर्षाच्या निश्चित तारखा, शुल्क व पुणे शहर केंद्र तपशील अधिकृत परिपत्रक प्राप्त झाल्यानंतरच प्रकाशित केले जातील.',
  mgamExamPortalUrl: 'https://mgam.co.in/',
  mgamResultsUrl: 'https://mgam.co.in/sprdha.php',
} as const;

export const VERIFIED_MGAM_EXAMS: readonly ExamProgram[] = [
  {
    id: 'ganit-sambodh',
    indexMarathi: '०१',
    nameMarathi: 'गणित संबोध चाचणी',
    levelLabelMarathi: 'जिल्हा स्तरीय चाचणी (District Level)',
    targetClassesMarathi: 'इयत्ता ५ वी व इयत्ता ८ वी',
    schedulePatternMarathi: 'जिल्हा पातळीवर (महामंडळ धोरणानुसार २० ऑगस्टपर्यंत आयोजन)',
    formatMarathi: 'मूलभूत गणितीय संबोध दृढीकरणावर आधारित जिल्हास्तरीय चाचणी',
    mediumsMarathi: 'मराठी व इंग्रजी (मार्गदर्शिका दोन्ही माध्यमांत उपलब्ध)',
    descriptionMarathi:
      'गणिताचे ज्ञान पायरी-पायरीने ग्रहण केले जाते; एका इयत्तेतील संबोध अपूर्ण राहिल्यास पुढील संकल्पना समजण्यात अडचणी येतात. इयत्ता ५ वी व ८ वीमधील विद्यार्थ्यांचे मूलभूत गणितीय संबोध दृढ व्हावेत म्हणून जिल्हा मंडळामार्फत ही चाचणी आयोजित केली जाते.',
    publicationsMarathi: [
      'गणित संबोध मार्गदर्शिका — इयत्ता ५ वी (मराठी व इंग्रजी माध्यम)',
      'गणित संबोध मार्गदर्शिका — इयत्ता ८ वी (मराठी व इंग्रजी माध्यम)',
    ],
    organisingNoteMarathi: 'आयोजन: संबंधित जिल्हा गणित अध्यापक मंडळ (महामंडळ धोरणानुसार)',
    scope: 'mgam',
    sourceUrl: 'https://mgam.co.in/exam_info.php?id=1',
    status: 'verified',
  },
  {
    id: 'ganit-pravinya',
    indexMarathi: '०२',
    nameMarathi: 'गणित प्राविण्य परीक्षा',
    levelLabelMarathi: 'राज्यस्तरीय पहिला टप्पा (MATHEX – I Level)',
    targetClassesMarathi: 'इयत्ता ५ वी व इयत्ता ८ वी',
    schedulePatternMarathi: 'दरवर्षी डिसेंबरच्या पहिल्या रविवारी (दुपारी १२:०० ते ३:००)',
    formatMarathi:
      '१०० गुण · वेळ ३ तास · एकूण ३० प्रश्न (२ गुणांचे ७, ३ गुणांचे १०, ४ गुणांचे ९ व ५ गुणांचे ४ प्रश्न); प्रश्नपत्रिका व उत्तरपत्रिका स्वतंत्र',
    descriptionMarathi:
      'गणित प्रज्ञा स्पर्धेची पूर्वतयारी म्हणून ही परीक्षा महाराष्ट्रभर एकाच दिवशी व एकाच वेळी घेतली जाते. कोणतीही योग्य गणितीय रीत वापरून उदाहरणे सोडविण्याचे आणि विचार सुस्पष्टपणे मांडण्याचे कौशल्य यात आजमावले जाते. या परीक्षेतून पात्र ठरलेल्या विद्यार्थ्यांची निवड गणित प्रज्ञा स्पर्धेसाठी केली जाते.',
    publicationsMarathi: [
      'गणित प्राविण्य — इयत्ता ५ वी (महामंडळ प्रकाशन)',
      'गणित प्राविण्य — इयत्ता ८ वी (महामंडळ प्रकाशन)',
    ],
    organisingNoteMarathi:
      'प्रश्नपत्रिका महामंडळ परीक्षा समितीकडून व उत्तरपत्रिका तसेच परीक्षा केंद्रे जिल्हा मंडळामार्फत नियोजित केली जातात.',
    scope: 'mgam',
    sourceUrl: 'https://mgam.co.in/exam_info.php?id=2',
    status: 'verified',
  },
  {
    id: 'ganit-pradnya',
    indexMarathi: '०३',
    nameMarathi: 'गणित प्रज्ञा परीक्षा',
    levelLabelMarathi: 'राज्यस्तरीय दुसरा टप्पा (MATHEX – II Level)',
    targetClassesMarathi: 'गणित प्राविण्य परीक्षेतून पात्र ठरलेले इयत्ता ५ वी व ८ वीचे विद्यार्थी',
    schedulePatternMarathi: 'दरवर्षी फेब्रुवारीच्या पहिल्या रविवारी (दुपारी १२:०० ते २:००)',
    formatMarathi:
      '१०० गुण · वेळ २ तास · एकूण २० प्रश्न (३ गुणांचे ३, ४ गुणांचे ३, ५ गुणांचे ८, ६ गुणांचे ३ व ७ गुणांचे ३ प्रश्न); प्रश्नपत्रिका हीच उत्तरपत्रिका',
    descriptionMarathi:
      'गणित प्राविण्य परीक्षेतून प्रज्ञा स्पर्धेसाठी निवड झालेल्या विद्यार्थ्यांसाठी ही राज्यस्तरीय स्पर्धा प्रत्येक जिल्ह्यात एकाच वेळी घेतली जाते. विचारलेल्या प्रश्नांची सविस्तर स्पष्टीकरणासह उत्तरे प्रश्नांखाली दिलेल्या जागेत लिहावयाची असतात; कच्च्या कामासाठी शेवटी दोन कोरी पाने दिलेली असतात.',
    publicationsMarathi: ['गणित प्रज्ञा मार्गदर्शिका — इयत्ता ५ वी (महामंडळ प्रकाशन)'],
    organisingNoteMarathi: 'पात्र विद्यार्थ्यांची यादी जिल्हा मंडळामार्फत जानेवारीच्या पहिल्या आठवड्यात कळविली जाते.',
    scope: 'mgam',
    sourceUrl: 'https://mgam.co.in/exam_info.php?id=3',
    status: 'verified',
  },
  {
    id: 'ganit-parangat',
    indexMarathi: '०४',
    nameMarathi: 'गणित पारंगत परीक्षा',
    levelLabelMarathi: 'उच्चस्तरीय परीक्षा (PARANGAT EXAM)',
    targetClassesMarathi: 'इयत्ता १० वीचे विद्यार्थी',
    schedulePatternMarathi: 'वार्षिक आयोजन (निश्चित दिनांक महामंडळाच्या जूनमधील परिपत्रकानुसार)',
    formatMarathi: '१०० गुण · वेळ ३ तास · उच्च कौशल्यावर आधारित आव्हानात्मक प्रश्न',
    mediumsMarathi: 'मराठी व इंग्रजी माध्यम (प्रचलित एस.एस.सी. अभ्यासक्रमावर आधारित)',
    descriptionMarathi:
      'इयत्ता १० वीतील राष्ट्रीय प्रज्ञा शोध (NTS) व पुढील स्पर्धा परीक्षांच्या पूर्वतयारीसाठी तसेच शालेय व आव्हानात्मक गणितीय उदाहरणे सोडविण्याचे उच्च कौशल्य विकसित करण्यासाठी महामंडळ दरवर्षी गणित पारंगत परीक्षेचे आयोजन करते.',
    organisingNoteMarathi: 'अभ्यासक्रम, अर्ज तारखा व परीक्षा शुल्क जूनमधील अधिकृत परिपत्रकानुसार जाहीर केले जाते.',
    scope: 'mgam',
    sourceUrl: 'https://mgam.co.in/exam_info.php?id=4',
    status: 'verified',
  },
];

export const VERIFIED_EXAM_FAQS: readonly ExamFaqItem[] = [
  {
    id: 'faq-schedule-fees',
    questionMarathi: 'अर्ज भरण्याच्या निश्चित तारखा, परीक्षा शुल्क व केंद्रांची माहिती केव्हा जाहीर होते?',
    answerMarathi:
      'महाराष्ट्र गणित अध्यापक महामंडळाच्या अधिकृत धोरणानुसार सर्व परीक्षा व स्पर्धांचा कार्यक्रम, फॉर्म भरण्याच्या तारखा, परीक्षा फी व अभ्यासक्रमाची सविस्तर माहिती दरवर्षी जून महिन्यात परिपत्रकाद्वारे प्रत्येक जिल्ह्याच्या जिल्हाप्रमुखांना कळविली जाते.',
    scope: 'mgam',
    sourceUrl: 'https://mgam.co.in/exam_info.php?id=4',
    status: 'verified',
  },
  {
    id: 'faq-pradnya-eligibility',
    questionMarathi: 'गणित प्रज्ञा परीक्षेसाठी थेट अर्ज करता येतो का?',
    answerMarathi:
      'नाही. महामंडळाच्या नियमांनुसार केवळ गणित प्राविण्य परीक्षेतून (MATHEX-I) पात्र ठरलेले इयत्ता ५ वी व ८ वीचे विद्यार्थीच गणित प्रज्ञा स्पर्धेसाठी (MATHEX-II) पात्र असतात.',
    scope: 'mgam',
    sourceUrl: 'https://mgam.co.in/exam_info.php?id=3',
    status: 'verified',
  },
  {
    id: 'faq-solving-method',
    questionMarathi: 'गणित प्राविण्य परीक्षेत उदाहरण सोडविण्यासाठी ठराविक रीत बंधनकारक असते का?',
    answerMarathi:
      'महामंडळाच्या मार्गदर्शनानुसार गणित प्राविण्य परीक्षेत विद्यार्थ्याला कोणत्याही योग्य गणितीय रीतीने उदाहरणे सोडविण्याची मुभा असते; तार्किक विचार व अचूक मांडणीला महत्त्व दिले जाते.',
    scope: 'mgam',
    sourceUrl: 'https://mgam.co.in/exam_info.php?id=2',
    status: 'verified',
  },
  {
    id: 'faq-books',
    questionMarathi: 'परीक्षांच्या पूर्वतयारीसाठी महामंडळाची अधिकृत पुस्तके उपलब्ध आहेत का?',
    answerMarathi:
      'होय. महामंडळाच्या प्रकाशन समितीकडे ‘गणित संबोध मार्गदर्शिका (इ. ५ वी व ८ वी)’, ‘गणित प्राविण्य (इ. ५ वी व ८ वी)’ व ‘गणित प्रज्ञा मार्गदर्शिका’ ही पुस्तके अल्प दरात उपलब्ध असतात.',
    scope: 'mgam',
    sourceUrl: 'https://mgam.co.in/AboutUsInfo.php',
    status: 'verified',
  },
];

/**
 * CMS-ready future slots for verified documents, previous question papers, and result PDFs.
 * Intentionally empty until official authorised files are supplied — zero fake downloads.
 */
export interface ExamDocumentSlot {
  id: string;
  titleMarathi: string;
  examId: string;
  academicYearMarathi: string;
  fileUrl: string;
  scope: 'pune' | 'mgam';
  status: 'verified' | 'unpublished';
}

export const EXAM_DOCUMENTS: readonly ExamDocumentSlot[] = [];
