import { useState, useEffect, type FormEvent } from 'react';
import {
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Clock,
  ArrowRight,
  X,
} from 'lucide-react';
import { BUDGET_RANGES, BUSINESS_CONTACT, buildWhatsAppUrl } from '../data/projects';
import type { Lead, LeadPrefill, NewLeadInput, ProjectType } from '../types';
import { Reveal } from './MotionPrimitives';

interface ContactSectionProps {
  onSubmitLead: (input: NewLeadInput) => Lead;
  prefill: LeadPrefill | null;
  onClearPrefill: () => void;
  onOpenAdmin: () => void;
}

const PROJECT_TYPES: ProjectType[] = [
  'Custom Villa',
  'Multi-Story Residence',
  'Modern Bungalow',
  'Renovation & Extension',
];

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactSection({
  onSubmitLead,
  prefill,
  onClearPrefill,
  onOpenAdmin,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>('Custom Villa');
  const [plotLocation, setPlotLocation] = useState('');
  const [plotAreaSqFt, setPlotAreaSqFt] = useState('');
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[1]);
  const [message, setMessage] = useState('');
  const [referencedProject, setReferencedProject] = useState<string | undefined>(undefined);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedLead, setSubmittedLead] = useState<Lead | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setSubmittedLead(null);
    setProjectType(prefill.projectType);
    setReferencedProject(prefill.referencedProject);
    setMessage(prefill.message);
  }, [prefill]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      next.phone = 'Enter a valid 10-digit mobile or WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share a brief note about your plot or project goals.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const created = onSubmitLead({
      fullName,
      phone,
      email,
      projectType,
      plotLocation,
      plotAreaSqFt,
      budgetRange,
      message,
      source: referencedProject ? 'Project Inquiry' : 'Website Form',
      referencedProject,
    });

    setSubmittedLead(created);
    setErrors({});
    setFullName('');
    setPhone('');
    setEmail('');
    setPlotLocation('');
    setPlotAreaSqFt('');
    setMessage('');
    setReferencedProject(undefined);
    onClearPrefill();
  };

  const directWhatsAppHref = buildWhatsAppUrl(
    'Hello Aarjay Homes, I would like to discuss building a custom home in Ernakulam and schedule a site consultation.'
  );

  return (
    <section id="contact" className="bg-white py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#1E40AF] mb-2">Contact Us &amp; Leads</p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-[#0B2545]">
            Start your custom home brief with our Ernakulam engineering team.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Share your plot location and requirements below. A senior Aarjay Homes coordinator
            responds within one business day with a feasibility checklist and consultation slot.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Architectural Navy Contact Column with Official Logo Banner */}
          <Reveal className="lg:col-span-5 bg-[#0B2545] text-white rounded-lg overflow-hidden flex flex-col justify-between">
            {/* Official Aarjay Homes Logo Banner */}
            <div className="bg-[#1F566B] border-b border-white/15 px-4 py-3">
              <img
                src={BUSINESS_CONTACT.logoBannerUrl}
                alt="Aarjay Homes Pvt. Ltd. — Quality meets expectations, Emgee Square, M. G. Road, Ernakulam"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain rounded"
              />
            </div>

            <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {BUSINESS_CONTACT.legalName} — Consultation Office
                </h3>
                <p className="mt-2 text-sm text-blue-100/80 leading-relaxed">
                  Visit our M. G. Road studio to inspect material samples, itemized INR bills of
                  quantities, and structural warranty terms in person.
                </p>

                <dl className="mt-7 space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-blue-300 shrink-0 mt-1" />
                    <div>
                      <dt className="text-xs font-mono text-blue-200/75">Office Address</dt>
                      <dd className="mt-0.5 text-white leading-relaxed">
                        {BUSINESS_CONTACT.officeAddress}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-blue-300 shrink-0 mt-1" />
                    <div>
                      <dt className="text-xs font-mono text-blue-200/75">Direct Phone / WhatsApp</dt>
                      <dd className="mt-0.5">
                        <a
                          href={BUSINESS_CONTACT.phoneHref}
                          className="text-white hover:text-blue-200 transition-colors font-mono tabular-nums"
                        >
                          {BUSINESS_CONTACT.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-4 h-4 text-blue-300 shrink-0 mt-1" />
                    <div>
                      <dt className="text-xs font-mono text-blue-200/75">Project Inquiries</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${BUSINESS_CONTACT.email}`}
                          className="text-white hover:text-blue-200 transition-colors break-all"
                        >
                          {BUSINESS_CONTACT.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Instagram className="w-4 h-4 text-blue-300 shrink-0 mt-1" />
                    <div>
                      <dt className="text-xs font-mono text-blue-200/75">Official Instagram</dt>
                      <dd className="mt-0.5">
                        <a
                          href={BUSINESS_CONTACT.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-blue-200 transition-colors underline underline-offset-4 decoration-blue-300/60"
                        >
                          {BUSINESS_CONTACT.instagramHandle}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-4 h-4 text-blue-300 shrink-0 mt-1" />
                    <div>
                      <dt className="text-xs font-mono text-blue-200/75">Office Hours</dt>
                      <dd className="mt-0.5 text-white">{BUSINESS_CONTACT.officeHours}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp Now</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Leads Capture Form */}
          <Reveal delay={0.1} className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-7 sm:p-9">
            {submittedLead ? (
              <div className="h-full flex flex-col justify-center py-6">
                <div className="inline-flex items-center gap-2.5 text-[#15803D] mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    INQUIRY RECORDED · {submittedLead.id}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0B2545]">
                  Thank you, {submittedLead.fullName}. Your consultation brief is logged.
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Our Ernakulam engineering coordinator has received your inquiry for a{' '}
                  <span className="font-semibold text-slate-900">{submittedLead.projectType}</span>{' '}
                  ({submittedLead.budgetRange}) and will contact you at{' '}
                  <span className="font-mono text-slate-900">{submittedLead.phone}</span>.
                </p>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Aarjay Homes, I just submitted inquiry ${submittedLead.id} (${submittedLead.projectType}, ${submittedLead.budgetRange}) for ${submittedLead.plotLocation}. Looking forward to speaking.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Summary on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#0B2545] border border-slate-300 hover:border-[#0B2545] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Manage in Admin Panel</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedLead(null)}
                    className="text-sm font-medium text-slate-600 hover:text-[#0B2545] px-2 py-2 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <h3 className="font-display text-lg font-semibold text-[#0B2545]">
                    Request a Custom Build Consultation
                  </h3>
                  <span className="text-xs text-slate-500">All inquiries sync to Admin Panel</span>
                </div>

                {referencedProject && (
                  <div className="flex items-center justify-between gap-3 bg-[#F8FAFC] border border-slate-200 rounded-md px-4 py-2.5 text-xs text-slate-700">
                    <span>
                      Referenced project:{' '}
                      <strong className="font-semibold text-[#0B2545]">{referencedProject}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setReferencedProject(undefined);
                        onClearPrefill();
                      }}
                      aria-label="Clear referenced project"
                      className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g. Arun & Lakshmi Menon"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF] ${
                        errors.fullName ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Mobile / WhatsApp Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+91 98470 12345"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF] ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="name@example.in"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF] ${
                        errors.email ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-type"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Project Type
                    </label>
                    <select
                      id="lead-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value as ProjectType)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="lead-location"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Plot Location
                    </label>
                    <input
                      id="lead-location"
                      type="text"
                      value={plotLocation}
                      onChange={(e) => setPlotLocation(e.target.value)}
                      placeholder="e.g. Kakkanad, Kochi"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-area"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Approx. Built Area
                    </label>
                    <input
                      id="lead-area"
                      type="text"
                      value={plotAreaSqFt}
                      onChange={(e) => setPlotAreaSqFt(e.target.value)}
                      placeholder="e.g. 3,400 sq.ft"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-budget"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Estimated Budget (INR)
                    </label>
                    <select
                      id="lead-budget"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-message"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Project Requirements &amp; Target Timeline <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="lead-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share your plot size in cents, number of bedrooms, architectural style, or planned start date."
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF] resize-y ${
                      errors.message ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Your inquiry is handled directly by {BUSINESS_CONTACT.legalName}.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#0B2545] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                  >
                    Submit Project Inquiry
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
