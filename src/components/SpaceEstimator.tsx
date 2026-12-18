import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Check, Sparkles } from 'lucide-react';
import type { EstimatorSummary } from '../types';

interface SpaceEstimatorProps {
  onApplyEstimate: (summary: EstimatorSummary) => void;
}

const SPACE_TYPES = [
  { id: 'Corporate Office / Workspace Turnkey', baseRate: 1650, defaultSqft: 2200, unit: 'sq. ft.', timeline: '35–50 Days' },
  { id: 'Luxury Salon & Studio Fit-Out', baseRate: 1850, defaultSqft: 1400, unit: 'sq. ft.', timeline: '25–35 Days' },
  { id: 'Mall Showroom & Retail Displays', baseRate: 1750, defaultSqft: 1800, unit: 'sq. ft.', timeline: '21–35 Days' },
  { id: 'Commercial Modular Kitchen & Pantry', baseRate: 2150, defaultSqft: 240, unit: 'sq. ft.', timeline: '25–35 Days' },
];

const CORE_GRADES = [
  { name: 'Action Tesa HDHMR FR / Moisture-Shield', mult: 1.0 },
  { name: 'CenturyPly Club Prime BWP Marine Ply', mult: 1.15 },
];

const FINISH_TIERS = [
  { name: 'Merino / Royale Touche Commercial Laminate', mult: 1.0 },
  { name: 'Sirca / ICA Italian Satin PU Lacquer', mult: 1.22 },
  { name: 'Fenix NTM Nanotech + Cross Bond / Veneer', mult: 1.38 },
];

const HARDWARE_TIERS = [
  { name: 'Hettich Germany Commercial Soft-Close Suite', mult: 1.0 },
  { name: 'Grass Austria Heavy-Load Motion Systems', mult: 1.12 },
];

export function SpaceEstimator({ onApplyEstimate }: SpaceEstimatorProps) {
  const [spaceIdx, setSpaceIdx] = useState(0);
  const [areaSqft, setAreaSqft] = useState(SPACE_TYPES[0].defaultSqft);
  const [coreIdx, setCoreIdx] = useState(1);
  const [finishIdx, setFinishIdx] = useState(1);
  const [hardwareIdx, setHardwareIdx] = useState(0);
  const [includeCurtains, setIncludeCurtains] = useState(true);

  const selectedSpace = SPACE_TYPES[spaceIdx];
  const isLargeTurnkey = areaSqft >= 500 || !selectedSpace.id.includes('Kitchen');

  const calc = useMemo<EstimatorSummary>(() => {
    const core = CORE_GRADES[coreIdx];
    const finish = FINISH_TIERS[finishIdx];
    const hw = HARDWARE_TIERS[hardwareIdx];
    const curtainAddon = includeCurtains ? Math.round(areaSqft * 120 + 28000) : 0;
    const base = areaSqft * selectedSpace.baseRate * core.mult * finish.mult * hw.mult + curtainAddon;
    const estimateMin = Math.round((base * 0.93) / 1000) * 1000;
    const estimateMax = Math.round((base * 1.08) / 1000) * 1000;
    const monthlyEmi = Math.round(estimateMin / 12);

    return {
      spaceType: selectedSpace.id,
      areaSqft,
      coreGrade: core.name,
      finishTier: finish.name,
      hardwareTier: hw.name,
      includeCurtains,
      estimateMin,
      estimateMax,
      monthlyEmi,
      timeline: selectedSpace.timeline,
    };
  }, [spaceIdx, areaSqft, coreIdx, finishIdx, hardwareIdx, includeCurtains, selectedSpace]);

  const handleSelectSpace = (i: number) => {
    setSpaceIdx(i);
    setAreaSqft(SPACE_TYPES[i].defaultSqft);
  };

  return (
    <section
      id="estimator"
      className="scroll-mt-28 py-20 md:py-28 relative overflow-hidden bg-[#162E22]/65 border-y hairline noise"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="eyebrow justify-center mb-3">
            <span>04 · Interactive B2B &amp; Commercial Configurator</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3]">
            Instant Commercial &amp; <span className="gold-text italic">Turnkey BOQ Estimator</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B4C0B7]">
            Configure floorplate area, certified core boards, surface coatings, and German hardware from our 10,000 sq.
            ft. plant to preview transparent project budgets before requesting your formal BOQ.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.9fr] gap-8 items-start">
          {/* Controls */}
          <div className="card-luxe p-6 sm:p-8 space-y-7">
            <div>
              <label className="block text-[10px] tracking-[0.26em] uppercase text-[#C8A45D] mb-3">
                1. Choose Commercial / Project Scope
              </label>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {SPACE_TYPES.map((sp, i) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => handleSelectSpace(i)}
                    className={`p-3.5 rounded-2xl text-left border transition-all ${
                      spaceIdx === i
                        ? 'bg-[#264D38]/75 border-[#E5C98B] text-[#F4EFE3]'
                        : 'bg-[#11241B]/75 hairline-soft text-[#B4C0B7] hover:text-[#F4EFE3]'
                    }`}
                  >
                    <p className="font-display text-base">{sp.id}</p>
                    <p className="text-[10px] tracking-wider uppercase text-[#C8A45D] mt-0.5">
                      Build Schedule: {sp.timeline}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] tracking-[0.26em] uppercase text-[#C8A45D]">
                  2. Approximate Floorplate / Area
                </label>
                <span className="font-display text-xl text-[#E5C98B]">
                  {areaSqft.toLocaleString('en-IN')} {selectedSpace.unit}
                </span>
              </div>
              <input
                type="range"
                min={selectedSpace.id.includes('Kitchen') ? 80 : 500}
                max={selectedSpace.id.includes('Kitchen') ? 800 : 12000}
                step={selectedSpace.id.includes('Kitchen') ? 20 : 100}
                value={areaSqft}
                onChange={(e) => setAreaSqft(Number(e.target.value))}
                className="w-full accent-[#C8A45D] cursor-pointer"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.26em] uppercase text-[#C8A45D] mb-2">
                  3. Core Timber / Board
                </label>
                <div className="space-y-2">
                  {CORE_GRADES.map((c, i) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setCoreIdx(i)}
                      className={`w-full p-3 rounded-xl text-left text-xs border transition-colors ${
                        coreIdx === i
                          ? 'bg-[#264D38]/75 border-[#E5C98B] text-[#F4EFE3]'
                          : 'bg-[#11241B]/75 hairline-soft text-[#B4C0B7]'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.26em] uppercase text-[#C8A45D] mb-2">
                  4. Hardware System
                </label>
                <div className="space-y-2">
                  {HARDWARE_TIERS.map((h, i) => (
                    <button
                      key={h.name}
                      type="button"
                      onClick={() => setHardwareIdx(i)}
                      className={`w-full p-3 rounded-xl text-left text-xs border transition-colors ${
                        hardwareIdx === i
                          ? 'bg-[#264D38]/75 border-[#E5C98B] text-[#F4EFE3]'
                          : 'bg-[#11241B]/75 hairline-soft text-[#B4C0B7]'
                      }`}
                    >
                      {h.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.26em] uppercase text-[#C8A45D] mb-2">
                5. Architectural Finish Tier
              </label>
              <div className="grid sm:grid-cols-3 gap-2">
                {FINISH_TIERS.map((f, i) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setFinishIdx(i)}
                    className={`p-3 rounded-xl text-left text-xs border transition-colors ${
                      finishIdx === i
                        ? 'bg-[#264D38]/75 border-[#E5C98B] text-[#F4EFE3]'
                        : 'bg-[#11241B]/75 hairline-soft text-[#B4C0B7]'
                    }`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-3 p-3.5 rounded-2xl border hairline-soft bg-[#11241B]/70 cursor-pointer">
              <input
                type="checkbox"
                checked={includeCurtains}
                onChange={(e) => setIncludeCurtains(e.target.checked)}
                className="w-4 h-4 accent-[#C8A45D] rounded"
              />
              <span className="text-xs sm:text-sm text-[#F4EFE3]">
                Include Commercial Acoustic Drapery &amp; Motorized Tracks Package
              </span>
            </label>
          </div>

          {/* Live Readout Card */}
          <div className="card-luxe p-7 sm:p-9 border-[#C8A45D]/40">
            <div className="flex items-center justify-between pb-4 mb-6 border-b hairline gap-2">
              <span className="text-[10px] tracking-[0.26em] uppercase text-[#C8A45D] flex items-center gap-2">
                <Calculator className="w-4 h-4" /> Direct Plant BOQ
              </span>
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#E5C98B] bg-[#264D38]/65 px-3 py-1 rounded-full">
                10,000 Sq. Ft. Factory
              </span>
            </div>

            <p className="text-xs uppercase tracking-[0.2em] text-[#B4C0B7]">Estimated Turnkey Budget</p>
            <p className="font-display text-3xl sm:text-4xl gold-text font-semibold mt-2">
              ₹{(calc.estimateMin / 100000).toFixed(2)}L – ₹{(calc.estimateMax / 100000).toFixed(2)}L
            </p>
            <p className="text-xs text-[#E5C98B]/90 mt-2">
              Milestone split from ₹{calc.monthlyEmi.toLocaleString('en-IN')}/mo · {isLargeTurnkey ? 'B2B GST Invoice Ready' : 'Modular Dispatch Ready'}
            </p>

            <div className="mt-6 space-y-2.5 text-xs border-y hairline-soft py-5">
              <div className="flex justify-between gap-2">
                <span className="text-[#B4C0B7]">Scope</span>
                <span className="text-[#F4EFE3] text-right">{calc.spaceType}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B4C0B7]">Floorplate</span>
                <span className="text-[#F4EFE3] text-right">{calc.areaSqft.toLocaleString('en-IN')} sq. ft.</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B4C0B7]">Core Board</span>
                <span className="text-[#F4EFE3] text-right">{calc.coreGrade}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B4C0B7]">Surface</span>
                <span className="text-[#F4EFE3] text-right">{calc.finishTier}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B4C0B7]">Hardware</span>
                <span className="text-[#F4EFE3] text-right">{calc.hardwareTier}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B4C0B7]">Handover</span>
                <span className="text-[#E5C98B] text-right">{calc.timeline}</span>
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-xs text-[#B4C0B7]">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#C8A45D]" /> Includes 2D/3D Commercial Layout &amp; BOQ Review
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#C8A45D]" /> Supervised Directly by Priyansh Dhawan &amp; Site Engineers
              </li>
            </ul>

            <button
              type="button"
              onClick={() => onApplyEstimate(calc)}
              className="btn btn-gold w-full mt-7"
            >
              <Sparkles className="w-3.5 h-3.5" /> Request Commercial Quote{' '}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
