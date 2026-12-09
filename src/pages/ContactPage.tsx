import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { CONTACT_PAGE_CONFIG, MGAM_PARENT_CONTACTS } from '../content/contact';
import { SITE_IDENTITY } from '../content/navigation';
import { EditorialReveal } from '../motion/primitives';

interface ContactFormValues {
  name: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
  /** Hidden honeypot field for basic client-side spam protection */
  website: string;
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  mobile: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_PATTERN = /^[0-9+\-\s()]{10,15}$/;

export default function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formState, setFormState] = useState<'idle' | 'validated_preview' | 'spam_blocked'>('idle');
  const formLoadedAtRef = useRef<number>(Date.now());

  const verifiedMgamContacts = MGAM_PARENT_CONTACTS.filter(
    (c) => c.status === 'verified',
  );

  const validate = (data: ContactFormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim()) {
      nextErrors.name = 'कृपया आपले पूर्ण नाव नोंदवा.';
    } else if (data.name.trim().length < 2) {
      nextErrors.name = 'नावामध्ये किमान २ अक्षरे असणे आवश्यक आहे.';
    }

    if (!data.email.trim()) {
      nextErrors.email = 'कृपया वैध ईमेल पत्ता नोंदवा.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'ईमेल पत्त्याचे स्वरूप अचूक नाही (उदा. name@example.com).';
    }

    if (data.mobile.trim() && !MOBILE_PATTERN.test(data.mobile.trim())) {
      nextErrors.mobile = 'कृपया वैध १० अंकी मोबाईल क्रमांक नोंदवा.';
    }

    if (!data.subject.trim()) {
      nextErrors.subject = 'कृपया संपर्काचा विषय नोंदवा.';
    } else if (data.subject.trim().length < 3) {
      nextErrors.subject = 'विषय किमान ३ अक्षरांचा असावा.';
    }

    if (!data.message.trim()) {
      nextErrors.message = 'कृपया आपला संदेश सविस्तर लिहा.';
    } else if (data.message.trim().length < 10) {
      nextErrors.message = 'कृपया संदेश किमान १० अक्षरांचा लिहा.';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (formState !== 'idle') setFormState('idle');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Spam protection check 1: hidden honeypot field filled by automated bots
    if (values.website.trim().length > 0) {
      setFormState('spam_blocked');
      return;
    }

    // Spam protection check 2: minimum realistic human fill duration (1.5s)
    if (Date.now() - formLoadedAtRef.current < 1500) {
      setFormState('spam_blocked');
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFormState('idle');
      return;
    }

    setErrors({});
    // Honestly indicate frontend validation succeeded without claiming an email was sent
    setFormState('validated_preview');
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setFormState('idle');
    formLoadedAtRef.current = Date.now();
  };

  return (
    <main className="bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      <PageIntro
        indexMarathi="०८"
        subtitleMarathi="अधिकृत संवाद व संपर्क संदर्भ"
        titleMarathi="संपर्क"
        leadMarathi={CONTACT_PAGE_CONFIG.introMarathi}
      />

      <section className="editorial-container py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* LEFT COLUMN — Verified Parent Contacts & Pune Contact Verification Governance */}
          <EditorialReveal className="min-w-0 space-y-12 lg:col-span-5">
            {/* Pune Mandal Official Contact Status (No Invented Address/Phone/Map) */}
            <div>
              <p className="text-[0.825rem] text-[var(--color-brand-teal-deep)]">
                पुणे शहर स्तर
              </p>
              <h2 className="type-heading mt-2 text-[var(--color-ink-primary)]">
                {SITE_IDENTITY.nameMarathi}
              </h2>
              <div className="mt-5 border border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)] p-6">
                <p className="text-[0.95rem] leading-[1.8] text-[var(--color-ink-secondary)]">
                  {CONTACT_PAGE_CONFIG.puneContactStatus.noticeMarathi}
                </p>
              </div>
            </div>

            {/* Verified Maharashtra Ganit Adhyapak Mahamandal Parent Reference */}
            <div className="border-t border-[var(--color-border-hairline)] pt-10">
              <p className="text-[0.825rem] text-[var(--color-brand-coral)]">
                संलग्न मूळ संस्था · महाराष्ट्र स्तर (MGAM)
              </p>
              <h2 className="type-heading mt-2 text-[var(--color-ink-primary)]">
                महाराष्ट्र गणित अध्यापक महामंडळ संदर्भ
              </h2>

              <dl className="mt-6 divide-y divide-[var(--color-border-hairline)] border-t border-b border-[var(--color-border-hairline)]">
                {verifiedMgamContacts.map((channel) => (
                  <div key={channel.id} className="py-5">
                    <dt className="text-[0.825rem] text-[var(--color-ink-muted)]">
                      {channel.roleMarathi}
                    </dt>
                    {channel.personNameMarathi && (
                      <dd className="mt-1 text-[0.975rem] text-[var(--color-ink-primary)]">
                        {channel.personNameMarathi}
                      </dd>
                    )}
                    <dd className="mt-1 text-[0.95rem] leading-[1.7] text-[var(--color-ink-secondary)] [overflow-wrap:anywhere]">
                      {channel.detailMarathi}
                    </dd>
                    {channel.timingsMarathi && (
                      <dd className="mt-1 text-[0.825rem] text-[var(--color-ink-muted)]">
                        संपर्क वेळ · {channel.timingsMarathi}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>

              <a
                href="https://mgam.co.in/contact.php"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex items-center gap-1.5 text-[0.9rem] text-[var(--color-ink-primary)] hover:text-[var(--color-brand-coral)]"
              >
                <span>महामंडळ अधिकृत संपर्क पान (mgam.co.in)</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </a>
            </div>
          </EditorialReveal>

          {/* RIGHT COLUMN — Accessible Marathi Contact Form (Steady, Zero Input Distraction) */}
          <div className="min-w-0 lg:col-span-7 lg:pl-6">
            <p className="text-[0.825rem] text-[var(--color-ink-muted)]">
              चौकशी व संदेश नोंदणी
            </p>
            <h2 className="type-heading mt-2 text-[var(--color-ink-primary)]">
              संपर्क फॉर्म
            </h2>

            {/* Honest Backend Status Notice on Warm Sand Surface */}
            <div className="mt-5 bg-[var(--color-surface-sand)] px-5 py-4 text-[0.9rem] leading-[1.75] text-[var(--color-ink-primary)]">
              {CONTACT_PAGE_CONFIG.backendIntegrationNoteMarathi}
            </div>

            {formState === 'validated_preview' ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 border border-[var(--color-brand-teal)] bg-[var(--color-surface-subtle)] p-6 sm:p-8"
              >
                <h3 className="font-heading text-[1.25rem] text-[var(--color-ink-primary)]">
                  फॉर्म पडताळणी पूर्ण झाली (बॅकएंड जोडणी प्रलंबित)
                </h3>
                <p className="type-body mt-3 text-[var(--color-ink-secondary)]">
                  आपण भरलेली सर्व माहिती अचूकरीत्या पडताळली गेली आहे. तथापि, या संकेतस्थळास
                  ईमेल किंवा सर्व्हर बॅकएंड सेवा अद्याप जोडलेली नसल्याने हा संदेश सध्या प्रत्यक्षात
                  पाठविला गेलेला नाही. अधिकृत बॅकएंड जोडणीनंतर थेट संदेश पाठविण्याची सुविधा
                  सक्रिय होईल.
                </p>

                <dl className="mt-6 space-y-2 border-t border-[var(--color-border-hairline)] pt-5 text-[0.9rem]">
                  <div>
                    <dt className="inline text-[var(--color-ink-muted)]">नाव · </dt>
                    <dd className="inline text-[var(--color-ink-primary)]">{values.name}</dd>
                  </div>
                  <div>
                    <dt className="inline text-[var(--color-ink-muted)]">ईमेल · </dt>
                    <dd className="inline text-[var(--color-ink-primary)]">{values.email}</dd>
                  </div>
                  <div>
                    <dt className="inline text-[var(--color-ink-muted)]">विषय · </dt>
                    <dd className="inline text-[var(--color-ink-primary)]">{values.subject}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex min-h-[44px] items-center bg-[var(--color-ink-primary)] px-6 py-2.5 text-[0.9rem] text-[var(--color-canvas)] transition-colors duration-200 hover:bg-[var(--color-brand-coral)] cursor-pointer"
                >
                  फॉर्म पुन्हा भरा
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 space-y-6"
              >
                {/* Hidden Honeypot Anti-Spam Input */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">संकेतस्थळ (रिकामे ठेवा)</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => handleFieldChange('website', e.target.value)}
                  />
                </div>

                {formState === 'spam_blocked' && (
                  <div
                    role="alert"
                    className="border border-[var(--color-brand-coral)] bg-[var(--color-surface-subtle)] p-4 text-[0.9rem] text-[var(--color-ink-primary)]"
                  >
                    फॉर्म सबमिशन तपासणी पूर्ण होऊ शकली नाही. कृपया काही क्षण थांबून पुन्हा प्रयत्न करा.
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[0.925rem] text-[var(--color-ink-primary)]"
                  >
                    नाव <span className="text-[var(--color-brand-coral)]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-2 block w-full border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-4 py-3 text-[0.975rem] text-[var(--color-ink-primary)] transition-colors duration-200 focus:border-[var(--color-ink-primary)]"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-[0.85rem] text-[var(--color-brand-coral)]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[0.925rem] text-[var(--color-ink-primary)]"
                    >
                      ईमेल <span className="text-[var(--color-brand-coral)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-2 block w-full border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-4 py-3 text-[0.975rem] text-[var(--color-ink-primary)] transition-colors duration-200 focus:border-[var(--color-ink-primary)]"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-[0.85rem] text-[var(--color-brand-coral)]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-mobile"
                      className="block text-[0.925rem] text-[var(--color-ink-primary)]"
                    >
                      मोबाईल क्रमांक <span className="text-[0.825rem] text-[var(--color-ink-muted)]">(ऐच्छिक)</span>
                    </label>
                    <input
                      id="contact-mobile"
                      name="mobile"
                      type="tel"
                      autoComplete="tel"
                      value={values.mobile}
                      onChange={(e) => handleFieldChange('mobile', e.target.value)}
                      aria-invalid={Boolean(errors.mobile)}
                      aria-describedby={errors.mobile ? 'contact-mobile-error' : undefined}
                      className="mt-2 block w-full border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-4 py-3 text-[0.975rem] text-[var(--color-ink-primary)] transition-colors duration-200 focus:border-[var(--color-ink-primary)]"
                    />
                    {errors.mobile && (
                      <p
                        id="contact-mobile-error"
                        role="alert"
                        className="mt-1.5 text-[0.85rem] text-[var(--color-brand-coral)]"
                      >
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[0.925rem] text-[var(--color-ink-primary)]"
                  >
                    विषय <span className="text-[var(--color-brand-coral)]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className="mt-2 block w-full border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-4 py-3 text-[0.975rem] text-[var(--color-ink-primary)] transition-colors duration-200 focus:border-[var(--color-ink-primary)]"
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-[0.85rem] text-[var(--color-brand-coral)]"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[0.925rem] text-[var(--color-ink-primary)]"
                  >
                    संदेश <span className="text-[var(--color-brand-coral)]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-2 block w-full border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-4 py-3 text-[0.975rem] leading-[1.75] text-[var(--color-ink-primary)] transition-colors duration-200 focus:border-[var(--color-ink-primary)]"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-[0.85rem] text-[var(--color-brand-coral)]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center bg-[var(--color-ink-primary)] px-7 py-3 text-[0.95rem] text-[var(--color-canvas)] transition-colors duration-200 hover:bg-[var(--color-brand-coral)] cursor-pointer"
                  >
                    माहिती पडताळून पहा
                  </button>

                  <p className="text-[0.8rem] text-[var(--color-ink-muted)]">
                    <span className="text-[var(--color-brand-coral)]">*</span> आवश्यक क्षेत्रे
                  </p>
                </div>

                <p className="border-t border-[var(--color-border-hairline)] pt-5 text-[0.825rem] leading-[1.7] text-[var(--color-ink-muted)]">
                  {CONTACT_PAGE_CONFIG.spamProtectionNoteMarathi}
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
