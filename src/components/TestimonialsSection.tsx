import React from 'react';
import { Star, MessageSquarePlus, ArrowRight, ExternalLink } from 'lucide-react';

const TRUSTPILOT_URL = 'https://www.trustpilot.com/review/sustechs.co.uk';
const TRUSTPILOT_REVIEW_INVITE_URL = 'https://uk.trustpilot.com/evaluate/sustechs.co.uk';
const GOOGLE_REVIEW_LINK_1 = 'https://share.google/04U8S3UVmMuVRXqhx';
const GOOGLE_REVIEW_LINK_2 = 'https://share.google/0yjPN1Iovq41APYtC';

export interface CustomerReview {
  id: string;
  author: string;
  initial: string;
  avatarBg: string;
  source: 'Trustpilot' | 'Google';
  meta: string;
  rating: number;
  headline?: string;
  quote: string;
  serviceLabel: string;
  href: string;
}

const VERIFIED_REVIEWS: CustomerReview[] = [
  {
    id: 'tp-irfanali-2026',
    author: 'Irfanali Shivji',
    initial: 'I',
    avatarBg: 'bg-lime-700',
    source: 'Trustpilot',
    meta: 'Trustpilot review · Aug 26, 2026',
    rating: 5,
    headline: 'Positive experience',
    quote:
      'Martin, David, Cliff and the rest of the team provided an excellent service from start to finish. Communication throughout was clear and professional, the work was carried out efficiently, and we were very pleased with the overall quality of the installation. The team on site were professional, organised and a pleasure to deal with. David and Martin were also very responsive throughout the process and kept everything moving smoothly. A very positive experience overall and I would happily recommend them to anyone considering solar works.',
    serviceLabel: 'Solar PV Installation · GB (2 reviews)',
    href: TRUSTPILOT_URL,
  },
  {
    id: 'tp-gary-2025',
    author: 'Gary',
    initial: 'G',
    avatarBg: 'bg-[#008f60]',
    source: 'Trustpilot',
    meta: 'Trustpilot review · Feb 10, 2025',
    rating: 5,
    headline: 'Excellent Customer Service',
    quote:
      'Excellent technical knowledge and customer service. Friendly team. Prompt to respond and deliver. Happy to recommend :-)',
    serviceLabel: 'Customer Service · GB (3 reviews)',
    href: TRUSTPILOT_URL,
  },
  {
    id: 'tp-ozhan-2025',
    author: 'Ozhan Keyhani',
    initial: 'O',
    avatarBg: 'bg-[#0284c7]',
    source: 'Trustpilot',
    meta: 'Trustpilot review · Feb 7, 2025',
    rating: 5,
    quote:
      'I discussed my needs with Sustechs about EV charger with the condition to connect to solar energy at later stage. They did offer me a date to install the charger and job done. Despite the long distance, their 2 friendly technicians arrived on time and explained the job procedure. An efficient job with a clean finishing was the results they left behind. Thanks guys and wish you all the best.',
    serviceLabel: 'EV Charger · Solar Ready',
    href: TRUSTPILOT_URL,
  },
  {
    id: 'google-patrick-olivier',
    author: 'Patrick Olivier',
    initial: 'P',
    avatarBg: 'bg-[#1a73e8]',
    source: 'Google',
    meta: 'Google review · 4 years ago',
    rating: 5,
    quote:
      "Head and shoulders above other competitors it won't have to do p they b p everyone has to do the bid for the society and human nature and the world environment",
    serviceLabel: 'Local Guide · 117 reviews',
    href: GOOGLE_REVIEW_LINK_1,
  },
  {
    id: 'tp-mike-2023',
    author: 'Mike Gibson',
    initial: 'M',
    avatarBg: 'bg-[#0f766e]',
    source: 'Trustpilot',
    meta: 'Trustpilot review · Jun 22, 2023',
    rating: 5,
    quote:
      'I worked with Sustechs because of their interest and creativity in expanding my existing solar capability. They stuck at it until we had a design that would work, spent lots of time monitoring and tweaking the system to get the 2 solar systems working together (not easy) as well as working with us on pergola design to house the new panels. We are now running a 5 bedroom house and an outdoor swimming pool, using no electricity on sunny days. Excellent service.',
    serviceLabel: 'Solar Pergola & Dual Solar PV',
    href: TRUSTPILOT_URL,
  },
  {
    id: 'tp-paul-2023',
    author: 'Paul G',
    initial: 'P',
    avatarBg: 'bg-slate-800',
    source: 'Trustpilot',
    meta: 'Trustpilot review · Jun 11, 2023',
    rating: 5,
    headline: 'Home energy improvements',
    quote:
      'We approached Sustechs some time ago with a view to getting advice on how we could save energy at home and potentially install solar panels. Using their own knowledge and input from local suppliers they were able to advise us about a range of products including some which were relatively low cost. We now have solar panels, a battery and have had some other smaller work done. Not everything went smoothly: the battery in particular did not behave as expected and it took us some time to get the manufacturer to accept that it was faulty and eventually replace it. Hattie from Sustechs has helped us along the way with such issues and is continuing to do so as we try to obtain an overdue DNO certificate from the grid operator. We are likely to be returning to Sustechs as there are a number of add-ons we may consider in the future.',
    serviceLabel: 'Solar PV · Battery Storage',
    href: TRUSTPILOT_URL,
  },
  {
    id: 'google-asghari-property',
    author: 'Management AsghariProperty',
    initial: 'M',
    avatarBg: 'bg-[#188038]',
    source: 'Google',
    meta: 'Google review · 3 months ago',
    rating: 5,
    quote:
      'Martin, David, Cliff and the rest of the team provided an excellent service from start to finish. Communication throughout was clear and professional, the work was carried out efficiently, and we were very pleased with the overall quality of the installation. The team on site were professional, organised and a pleasure to deal with. David and Martin were also very responsive throughout the process and kept everything moving smoothly. A very positive experience overall and I would happily recommend them to anyone considering solar works.',
    serviceLabel: 'Solar Works · Google (2 reviews)',
    href: GOOGLE_REVIEW_LINK_2,
  },
  {
    id: 'tp-marc-2022',
    author: 'Marc Smith',
    initial: 'M',
    avatarBg: 'bg-[#047857]',
    source: 'Trustpilot',
    meta: 'Trustpilot review · Jul 18, 2022',
    rating: 5,
    headline: 'First class service',
    quote:
      'First class, really knowledgable group of people offering proper solutions rather than selling what the government offers grants on! Highly recommended.',
    serviceLabel: 'Turnkey Energy Advice · 26 reviews',
    href: TRUSTPILOT_URL,
  },
  {
    id: 'tp-john-2022',
    author: 'John McCann',
    initial: 'J',
    avatarBg: 'bg-[#7c3aed]',
    source: 'Trustpilot',
    meta: 'Trustpilot review · Jan 13, 2022',
    rating: 5,
    headline: 'Portable heater from Sustechs',
    quote:
      'Recently bought a portable heater for the house and thought I would give Sustechs a try as they are a local company and I had heard of their wallpaper radiator. The portable heater I have is amazing — when you switch it on it warms up in minutes and will reduce my gas bill significantly. Definitely one of the best buys I have ever made.',
    serviceLabel: 'Infrared & Electric Heating',
    href: TRUSTPILOT_URL,
  },
];

const GoogleGMark: React.FC<{ className?: string }> = ({ className = 'h-4 w-4 shrink-0' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

const TrustpilotSingleStar: React.FC<{ className?: string }> = ({
  className = 'h-5 w-5 shrink-0',
}) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect width="24" height="24" rx="4" fill="#00B67A" />
    <path
      d="M12 4.8L13.95 10.22H19.65L15.05 13.57L16.82 19L12 15.63L7.18 19L8.95 13.57L4.35 10.22H10.05L12 4.8Z"
      fill="#FFFFFF"
    />
  </svg>
);

const ReviewCard: React.FC<{ review: CustomerReview }> = ({ review }) => {
  const isTrustpilot = review.source === 'Trustpilot';

  return (
    <figure
      className={`relative flex h-full flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        isTrustpilot ? 'hover:border-[#00b67a]/50' : 'hover:border-[#1a73e8]/50'
      }`}
    >
      <div>
        {/* Card header: avatar + author + date + source mark */}
        <figcaption className="grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3">
          <span
            aria-hidden="true"
            className={`flex h-10 w-10 items-center justify-center rounded-full font-display text-base font-bold text-white ${review.avatarBg}`}
          >
            {review.initial}
          </span>
          <div className="min-w-0 leading-tight">
            <cite className="block truncate font-display text-sm sm:text-base font-bold not-italic text-slate-900">
              {review.author}
            </cite>
            <span className="mt-0.5 block truncate text-xs text-slate-500">{review.meta}</span>
          </div>
          {isTrustpilot ? <TrustpilotSingleStar /> : <GoogleGMark className="h-5 w-5 shrink-0" />}
        </figcaption>

        {/* Star rating row */}
        <div
          className="mt-3.5 flex items-center gap-1"
          aria-label={`Rated ${review.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <span
              key={idx}
              className={`flex h-5 w-5 items-center justify-center rounded-[3px] ${
                idx < review.rating
                  ? isTrustpilot
                    ? 'bg-[#00b67a] text-white'
                    : 'bg-amber-400 text-white'
                  : 'bg-slate-200 text-slate-400'
              }`}
            >
              <Star className="h-3.5 w-3.5 fill-current" />
            </span>
          ))}
        </div>

        {review.headline && (
          <p className="mt-3.5 font-display text-base font-bold tracking-tight text-slate-900">
            {review.headline}
          </p>
        )}

        <blockquote className="mt-2 text-sm leading-relaxed text-slate-700">
          “{review.quote}”
        </blockquote>
      </div>

      <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3 text-xs text-slate-500">
        <span className="truncate">{review.serviceLabel}</span>
        <a
          href={review.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap shrink-0 ${
            isTrustpilot
              ? 'text-[#008f60] hover:text-lime-800'
              : 'text-[#1a73e8] hover:text-blue-800'
          }`}
        >
          <span>{review.source}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </figure>
  );
};

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      aria-labelledby="reviews-heading"
      className="py-16 lg:py-24 bg-slate-50/75 border-t border-slate-200 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <h2
            id="reviews-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance]"
          >
            What customers say about Sustechs.
          </h2>
        </div>

        {/* Summary Rating Bar (pf-energy.com gw-bar style) */}
        <div className="mt-7 rounded-2xl border border-slate-200 bg-white px-5 py-4 sm:px-7 sm:py-5 shadow-sm flex flex-wrap items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <TrustpilotSingleStar className="h-6 w-6" />
              <span className="font-display text-lg font-bold tracking-tight text-slate-900">
                Trustpilot
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                4.5
              </span>
              <div
                className="flex items-center gap-1"
                aria-label="4.5 out of 5 stars on Trustpilot"
              >
                {[0, 1, 2, 3].map((idx) => (
                  <span
                    key={idx}
                    className="flex h-6 w-6 items-center justify-center rounded-[3px] bg-[#00b67a] text-white"
                  >
                    <Star className="h-3.5 w-3.5 fill-white" />
                  </span>
                ))}
                <span className="relative flex h-6 w-6 items-center justify-center rounded-[3px] bg-slate-200 overflow-hidden text-white">
                  <span
                    className="absolute inset-y-0 left-0 w-1/2 bg-[#00b67a]"
                    aria-hidden="true"
                  />
                  <Star className="relative z-10 h-3.5 w-3.5 fill-white" />
                </span>
              </div>
            </div>

            <span className="text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
              Excellent · Trustpilot &amp; Google Reviews
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={TRUSTPILOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00b67a] hover:bg-[#009c68] px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition-colors whitespace-nowrap"
            >
              <span>See Trustpilot Reviews</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={GOOGLE_REVIEW_LINK_2}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:border-[#1a73e8] hover:text-[#1a73e8] px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 transition-colors whitespace-nowrap"
            >
              <GoogleGMark />
              <span>See Google Reviews</span>
            </a>

            <a
              href={TRUSTPILOT_REVIEW_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:border-lime-600 hover:text-lime-700 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 transition-colors whitespace-nowrap"
            >
              <MessageSquarePlus className="h-4 w-4 text-lime-700" />
              <span>Write a Review</span>
            </a>
          </div>
        </div>
      </div>

      {/* Single-Row Continuous Scrolling Review Marquee */}
      <div className="rv-roll-mask mt-8 overflow-hidden">
        <div className="rv-row overflow-hidden py-1.5">
          <ul className="rv-track flex w-max items-stretch list-none m-0 p-0">
            {[...VERIFIED_REVIEWS, ...VERIFIED_REVIEWS].map((review, idx) => (
              <li
                key={`row-${review.id}-${idx}`}
                aria-hidden={idx >= VERIFIED_REVIEWS.length ? true : undefined}
                className="w-[min(25rem,86vw)] sm:w-[27rem] shrink-0 mr-4"
              >
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
