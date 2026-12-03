import React from 'react';
import { ArrowLeft, ArrowRight, Check, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/sustechsData';
import { LOCAL_AREA_LIST, LOCAL_AREAS_BY_ID, LocalAreaId } from '../data/localAreaData';
import { PageId } from '../types';

interface LocalAreaPageProps {
  areaId: LocalAreaId;
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (serviceTitle?: string, notes?: string, sourceLabel?: string) => void;
}

export const LocalAreaPage: React.FC<LocalAreaPageProps> = ({
  areaId,
  onNavigate,
  onOpenConsultation,
}) => {
  const area = LOCAL_AREAS_BY_ID[areaId] || LOCAL_AREA_LIST[0];

  return (
    <section id="local-area" className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Local Area Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-8 border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-lime-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Home</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-lime-700 font-semibold">
              Solar Panels {area.areaName}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 border border-slate-200 rounded-xl">
            {LOCAL_AREA_LIST.map((item) => {
              const isActive = item.id === area.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-[#6BB81C] via-[#99CC14] to-[#DCE627] text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {item.areaName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hero Split */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lime-700">
                <span>{area.eyebrow}</span>
              </div>

              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance]">
                {area.h1}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
                {area.subtitle}
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                {area.intro}
              </p>

              <div className="mt-6 space-y-2.5 text-sm text-slate-700">
                <div className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-lime-700 mt-1 shrink-0" />
                  <span>
                    <strong className="text-slate-900">MCS Certified ({COMPANY_DETAILS.mcsNumber})</strong>, RECC Member &amp; NICEIC Approved Contractor
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-lime-700 mt-1 shrink-0" />
                  <span>{area.dnoNote}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-lime-700 mt-1 shrink-0" />
                  <span>
                    <strong className="text-slate-900">Postcodes Covered:</strong>{' '}
                    <span className="font-mono text-xs text-slate-600">{area.postcodes}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onOpenConsultation(
                    'Solar & Battery Storage Systems',
                    `Enquiry for ${area.areaName} (${area.postcodes}) site survey.`,
                    `${area.areaName} Free Site Survey`
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6BB81C] via-[#99CC14] to-[#DCE627] px-6 py-3.5 text-sm font-bold text-slate-950 transition-all hover:brightness-105 cursor-pointer whitespace-nowrap"
              >
                <span>Request Free {area.areaName} Survey</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5]" />
              </button>

              <a
                href={`tel:${COMPANY_DETAILS.phone}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-lime-700" />
                <span>{COMPANY_DETAILS.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 relative">
              <img
                src={area.heroImage}
                alt={area.heroImageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-5 text-white">
                <div className="text-xs font-mono text-lime-300">
                  {COMPANY_DETAILS.address}
                </div>
                <div className="mt-1 text-sm font-semibold">
                  In-House Engineers Serving {area.areaName} &amp; Surrounding Areas
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Towns Covered + Local Engineering Highlights */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
            <div className="text-xs font-semibold uppercase tracking-wider text-lime-700">
              Local Service Coverage
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
              Towns &amp; Districts Covered Around {area.areaName}
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Our engineering teams operate daily from our Branksome, Poole centre across residential estates, coastal homes, and commercial sites in:
            </p>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-slate-700">
              {area.townsCovered.map((town) => (
                <li key={town} className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-lime-700 shrink-0" />
                  <span>{town}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {area.localAdvantages.map((adv, idx) => (
              <div
                key={adv.title}
                className="rounded-2xl border border-slate-200 bg-white/90 backdrop-blur-[2px] p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-lime-700 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{adv.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{adv.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related South Coast Case Studies */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-lime-700">
                Verified Installations
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Recent Projects Near {area.areaName}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('solution-solar-and-battery')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime-700 hover:text-lime-800 transition-colors cursor-pointer"
            >
              <span>View Solar &amp; Battery Specifications</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {area.featuredCaseStudies.map((cs) => (
              <button
                key={cs.pageId}
                type="button"
                onClick={() => onNavigate(cs.pageId)}
                className="group text-left rounded-2xl border border-slate-200 bg-white/90 backdrop-blur-[2px] p-6 transition-all hover:border-lime-500 hover:shadow-md cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-semibold text-lime-700">
                    {cs.location}
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-lime-800 transition-colors">
                    {cs.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {cs.highlight}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-lime-700">
                  <span>Inspect Project</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
