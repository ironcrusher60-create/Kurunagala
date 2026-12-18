import {CheckCircle2, Globe, Mail, Send} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {TRANSLATIONS} from '../data/translations';
import {useReveal} from '../hooks/useReveal';
import type {
  ContactFormErrors,
  ContactFormState,
  Language,
  SubmittedInquiry,
} from '../types/portal';
import {hasFormErrors, validateContactForm} from '../utils/portalLogic';

interface ContactSectionProps {
  lang: Language;
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection({lang}: ContactSectionProps) {
  const t = TRANSLATIONS[lang];
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const {ref, visible} = useReveal<HTMLElement>();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(form, lang);
    setErrors(nextErrors);

    if (hasFormErrors(nextErrors)) {
      return;
    }

    const entry: SubmittedInquiry = {
      id: `inq-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      submittedAt: new Date().toISOString(),
    };
    setSubmitted((prev) => [entry, ...prev]);
    setShowSuccess(true);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const latest = submitted[0];

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-20 sm:py-24 lg:py-28 bg-[#F4F8FC] border-t border-slate-200/80 reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: independent notice, website info, social links */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#0369A1] tracking-wide mb-3">
                {t.contact.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
                {t.contact.heading}
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                {t.contact.lead}
              </p>
            </div>

            {/* Clear independent-project disclaimer (subtle all-around hairline border, no thick left bar) */}
            <div className="p-6 rounded-xl bg-white border border-slate-200/90">
              <h3 className="text-sm font-semibold text-[#0B1F3A]">
                {t.contact.disclaimerTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.contact.disclaimerBody}
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#0B1F3A] mb-3">
                {t.contact.infoTitle}
              </h3>
              <dl className="divide-y divide-slate-200/80">
                {t.contact.infoItems.map((item) => (
                  <div key={item.label} className="py-3">
                    <dt className="text-xs text-slate-500">{item.label}</dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#0B1F3A]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
                {t.contact.socialTitle}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{t.contact.socialNote}</p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm font-medium text-[#0369A1]">
                <a
                  href="#home"
                  className="inline-flex items-center gap-1.5 hover:text-[#0B1F3A] transition-colors"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span>@discoverkurunegala</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 hover:text-[#0B1F3A] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>info@kurunegala-guide.example</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: validated contact form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 lg:p-10 rounded-xl bg-white border border-slate-200/90">
              {showSuccess && latest ? (
                <div className="py-6 space-y-5" role="status" aria-live="polite">
                  <div className="inline-flex items-center gap-2 text-[#15803D] font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>{t.contact.form.successTitle}</span>
                  </div>
                  <p className="text-base text-slate-700 leading-relaxed">
                    {t.contact.form.successBody.replace('{name}', latest.name)}
                  </p>
                  <p className="text-sm text-slate-500 tabular-nums">
                    {t.contact.form.recordedCount}:{' '}
                    <span className="font-semibold text-[#0B1F3A]">{submitted.length}</span>
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setShowSuccess(false)}
                      className="px-5 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-[#133159] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {t.contact.form.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#0B1F3A] mb-2"
                      >
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({...prev, name: e.target.value}));
                          if (errors.name) {
                            setErrors((prev) => ({...prev, name: undefined}));
                          }
                        }}
                        placeholder={t.contact.form.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm text-[#0B1F3A] placeholder:text-slate-400 bg-white transition-colors ${
                          errors.name
                            ? 'border-red-600 focus-visible:outline-red-600'
                            : 'border-slate-300 hover:border-slate-400'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#0B1F3A] mb-2"
                      >
                        {t.contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({...prev, email: e.target.value}));
                          if (errors.email) {
                            setErrors((prev) => ({...prev, email: undefined}));
                          }
                        }}
                        placeholder={t.contact.form.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm text-[#0B1F3A] placeholder:text-slate-400 bg-white transition-colors ${
                          errors.email
                            ? 'border-red-600 focus-visible:outline-red-600'
                            : 'border-slate-300 hover:border-slate-400'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#0B1F3A] mb-2"
                    >
                      {t.contact.form.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm((prev) => ({...prev, subject: e.target.value}))}
                      placeholder={t.contact.form.subjectPlaceholder}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 hover:border-slate-400 text-sm text-[#0B1F3A] placeholder:text-slate-400 bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0B1F3A] mb-2"
                    >
                      {t.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, message: e.target.value}));
                        if (errors.message) {
                          setErrors((prev) => ({...prev, message: undefined}));
                        }
                      }}
                      placeholder={t.contact.form.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm text-[#0B1F3A] placeholder:text-slate-400 bg-white transition-colors resize-y ${
                        errors.message
                          ? 'border-red-600 focus-visible:outline-red-600'
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.contact.form.submit}</span>
                    </button>
                    {submitted.length > 0 && (
                      <span className="text-xs text-slate-500 tabular-nums">
                        {t.contact.form.recordedCount}: {submitted.length}
                      </span>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
