import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Star,
  Trash2,
  UserCheck,
} from 'lucide-react';
import type { BrandProfile, EstimatorSummary, Product, Review } from '../types';
import { api } from '../lib/api';

interface ReviewsAndVisitProps {
  brand: BrandProfile;
  reviews: Review[];
  moodboard: Product[];
  estimatorSummary: EstimatorSummary | null;
  preselectedSubject: string;
  onClearEstimator: () => void;
  onClearMoodboard: () => void;
}

export function ReviewsAndVisit({
  brand,
  reviews,
  moodboard,
  estimatorSummary,
  preselectedSubject,
  onClearEstimator,
  onClearMoodboard,
}: ReviewsAndVisitProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Gurugram');
  const [projectType, setProjectType] = useState(
    preselectedSubject || 'Corporate Office / Workspace Turnkey'
  );
  const [budgetTier, setBudgetTier] = useState('₹15L – ₹35L (Commercial / Turnkey)');
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    text: string;
    mailtoHref?: string;
  } | null>(null);

  const primaryEmail = brand.emails[0] || 'priyanshudhawan@gmail.com';

  React.useEffect(() => {
    if (preselectedSubject) {
      setProjectType(preselectedSubject);
    }
  }, [preselectedSubject]);

  const validateAndSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const digitsOnly = cleanPhone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setFeedback({ ok: false, text: 'Please enter your full name or company name (at least 2 characters).' });
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setFeedback({
        ok: false,
        text: 'Please enter a valid 10-digit mobile / WhatsApp number so Priyansh’s team can reach you.',
      });
      return;
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFeedback({ ok: false, text: 'Please enter a valid email address (e.g., team@company.com).' });
      return;
    }

    setSubmitting(true);
    try {
      const resp = await api.submitInquiry({
        client_name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        city: city.trim() || 'Gurugram',
        project_type: projectType,
        budget_tier: budgetTier,
        whatsapp_opt_in: whatsappOptIn,
        message: message.trim(),
        moodboard_items: moodboard.map((m) => ({
          id: m.id,
          title: m.title,
          category: m.category,
          price_label: m.price_label,
        })),
        estimator_summary: estimatorSummary,
      });

      const mailSubject = encodeURIComponent(`B2B Commercial Inquiry: ${projectType} — ${cleanName}`);
      const mailBody = encodeURIComponent(
        [
          `Hello ${brand.founderName},`,
          '',
          `Name / Company: ${cleanName}`,
          `Phone: ${cleanPhone}`,
          `Email: ${cleanEmail || 'Not specified'}`,
          `City / Site: ${city}`,
          `Scope: ${projectType}`,
          `Budget Tier: ${budgetTier}`,
          message.trim() ? `Brief: ${message.trim()}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      );

      setFeedback({
        ok: true,
        text: resp.message,
        mailtoHref: `mailto:${primaryEmail}?subject=${mailSubject}&body=${mailBody}`,
      });
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      onClearMoodboard();
      onClearEstimator();
    } catch (err) {
      setFeedback({ ok: false, text: err instanceof Error ? err.message : 'Unable to submit request.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="visit"
      className="scroll-mt-28 py-20 md:py-28 relative overflow-hidden bg-[#162E22]/65 border-t hairline noise"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Verified Reviews Grid */}
        <div className="mb-16 sm:mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow mb-3">
                <span>08 · Client &amp; Partner Voices</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3]">
                Trusted Across <span className="gold-text italic">Gurugram &amp; NCR</span>
              </h2>
            </div>

            <a
              href={brand.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline self-start md:self-auto"
            >
              View WoodSide by Priyali on Google Maps <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((rev) => (
              <article key={rev.id} className="card-luxe p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1 text-[#C8A45D]">
                      {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#C8A45D]" />
                      ))}
                    </div>
                    <span className="text-[10px] tracking-[0.18em] uppercase text-[#E5C98B]/80">{rev.source}</span>
                  </div>
                  <p className="text-sm text-[#F4EFE3]/90 leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
                </div>
                <div className="mt-5 pt-3 border-t hairline-soft flex items-center justify-between text-xs gap-2">
                  <span className="font-display text-base text-[#E5C98B]">{rev.reviewer_name}</span>
                  <span className="text-[#B4C0B7]">{rev.review_date || 'Verified Client'}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Dwarka Expressway HQ Card + B2B Consultation Form */}
        <div className="grid lg:grid-cols-[0.95fr_1.15fr] gap-8 items-start">
          {/* Dwarka Expressway Location, Owner & Hours Card */}
          <div className="card-luxe p-6 sm:p-9 space-y-6">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8A45D]">Dwarka Expressway Headquarters</p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">
                Visit WoodSide by Priyali (Woodside Habitat) — Sector 104
              </h3>
              <p className="text-xs sm:text-sm text-[#B4C0B7] mt-2 leading-relaxed">
                Meet Priyansh Dhawan &amp; our engineering team to review B2B commercial BOQs, developer finishes,
                modular kitchens, walk-in wardrobes, and contract furniture prototypes inside our 10,000 sq. ft. setup.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t hairline-soft text-sm">
              <div className="flex items-start gap-3">
                <UserCheck className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D]">Founder &amp; Managing Director</p>
                  <p className="text-[#F4EFE3] mt-0.5 font-medium">{brand.founderName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D]">Studio &amp; Plant Address</p>
                  <p className="text-[#F4EFE3] mt-0.5 leading-relaxed">{brand.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D]">Opening Hours</p>
                  <p className="text-[#F4EFE3] mt-0.5">{brand.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D]">Direct Commercial Lines</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-1">
                    {brand.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/[^+\d]/g, '')}`}
                        className="text-[#E5C98B] hover:underline font-medium"
                      >
                        {ph}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D]">Direct Owner Email</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                    {brand.emails.map((em) => (
                      <a key={em} href={`mailto:${em}`} className="text-[#E5C98B] hover:underline break-all">
                        {em}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map + Directions Button */}
            <div className="rounded-2xl border hairline bg-[#0B1711] p-3.5 space-y-3">
              <div className="rounded-xl overflow-hidden border hairline-soft aspect-[16/9] bg-[#11241B]">
                <iframe
                  title="Woodside Habitat Location Map — Plot No. 111, Sector 104, Dwarka Expressway, Gurugram"
                  src="https://www.google.com/maps?q=Plot+No.+111,+Sector+104,+Dwarka+Expressway,+Gurugram,+Haryana&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <a
                href={brand.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline w-full"
              >
                Open Directions in Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* B2B Commercial Consultation & Site Visit Form */}
          <form onSubmit={validateAndSubmit} noValidate className="card-luxe p-6 sm:p-9 space-y-5">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8A45D]">
                B2B Commercial Desk · Recipient: {primaryEmail}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">
                Request a Commercial Quote or Site Visit
              </h3>
            </div>

            {/* Attached Shortlist / Estimator Pills */}
            {(moodboard.length > 0 || estimatorSummary) && (
              <div className="p-4 rounded-2xl bg-[#11241B] border hairline space-y-2">
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#E5C98B]">
                  Attached to Your Commercial Brief
                </p>
                {moodboard.length > 0 && (
                  <div className="flex items-center justify-between gap-2 text-xs text-[#F4EFE3]">
                    <span>
                      Shortlisted Systems ({moodboard.length}): {moodboard.map((m) => m.title).join(', ')}
                    </span>
                    <button type="button" onClick={onClearMoodboard} className="text-[#B4C0B7] hover:text-[#E5C98B]">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
                {estimatorSummary && (
                  <div className="flex items-center justify-between gap-2 text-xs text-[#C8A45D]">
                    <span>
                      BOQ Spec: {estimatorSummary.spaceType} ({estimatorSummary.areaSqft.toLocaleString('en-IN')} sq.
                      ft.) · ₹{(estimatorSummary.estimateMin / 100000).toFixed(2)}L–₹
                      {(estimatorSummary.estimateMax / 100000).toFixed(2)}L
                    </span>
                    <button type="button" onClick={onClearEstimator} className="text-[#B4C0B7] hover:text-[#E5C98B]">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                  Full Name / Organization *
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or company"
                  className="w-full rounded-xl bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                  Phone / WhatsApp (10 Digits) *
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 88222 XXXXX"
                  className="w-full rounded-xl bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                  Business / Personal Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                  Site Location / City
                </label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Dwarka Expressway / Gurugram / NCR"
                  className="w-full rounded-xl bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                  Project Scope
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full rounded-xl bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                >
                  <option>Corporate Office / Workspace Turnkey</option>
                  <option>Luxury Salon &amp; Studio Fit-Out</option>
                  <option>Mall Showroom / Retail Fixture System</option>
                  <option>Developer Clubhouse / Sample Flat BOQ</option>
                  <option>Modular Kitchen &amp; Executive Pantry</option>
                  <option>Walk-In Wardrobes &amp; Bespoke Furniture</option>
                  <option>Schedule Site Visit with Priyansh Dhawan</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                  Estimated Project Budget
                </label>
                <select
                  value={budgetTier}
                  onChange={(e) => setBudgetTier(e.target.value)}
                  className="w-full rounded-xl bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                >
                  <option>₹5L – ₹15L (Boutique Studio / Modular)</option>
                  <option>₹15L – ₹35L (Commercial / Turnkey)</option>
                  <option>₹35L – ₹75L (Office Floor / Salon Chain)</option>
                  <option>₹75L+ (Developer / Mall Flagship BOQ)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                Commercial Area, Developer Project or Custom Brief
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share square footage, commercial sector (office/salon/retail), target handover date, or developer BOQ details..."
                className="w-full rounded-xl bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
              />
            </div>

            <label className="flex items-center gap-2.5 text-xs text-[#B4C0B7] cursor-pointer">
              <input
                type="checkbox"
                checked={whatsappOptIn}
                onChange={(e) => setWhatsappOptIn(e.target.checked)}
                className="w-4 h-4 accent-[#C8A45D] rounded"
              />
              <span>Send B2B commercial portfolio &amp; BOQ estimate directly on WhatsApp</span>
            </label>

            {feedback && (
              <div
                role="status"
                className={`p-4 rounded-2xl border text-xs space-y-2.5 ${
                  feedback.ok
                    ? 'border-[#C8A45D] bg-[#264D38]/45 text-[#E5C98B]'
                    : 'border-red-400/60 bg-red-950/45 text-red-200'
                }`}
              >
                <div className="flex items-start gap-2">
                  {feedback.ok ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#C8A45D]" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-300" />
                  )}
                  <span>{feedback.text}</span>
                </div>
                {feedback.ok && feedback.mailtoHref && (
                  <a
                    href={feedback.mailtoHref}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#11241B] border border-[#C8A45D]/50 text-[11px] text-[#E5C98B] hover:border-[#E5C98B]"
                  >
                    <Mail className="w-3.5 h-3.5" /> Open Email Draft to {primaryEmail}
                  </a>
                )}
              </div>
            )}

            <button type="submit" disabled={submitting} className="btn btn-gold w-full disabled:opacity-60">
              {submitting ? 'Submitting Request...' : 'Request Commercial Quote & Callback'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
