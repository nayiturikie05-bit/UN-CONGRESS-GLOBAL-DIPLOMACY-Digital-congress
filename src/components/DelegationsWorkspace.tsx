import React, { useState } from 'react';
import { Globe, MessageSquarePlus, Sparkles } from 'lucide-react';
import { POLICY_CATEGORIES } from '../data/seedData';
import {
  CountryDelegation,
  DelegateProfile,
  PlatformRole,
  PolicyIntervention,
  YouthApplication,
} from '../types/congress';
import { FlagEmblem } from './BrandMark';

export type DelegationsSubTab = 'map' | 'policy' | 'youth';

interface DelegationsWorkspaceProps {
  activeSubTab: DelegationsSubTab;
  onSubTabChange: (tab: DelegationsSubTab) => void;
  currentUser: DelegateProfile;
  delegations: CountryDelegation[];
  delegates: DelegateProfile[];
  interventions: PolicyIntervention[];
  youthApplications: YouthApplication[];
  onAddPolicyIntervention: (category: string, title: string, content: string) => void;
  onSubmitYouthApplication: (payload: {
    ageGroup: string;
    focusArea: string;
    proposalSummary: string;
  }) => void;
  onUpdateDelegationStatement: (countryCode: string, officialStatement: string) => void;
}

export const DelegationsWorkspace: React.FC<DelegationsWorkspaceProps> = ({
  activeSubTab,
  onSubTabChange,
  currentUser,
  delegations,
  delegates,
  interventions,
  youthApplications,
  onAddPolicyIntervention,
  onSubmitYouthApplication,
  onUpdateDelegationStatement,
}) => {
  const [regionFilter, setRegionFilter] = useState<string>('All');
  const [selectedCode, setSelectedCode] = useState<string>(delegations[0]?.code ?? 'RWA');
  const [editingStatement, setEditingStatement] = useState(false);
  const [statementDraft, setStatementDraft] = useState('');

  const [selectedCategory, setSelectedCategory] = useState<string>(POLICY_CATEGORIES[0]);
  const [briefTitle, setBriefTitle] = useState('');
  const [briefContent, setBriefContent] = useState('');

  const [youthAge, setYouthAge] = useState('21–25');
  const [youthFocus, setYouthFocus] = useState('Youth Empowerment & Digital Literacy');
  const [youthSummary, setYouthSummary] = useState('');
  const [youthSubmitted, setYouthSubmitted] = useState(false);

  const filteredDelegations =
    regionFilter === 'All'
      ? delegations
      : delegations.filter((d) => d.region === regionFilter);

  const selectedCountry =
    delegations.find((d) => d.code === selectedCode) ?? delegations[0];

  const countryDelegates = delegates.filter(
    (d) => d.countryCode === selectedCountry?.code,
  );

  const canEditCountry =
    currentUser.role === PlatformRole.FOUNDER ||
    currentUser.role === PlatformRole.ADMINISTRATOR ||
    (currentUser.role === PlatformRole.DELEGATION_LEADER &&
      currentUser.countryCode === selectedCountry?.code);

  const categoryInterventions = interventions.filter(
    (i) => i.category === selectedCategory,
  );

  const handleBriefSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!briefTitle.trim() || !briefContent.trim()) return;
    onAddPolicyIntervention(selectedCategory, briefTitle.trim(), briefContent.trim());
    setBriefTitle('');
    setBriefContent('');
  };

  const handleYouthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!youthSummary.trim()) return;
    onSubmitYouthApplication({
      ageGroup: youthAge,
      focusArea: youthFocus,
      proposalSummary: youthSummary.trim(),
    });
    setYouthSummary('');
    setYouthSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-[#B48327]">
            Member Delegations, Global Policy &amp; Youth Parliament
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#0A192F]">
            Delegations &amp; Global Policy
          </h1>
        </div>
        <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
          {[
            { id: 'map', label: 'Country Delegations & Map' },
            { id: 'policy', label: 'Global Policy (11 Tracks)' },
            { id: 'youth', label: 'Global Youth Congress' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => onSubTabChange(tab.id as DelegationsSubTab)}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeSubTab === tab.id
                  ? 'bg-white text-[#0A192F] shadow-sm'
                  : 'text-slate-600 hover:text-[#0A192F]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* COUNTRY DELEGATIONS & WORLD MAP */}
      {activeSubTab === 'map' && selectedCountry && (
        <div className="mt-8 space-y-8">
          {/* Interactive World Map */}
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#0A192F]">
                  International Delegation Map
                </h2>
                <p className="text-xs text-slate-500">
                  Select a delegation marker to inspect national policy stances, statements, and priorities
                </p>
              </div>
              <div className="flex flex-wrap gap-1 rounded-md bg-slate-100 p-1">
                {['All', 'Africa', 'Europe', 'Asia-Pacific', 'Americas'].map((reg) => (
                  <button
                    key={reg}
                    onClick={() => setRegionFilter(reg)}
                    className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                      regionFilter === reg
                        ? 'bg-white text-[#0A192F] shadow-sm'
                        : 'text-slate-600 hover:text-[#0A192F]'
                    }`}
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-[#F1F5F9]">
              <svg viewBox="0 0 1000 460" className="h-auto w-full" role="img" aria-label="Interactive Global Delegations Map">
                {/* Latitude / Longitude Graticule */}
                <g stroke="#CBD5E1" strokeWidth="0.6" strokeDasharray="3 3">
                  <line x1="0" y1="115" x2="1000" y2="115" />
                  <line x1="0" y1="230" x2="1000" y2="230" />
                  <line x1="0" y1="345" x2="1000" y2="345" />
                  <line x1="250" y1="0" x2="250" y2="460" />
                  <line x1="500" y1="0" x2="500" y2="460" />
                  <line x1="750" y1="0" x2="750" y2="460" />
                </g>

                {/* Simplified Geopolitical Continental Polygons */}
                <g fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.9">
                  {/* North America */}
                  <path d="M90,75 L250,58 L310,95 L270,175 L215,215 L170,195 L130,145 Z" />
                  {/* South America */}
                  <path d="M250,235 L335,235 L385,295 L340,405 L285,425 L265,335 Z" />
                  {/* Europe */}
                  <path d="M445,75 L555,68 L575,138 L495,165 L452,145 Z" />
                  {/* Africa */}
                  <path d="M452,175 L560,175 L615,245 L580,385 L525,392 L485,295 L445,235 Z" />
                  {/* Asia */}
                  <path d="M565,75 L845,70 L875,185 L790,265 L695,255 L615,210 L568,145 Z" />
                  {/* Oceania */}
                  <path d="M775,305 L880,305 L895,380 L795,385 Z" />
                </g>

                {/* Country Pins */}
                {filteredDelegations.map((del) => {
                  const active = del.code === selectedCountry.code;
                  return (
                    <g
                      key={del.code}
                      onClick={() => setSelectedCode(del.code)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={del.mapX}
                        cy={del.mapY}
                        r={active ? 11 : 7}
                        fill={active ? '#C99A2E' : '#0B2D5C'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={del.mapX}
                        y={del.mapY - 13}
                        textAnchor="middle"
                        className="fill-[#0A192F] text-[10px] font-semibold"
                      >
                        {del.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Selected Country Profile + Selector Grid */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-4">
              <h3 className="text-xs font-semibold text-slate-500">
                Member Delegations (<span className="font-mono tabular-nums">{filteredDelegations.length}</span>)
              </h3>
              <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                {filteredDelegations.map((del) => {
                  const active = del.code === selectedCountry.code;
                  return (
                    <button
                      key={del.code}
                      onClick={() => setSelectedCode(del.code)}
                      className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors ${
                        active ? 'bg-[#0B2D5C]/5' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <FlagEmblem
                          colors={del.flagColors}
                          layout={del.flagLayout}
                          label={del.name}
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#0A192F]">{del.name}</p>
                          <p className="text-xs text-slate-500">{del.leaderName}</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-slate-600 tabular-nums">
                        {del.delegateCount} seats
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-3.5">
                    <FlagEmblem
                      colors={selectedCountry.flagColors}
                      layout={selectedCountry.flagLayout}
                      label={selectedCountry.name}
                      className="h-7 w-10"
                    />
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#0A192F]">
                        Delegation of {selectedCountry.name}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Region: {selectedCountry.region} · Capital: {selectedCountry.capital} · Head:{' '}
                        {selectedCountry.leaderName}
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-xs text-slate-500">
                    <span className="font-mono text-lg font-semibold text-[#0A192F] tabular-nums">
                      {selectedCountry.delegateCount}
                    </span>{' '}
                    accredited delegates
                  </div>
                </div>

                {/* Official Statement */}
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-slate-500">Official Country Statement</h3>
                    {canEditCountry && !editingStatement && (
                      <button
                        onClick={() => {
                          setStatementDraft(selectedCountry.officialStatement);
                          setEditingStatement(true);
                        }}
                        className="text-xs font-semibold text-[#0B2D5C] hover:underline"
                      >
                        Edit Statement
                      </button>
                    )}
                  </div>
                  {editingStatement ? (
                    <div className="mt-2 space-y-2">
                      <textarea
                        rows={3}
                        value={statementDraft}
                        onChange={(e) => setStatementDraft(e.target.value)}
                        className="w-full rounded-md border border-slate-300 p-2.5 text-sm"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            onUpdateDelegationStatement(selectedCountry.code, statementDraft);
                            setEditingStatement(false);
                          }}
                          className="rounded bg-[#0B2D5C] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Save Statement
                        </button>
                        <button
                          onClick={() => setEditingStatement(false)}
                          className="rounded border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2 font-serif text-base italic leading-relaxed text-slate-700">
                      “{selectedCountry.officialStatement}”
                    </p>
                  )}
                </div>

                {/* National Policy Positions & Development Priorities */}
                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-5 md:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold text-slate-500">National Policy Positions</h3>
                    <div className="mt-3 space-y-3">
                      {selectedCountry.policyPositions.map((pos) => (
                        <div key={pos.topic} className="rounded border border-slate-200 bg-slate-50 p-3">
                          <p className="text-xs font-semibold text-[#0B2D5C]">{pos.topic}</p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-700">{pos.stance}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xs font-semibold text-slate-500">National Development Priorities</h3>
                      <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                        {selectedCountry.priorities.map((p) => (
                          <li key={p} className="border-b border-slate-100 pb-1.5 last:border-0">
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-slate-500">Recent Delegation Activities</h3>
                      <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                        {selectedCountry.recentActivities.map((act) => (
                          <li key={act}>• {act}</li>
                        ))}
                      </ul>
                    </div>
                    {countryDelegates.length > 0 && (
                      <div>
                        <h3 className="text-xs font-semibold text-slate-500">
                          Registered Platform Representatives
                        </h3>
                        <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                          {countryDelegates.map((cd) => (
                            <li key={cd.id}>
                              <span className="font-semibold">{cd.fullName}</span> — {cd.position}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GLOBAL POLICY AND DIPLOMACY (11 CATEGORIES) */}
      {activeSubTab === 'policy' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <h2 className="text-xs font-semibold text-slate-500">11 Policy Discussion Categories</h2>
            <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
              {POLICY_CATEGORIES.map((cat) => {
                const active = cat === selectedCategory;
                const count = interventions.filter((i) => i.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors ${
                      active
                        ? 'bg-[#0B2D5C] font-semibold text-white'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active ? 'text-[#E6C16E]' : 'text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B48327]">
                <Globe className="h-4 w-4" />
                Policy Forum Track
              </div>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0A192F]">
                {selectedCategory}
              </h2>

              <form onSubmit={handleBriefSubmit} className="mt-5 space-y-3 border-t border-slate-200 pt-5">
                <p className="text-xs font-semibold text-slate-700">
                  Publish Policy Intervention ({currentUser.fullName} · {currentUser.countryName})
                </p>
                <input
                  type="text"
                  value={briefTitle}
                  onChange={(e) => setBriefTitle(e.target.value)}
                  placeholder="Intervention headline..."
                  className="w-full rounded-md border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={briefContent}
                  onChange={(e) => setBriefContent(e.target.value)}
                  placeholder="Present policy evidence, treaty recommendations, or multilateral framework..."
                  className="w-full rounded-md border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#082043]"
                >
                  <MessageSquarePlus className="h-3.5 w-3.5" />
                  Submit Policy Brief
                </button>
              </form>
            </div>

            <div className="space-y-4">
              {categoryInterventions.length === 0 ? (
                <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  No delegate briefs filed in {selectedCategory} yet. Submit the opening policy note above.
                </div>
              ) : (
                categoryInterventions.map((item) => (
                  <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        <strong className="text-[#0A192F]">{item.authorName}</strong> ·{' '}
                        {item.countryName} · {item.organization}
                      </span>
                      <span className="font-mono tabular-nums">{item.createdAt}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-semibold text-[#0A192F]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.content}</p>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* GLOBAL YOUTH CONGRESS */}
      {activeSubTab === 'youth' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <p className="text-xs font-semibold text-[#B48327]">
                Youth Parliament · Leadership Fellowships · Young Innovators
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0A192F]">
                Global Youth Congress
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                The Global Youth Congress integrates next-generation policymakers, university delegates, and social innovators directly into UN CONGRESS parliamentary committees and annual Kigali summit deliberations.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-3">
                {[
                  {
                    title: 'Youth Parliament',
                    detail: '20% reserved speaking slots across all 11 global policy tracks.',
                  },
                  {
                    title: 'Leadership Programs',
                    detail: 'Mentorship pairing young leaders with senior diplomatic fellows.',
                  },
                  {
                    title: 'Young Innovators',
                    detail: 'Open showcase for civic tech, climate, and education ventures.',
                  },
                ].map((card) => (
                  <div key={card.title} className="rounded border border-slate-200 bg-slate-50 p-3.5">
                    <p className="text-sm font-semibold text-[#0A192F]">{card.title}</p>
                    <p className="mt-1 text-xs text-slate-600">{card.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="font-serif text-xl font-semibold text-[#0A192F]">
                Recent Youth Policy Recommendations &amp; Applications
              </h3>
              <div className="mt-4 divide-y divide-slate-200">
                {youthApplications.map((ya) => (
                  <div key={ya.id} className="py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        <strong className="text-[#0A192F]">{ya.applicantName}</strong> ·{' '}
                        {ya.countryName} · Age {ya.ageGroup}
                      </span>
                      <span className="font-semibold text-[#0B2D5C]">{ya.status}</span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#B48327]">{ya.focusArea}</p>
                    <p className="mt-1 text-sm text-slate-700">{ya.proposalSummary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B48327]">
                <Sparkles className="h-4 w-4" />
                2026–2027 Youth Cohort
              </div>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#0A192F]">
                Apply as a Youth Delegate
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Submitting as {currentUser.fullName} ({currentUser.countryName})
              </p>

              {youthSubmitted && (
                <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                  Youth delegate application recorded and queued for review.
                </div>
              )}

              <form onSubmit={handleYouthSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Age Bracket</label>
                  <select
                    value={youthAge}
                    onChange={(e) => setYouthAge(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="18–20">18–20</option>
                    <option value="21–25">21–25</option>
                    <option value="26–30">26–30</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Policy Recommendation Track
                  </label>
                  <select
                    value={youthFocus}
                    onChange={(e) => setYouthFocus(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    {POLICY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Youth Policy Proposal Summary
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={youthSummary}
                    onChange={(e) => setYouthSummary(e.target.value)}
                    placeholder="Outline the policy solution or innovation initiative you propose for the Youth Parliament..."
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-md bg-[#0B2D5C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#082043]"
                >
                  Submit Youth Application
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
