import React, { useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone, Star, Trash2 } from 'lucide-react';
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
  const [projectType, setProjectType] = useState(preselectedSubject || 'Modular Kitchen & Wardrobe');
  const [budgetTier, setBudgetTier] = useState('₹5L – ₹15L');
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  React.useEffect(() => {
    if (preselectedSubject) {
      setProjectType(preselectedSubject);
    }
  }, [preselectedSubject]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const resp = await api.submitInquiry({
        client_name: name,
        email,
        phone,
        city,
        project_type: projectType,
        budget_tier: budgetTier,
        whatsapp_opt_in: whatsappOptIn,
        message,
        moodboard_items: moodboard.map((m) => ({
          id: m.id,
          title: m.title,
          category: m.category,
          price_label: m.price_label,
        })),
        estimator_summary: estimatorSummary,
      });
      setFeedback({ ok: true, text: resp.message });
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
    <section id="visit" className="scroll-mt-28 py-24 md:py-32 relative overflow-hidden bg-[#162E22]/65 border-t hairline noise">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Verified Reviews Grid */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow mb-3">
                <span>08 · Client Voices &amp; Google Reviews</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3]">
                Trusted Across <span className="gold-text italic">Gurugram &amp; India</span>
              </h2>
            </div>

            <a
              href={brand.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              View Woodside by Priyali on Google Maps <ExternalLink className="w-3.5 h-3.5" />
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
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#E5C98B]/80">{rev.source}</span>
                  </div>
                  <p className="text-sm text-[#F4EFE3]/90 leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
                </div>
                <div className="mt-5 pt-3 border-t hairline-soft flex items-center justify-between text-xs">
                  <span className="font-display text-base text-[#E5C98B]">{rev.reviewer_name}</span>
                  <span className="text-[#B4C0B7]">{rev.review_date || 'Verified Client'}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Studio Visit Map Card + Consultation Form */}
        <div className="grid lg:grid-cols-[0.95fr_1.15fr] gap-8 items-start">
          {/* Google Business Profile & MG Road Showroom Card */}
          <div className="card-luxe p-7 sm:p-9 space-y-6">
            <div>
              <p className="text-[10px] tracking-[0.32em] uppercase text-[#C8A45D]">Google Business Profile</p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">
                Visit Our MG Road Experience Studio
              </h3>
              <p className="text-xs sm:text-sm text-[#B4C0B7] mt-2 leading-relaxed">
                Inspect full-scale modular kitchens, walk-in wardrobes, Maharaja accent chairs, curved sofas, and over 1,200 curtain textiles in person.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t hairline-soft text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D]">Showroom Address</p>
                  <p className="text-[#F4EFE3] mt-0.5 leading-relaxed">{brand.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D]">Studio Hours</p>
                  <p className="text-[#F4EFE3] mt-0.5">{brand.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D]">Direct Studio Concierge</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-0.5">
                    {brand.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/[^+\d]/g, '')}`}
                        className="text-[#E5C98B] hover:underline"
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
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D]">Design Desk Mail</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-0.5">
                    {brand.emails.map((em) => (
                      <a key={em} href={`mailto:${em}`} className="text-[#E5C98B] hover:underline">
                        {em}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Map Link Frame */}
            <div className="border hairline bg-[#0B1711] p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] tracking-[0.24em] uppercase text-[#C8A45D]">
                  Plus Code: F3C3+R2 Gurugram · 28.4721° N, 77.0526° E
                </span>
                <span className="text-[10px] text-[#E5C98B]">41+ GBP Photos</span>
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

          {/* Consultation & Quote Form */}
          <form onSubmit={handleSubmit} className="card-luxe p-7 sm:p-9 space-y-5">
            <div>
              <p className="text-[10px] tracking-[0.32em] uppercase text-[#C8A45D]">Private Design Consultation</p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">
                Book Your Consultation &amp; 3D Proposal
              </h3>
            </div>

            {/* Attached Moodboard / Estimator Summary Pills */}
            {(moodboard.length > 0 || estimatorSummary) && (
              <div className="p-4 bg-[#11241B] border hairline space-y-2">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#E5C98B]">
                  Attached to Your Consultation Brief
                </p>
                {moodboard.length > 0 && (
                  <div className="flex items-center justify-between gap-2 text-xs text-[#F4EFE3]">
                    <span>Shortlisted Pieces ({moodboard.length}): {moodboard.map((m) => m.title).join(', ')}</span>
                    <button type="button" onClick={onClearMoodboard} className="text-[#B4C0B7] hover:text-[#E5C98B]">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
                {estimatorSummary && (
                  <div className="flex items-center justify-between gap-2 text-xs text-[#C8A45D]">
                    <span>
                      Estimator Spec: {estimatorSummary.spaceType} ({estimatorSummary.areaSqft} sq. ft.) · ₹
                      {(estimatorSummary.estimateMin / 100000).toFixed(2)}L–₹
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
                  Full Name *
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                  City / Location
                </label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Gurugram / Delhi NCR / Pan-India"
                  className="w-full bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                  Project Interest
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                >
                  <option>Modular Kitchen &amp; Wardrobe</option>
                  <option>Full Residence Turnkey Interiors</option>
                  <option>Bespoke Sofas, Beds &amp; Dining</option>
                  <option>Custom Curtains &amp; Drapery</option>
                  <option>Commercial / Office / Import Bulk</option>
                  <option>Private Meeting with Priyansh &amp; Deepali</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                  Target Budget
                </label>
                <select
                  value={budgetTier}
                  onChange={(e) => setBudgetTier(e.target.value)}
                  className="w-full bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                >
                  <option>₹2L – ₹5L</option>
                  <option>₹5L – ₹15L</option>
                  <option>₹15L – ₹35L</option>
                  <option>₹35L+ (Full Villa / Turnkey)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                Space Details &amp; Requirements
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share apartment/villa location, floor plan possession timeline, or custom piece requests..."
                className="w-full bg-[#11241B] border hairline px-4 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
              />
            </div>

            <label className="flex items-center gap-2.5 text-xs text-[#B4C0B7] cursor-pointer">
              <input
                type="checkbox"
                checked={whatsappOptIn}
                onChange={(e) => setWhatsappOptIn(e.target.checked)}
                className="w-4 h-4 accent-[#C8A45D]"
              />
              <span>Send 3D layout proposals and material catalog updates on WhatsApp</span>
            </label>

            {feedback && (
              <div
                className={`p-3.5 border text-xs flex items-center gap-2 ${
                  feedback.ok
                    ? 'border-[#C8A45D] bg-[#264D38]/40 text-[#E5C98B]'
                    : 'border-red-400/50 bg-red-950/40 text-red-200'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{feedback.text}</span>
              </div>
            )}

            <button type="submit" disabled={submitting} className="btn btn-gold w-full disabled:opacity-60">
              {submitting ? 'Submitting Inquiry...' : 'Submit Consultation Request'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
