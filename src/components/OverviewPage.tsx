import React from 'react';
import { ArrowRight, Calendar, Globe, Landmark, Scale, ShieldCheck, Users } from 'lucide-react';
import { CongressEvent, DelegateProfile, PublicationItem, Resolution } from '../types/congress';

export type PrimarySection = 'overview' | 'assemblies' | 'delegations' | 'resolutions' | 'academy' | 'admin';

interface OverviewPageProps {
  currentUser: DelegateProfile;
  delegatesCount: number;
  delegationsCount: number;
  resolutions: Resolution[];
  events: CongressEvent[];
  publications: PublicationItem[];
  onNavigate: (section: PrimarySection, subTab?: string) => void;
  onOpenRegistration: () => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  delegatesCount,
  delegationsCount,
  resolutions,
  events,
  publications,
  onNavigate,
  onOpenRegistration,
}) => {
  const upcomingAnnual = events[0];
  const adoptedOrOpen = resolutions.slice(0, 3);
  const leadNews = publications.slice(0, 3);

  return (
    <div className="space-y-16 pb-20">
      {/* Independent Platform Notice Strip */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3 text-xs text-slate-600">
          <p className="font-medium text-slate-700">
            Independent Multilateral Congress Platform · Proposed Headquarters: Kigali, Rwanda · Founder: Nayituriki Emmanuel
          </p>
          <p className="text-slate-500">
            Independent civil &amp; educational initiative — not an official United Nations organ or service
          </p>
        </div>
      </div>

      {/* Hero Split Section */}
      <section className="mx-auto max-w-7xl px-6 pt-2">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between py-2 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#B48327]">
                One World · One Dialogue · One Future
              </p>
              <h1
                className="mt-4 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#0A192F] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Uniting nations, delegates, and youth leaders through structured diplomacy.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                UN CONGRESS is an independent international digital congress platform connecting country delegations, diplomats, policy researchers, NGOs, and youth representatives across General Assembly debates, transparent resolution voting, and the Diplomacy Academy.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenRegistration}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B2D5C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#082043] whitespace-nowrap shrink-0"
                >
                  Join as a Delegate
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  onClick={() => onNavigate('assemblies', 'general-assembly')}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0A192F] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  Enter General Assembly
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-500">
              <span>Accreditation open for 2026–2027 cycle</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Multilingual live interpretation</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Transparent voting audit logs</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-lg border border-slate-200 bg-gradient-to-br from-[#0B2D5C] to-[#1E3A5F]">
              <img
                src="/src/assets/images/hero_diplomatic_assembly_1797139416989.jpg"
                alt="UN CONGRESS Plenary Assembly Hall in sunlit timber and navy architecture"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/45 to-transparent p-6 text-white">
                <p className="text-xs font-medium text-[#E6C16E]">
                  Fourth Plenary Session · Live &amp; Hybrid Chamber
                </p>
                <p className="mt-1 font-serif text-lg font-medium">
                  Multilateral Digital Governance &amp; Climate Adaptation Compact
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Diplomatic Metrics Strip */}
        <div className="mt-10 grid grid-cols-2 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Active Country Delegations</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#0A192F] tabular-nums">
              {delegationsCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">Across 5 global regions</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Registered Platform Profiles</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#0A192F] tabular-nums">
              {delegatesCount + 214}
            </p>
            <p className="mt-1 text-xs text-slate-500">Delegates, youth &amp; researchers</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Resolutions &amp; Compacts</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#0A192F] tabular-nums">
              {resolutions.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">Audited roll-call ballots</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Diplomacy Academy Courses</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#0A192F] tabular-nums">
              8
            </p>
            <p className="mt-1 text-xs text-slate-500">Certified training tracks</p>
          </div>
        </div>
      </section>

      {/* Core Platform Chambers Directory */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#0A192F] sm:text-3xl">
              Congress Chambers &amp; Core Modules
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Navigate institutional assemblies, educational simulations, national delegations, and global policy forums.
            </p>
          </div>
          <button
            onClick={() => onNavigate('resolutions')}
            className="text-sm font-semibold text-[#0B2D5C] hover:underline whitespace-nowrap shrink-0"
          >
            Open Resolution Center →
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'General Assembly',
              desc: 'Plenary sessions, agenda management, floor debates, and official session reports.',
              meta: 'Plenary & Committees',
              icon: Landmark,
              action: () => onNavigate('assemblies', 'general-assembly'),
            },
            {
              title: 'Security Council Simulation',
              desc: 'Educational crisis scenarios, conflict prevention briefs, and simulated council voting.',
              meta: 'Educational Simulation',
              icon: ShieldCheck,
              action: () => onNavigate('assemblies', 'security-council'),
            },
            {
              title: 'Country Delegations',
              desc: 'Interactive world diplomatic map, national policy positions, and delegation rosters.',
              meta: '11 Active Member Profiles',
              icon: Globe,
              action: () => onNavigate('delegations', 'map'),
            },
            {
              title: 'International Court Simulation',
              desc: 'Non-binding moot legal proceedings, case submissions, and judge/counsel learning roles.',
              meta: 'Moot Legal Chamber',
              icon: Scale,
              action: () => onNavigate('assemblies', 'court'),
            },
            {
              title: 'Resolution Center',
              desc: 'Draft international proposals, review clause amendments, endorse, and cast audited votes.',
              meta: 'Transparent Ballots',
              icon: Users,
              action: () => onNavigate('resolutions'),
            },
            {
              title: 'Global Policy Forums',
              desc: 'Eleven policy domains spanning peace, climate, AI governance, trade, health, and education.',
              meta: '11 Policy Categories',
              icon: Globe,
              action: () => onNavigate('delegations', 'policy'),
            },
            {
              title: 'Diplomacy Academy',
              desc: 'Eight structured courses in diplomatic protocol, international law, negotiation, and speech.',
              meta: 'Digital Certificates',
              icon: Landmark,
              action: () => onNavigate('academy', 'courses'),
            },
            {
              title: 'Live Congress Chamber',
              desc: 'Virtual floor speaking queue, simultaneous interpretation selector, and live audience Q&A.',
              meta: '6 Interpretation Languages',
              icon: Calendar,
              action: () => onNavigate('assemblies', 'live'),
            },
          ].map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.title}
                onClick={mod.action}
                className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#0B2D5C]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{mod.meta}</span>
                    <Icon className="h-4 w-4 text-[#B48327]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#0A192F] group-hover:text-[#0B2D5C]">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{mod.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0B2D5C]">
                  Open module <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Upcoming Annual Global Congress & Kigali Headquarters */}
      {upcomingAnnual && (
        <section className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-slate-200 bg-white lg:grid-cols-12">
            <div className="relative min-h-[260px] bg-[#0B2D5C] lg:col-span-5">
              <img
                src="/src/assets/images/kigali_congress_headquarters_1797139417466.jpg"
                alt="Proposed UN CONGRESS International Headquarters in Kigali, Rwanda"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between p-8 lg:col-span-7">
              <div>
                <p className="text-xs font-medium text-[#B48327]">
                  {upcomingAnnual.tier} · {upcomingAnnual.dates} · {upcomingAnnual.location}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0A192F] sm:text-3xl">
                  {upcomingAnnual.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {upcomingAnnual.description}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                <div className="text-xs text-slate-600">
                  <span className="font-mono font-semibold text-[#0A192F] tabular-nums">
                    {upcomingAnnual.registeredCount} / {upcomingAnnual.capacity}
                  </span>{' '}
                  accredited seats reserved · {upcomingAnnual.format}
                </div>
                <button
                  onClick={() => onNavigate('academy', 'events')}
                  className="rounded-md bg-[#0B2D5C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#082043] whitespace-nowrap shrink-0"
                >
                  Reserve Digital Ticket
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Resolutions & International Organizational Structure */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Featured Resolutions */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="font-serif text-2xl font-semibold text-[#0A192F]">
                Featured Resolutions
              </h2>
              <button
                onClick={() => onNavigate('resolutions')}
                className="text-xs font-semibold text-[#0B2D5C] hover:underline whitespace-nowrap shrink-0"
              >
                View all dockets
              </button>
            </div>
            <div className="divide-y divide-slate-200">
              {adoptedOrOpen.map((res) => {
                const inFavor = res.votes.filter((v) => v.choice === 'In Favor').length;
                return (
                  <div key={res.id} className="py-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-medium text-[#0B2D5C]">{res.docketNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span>{res.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-slate-700">{res.status}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#0A192F]">
                      {res.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">{res.summary}</p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                      <span>
                        Lead Sponsor: {res.sponsorCountry} ·{' '}
                        <span className="font-mono tabular-nums">{inFavor}</span> votes in favor ·{' '}
                        <span className="font-mono tabular-nums">{res.endorsements}</span> endorsements
                      </span>
                      <button
                        onClick={() => onNavigate('resolutions')}
                        className="font-semibold text-[#0B2D5C] hover:underline whitespace-nowrap shrink-0"
                      >
                        Inspect &amp; Vote →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* International Organizational Structure */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#0A192F]">
                Organizational Governance
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Independent institutional structure headquartered in Kigali, Rwanda
              </p>

              <div className="mt-6 divide-y divide-slate-200 text-sm">
                {[
                  {
                    tier: '01. Global Congress',
                    detail: 'Supreme global leadership, charter stewardship & annual plenary assembly',
                  },
                  {
                    tier: '02. General Assembly',
                    detail: 'Accredited country delegations, policy debates & resolution voting',
                  },
                  {
                    tier: '03. Executive Council',
                    detail: 'Secretariat administration, delegate credentialing & audit governance',
                  },
                  {
                    tier: '04. Regional Offices',
                    detail: 'Africa (Kigali Hub), Asia-Pacific, Europe & Americas coordination',
                  },
                  {
                    tier: '05. Special Committees',
                    detail: 'Thematic policy research across 11 multilateral issue tracks',
                  },
                  {
                    tier: '06. National Chapters & Delegates',
                    detail: 'University forums, youth parliaments & independent NGO partners',
                  },
                ].map((node) => (
                  <div key={node.tier} className="py-3.5">
                    <p className="font-semibold text-[#0A192F]">{node.tier}</p>
                    <p className="mt-0.5 text-xs text-slate-600">{node.detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-t border-slate-200 pt-4">
                <button
                  onClick={() => onNavigate('admin')}
                  className="text-xs font-semibold text-[#0B2D5C] hover:underline"
                >
                  Open Global Administration Dashboard →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* International News & Publications Preview */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="font-serif text-2xl font-semibold text-[#0A192F]">
            International News &amp; Publications
          </h2>
          <button
            onClick={() => onNavigate('academy', 'news')}
            className="text-xs font-semibold text-[#0B2D5C] hover:underline whitespace-nowrap shrink-0"
          >
            All publications →
          </button>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {leadNews.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5"
            >
              <div>
                <p className="text-xs text-slate-500">
                  {item.category} · {item.publishedAt}
                </p>
                <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#0A192F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.excerpt}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span>{item.readTime}</span>
                <button
                  onClick={() => onNavigate('academy', 'news')}
                  className="font-semibold text-[#0B2D5C] hover:underline whitespace-nowrap shrink-0"
                >
                  Read brief
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
