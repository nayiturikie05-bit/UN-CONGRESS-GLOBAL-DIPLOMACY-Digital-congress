import React, { useState } from 'react';
import { Check, FilePlus2, FileText, HeartHandshake, Search } from 'lucide-react';
import { POLICY_CATEGORIES } from '../data/seedData';
import {
  AuditLogEntry,
  DelegateProfile,
  Resolution,
  ResolutionStatus,
  VoteChoice,
} from '../types/congress';

interface ResolutionsWorkspaceProps {
  currentUser: DelegateProfile;
  resolutions: Resolution[];
  auditLogs: AuditLogEntry[];
  onSubmitResolution: (payload: {
    title: string;
    category: string;
    summary: string;
    operativeClauses: string[];
    quorumRequired: number;
    majorityThresholdPct: number;
  }) => void;
  onEndorseResolution: (resolutionId: string) => void;
  onAddAmendment: (resolutionId: string, clauseRef: string, proposedText: string) => void;
  onCastVote: (
    resolutionId: string,
    choice: VoteChoice,
    castAs: 'Country Delegation' | 'Delegate Seat',
  ) => void;
}

export const ResolutionsWorkspace: React.FC<ResolutionsWorkspaceProps> = ({
  currentUser,
  resolutions,
  auditLogs,
  onSubmitResolution,
  onEndorseResolution,
  onAddAmendment,
  onCastVote,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState<string>(resolutions[0]?.id ?? '');
  const [showNewForm, setShowNewForm] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState(POLICY_CATEGORIES[0]);
  const [newSummary, setNewSummary] = useState('');
  const [newClausesText, setNewClausesText] = useState('');

  const [clauseRef, setClauseRef] = useState('Operative Clause 1');
  const [amendmentText, setAmendmentText] = useState('');
  const [castAs, setCastAs] = useState<'Country Delegation' | 'Delegate Seat'>(
    'Country Delegation',
  );

  const filteredResolutions = resolutions.filter((r) => {
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.docketNumber.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.sponsorCountry.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const selected =
    filteredResolutions.find((r) => r.id === selectedId) ??
    filteredResolutions[0] ??
    resolutions[0];

  const handleCreateResolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) return;
    const clauses = newClausesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    onSubmitResolution({
      title: newTitle.trim(),
      category: newCategory,
      summary: newSummary.trim(),
      operativeClauses:
        clauses.length > 0
          ? clauses
          : ['1. Establishes a multilateral working group to implement the objectives of this compact.'],
      quorumRequired: 8,
      majorityThresholdPct: 60,
    });
    setNewTitle('');
    setNewSummary('');
    setNewClausesText('');
    setShowNewForm(false);
  };

  const handleAmendmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !amendmentText.trim()) return;
    onAddAmendment(selected.id, clauseRef, amendmentText.trim());
    setAmendmentText('');
  };

  const inFavorCount = selected?.votes.filter((v) => v.choice === VoteChoice.IN_FAVOR).length ?? 0;
  const againstCount = selected?.votes.filter((v) => v.choice === VoteChoice.AGAINST).length ?? 0;
  const abstainCount = selected?.votes.filter((v) => v.choice === VoteChoice.ABSTAIN).length ?? 0;
  const totalVotes = selected?.votes.length ?? 0;
  const decisiveVotes = inFavorCount + againstCount;
  const approvalPct = decisiveVotes > 0 ? Math.round((inFavorCount / decisiveVotes) * 100) : 0;
  const userExistingVote = selected?.votes.find((v) => v.voterName === currentUser.fullName);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-[#B48327]">
            Collaborative Drafting, Amendments &amp; Transparent Roll-Call Voting
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#0A192F]">
            Resolution Center &amp; Voting
          </h1>
        </div>
        <button
          onClick={() => setShowNewForm((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-md bg-[#0B2D5C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#082043] whitespace-nowrap shrink-0"
        >
          <FilePlus2 className="h-4 w-4" />
          {showNewForm ? 'Close Proposal Form' : 'Submit Resolution Proposal'}
        </button>
      </div>

      {/* New Resolution Proposal Drawer */}
      {showNewForm && (
        <form
          onSubmit={handleCreateResolution}
          className="mt-6 space-y-4 rounded-lg border border-[#0B2D5C]/30 bg-white p-6"
        >
          <h2 className="font-serif text-xl font-semibold text-[#0A192F]">
            Draft New International Proposal (Sponsor: {currentUser.countryName})
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Resolution Title *</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Compact on Clean Cross-Border Energy Corridors"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Policy Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {POLICY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Executive Summary *</label>
            <textarea
              rows={2}
              required
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Operative Clauses (one per line)
            </label>
            <textarea
              rows={3}
              value={newClausesText}
              onChange={(e) => setNewClausesText(e.target.value)}
              placeholder="1. Calls upon participating delegations...&#10;2. Requests the Secretariat..."
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#0B2D5C] px-5 py-2 text-xs font-semibold text-white hover:bg-[#082043]"
            >
              Publish Proposal to Docket
            </button>
          </div>
        </form>
      )}

      {/* Filter & Search Bar */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
          {['All', ResolutionStatus.VOTING_OPEN, ResolutionStatus.ADOPTED, ResolutionStatus.IN_COMMITTEE].map(
            (st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === st
                    ? 'bg-white text-[#0A192F] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A192F]'
                }`}
              >
                {st}
              </button>
            ),
          )}
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search docket, title, or sponsor..."
            className="w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs focus:border-[#0B2D5C] focus:outline-none"
          />
        </div>
      </div>

      {/* Main Resolution Split */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Docket List */}
        <div className="space-y-3 lg:col-span-4">
          {filteredResolutions.map((res) => {
            const active = selected?.id === res.id;
            return (
              <button
                key={res.id}
                onClick={() => setSelectedId(res.id)}
                className={`w-full rounded-lg border p-4 text-left transition-colors ${
                  active
                    ? 'border-[#0B2D5C] bg-white'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono font-medium text-[#0B2D5C]">{res.docketNumber}</span>
                  <span className="font-semibold text-slate-700">{res.status}</span>
                </div>
                <p className="mt-1.5 font-serif text-base font-semibold text-[#0A192F]">
                  {res.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {res.sponsorCountry} · <span className="font-mono tabular-nums">{res.votes.length}</span>{' '}
                  votes · <span className="font-mono tabular-nums">{res.endorsements}</span> endorsements
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Resolution Detail + Ballot Casting */}
        {selected && (
          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold text-[#0B2D5C]">
                  {selected.docketNumber} · {selected.category} · {selected.status}
                </span>
                <button
                  onClick={() => onEndorseResolution(selected.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    selected.endorsedByUser
                      ? 'border-[#B48327] bg-[#B48327]/10 text-[#8F6519]'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <HeartHandshake className="h-3.5 w-3.5" />
                  {selected.endorsedByUser ? 'Endorsed' : 'Endorse'} (
                  <span className="font-mono tabular-nums">{selected.endorsements}</span>)
                </button>
              </div>

              <h2 className="mt-3 font-serif text-2xl font-semibold text-[#0A192F]">
                {selected.title}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Lead Sponsor: {selected.sponsorName} ({selected.sponsorCountry}) · Co-Sponsors:{' '}
                {selected.coSponsors.length > 0 ? selected.coSponsors.join(', ') : 'Open for Co-Sponsorship'}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">{selected.summary}</p>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <h3 className="text-xs font-semibold text-slate-500">Operative Clauses</h3>
                <ol className="mt-2.5 space-y-2 text-sm text-slate-800">
                  {selected.operativeClauses.map((clause, i) => (
                    <li key={i} className="leading-relaxed">
                      {clause}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Transparent Voting & Results Dashboard */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0A192F]">
                    Transparent Voting &amp; Results Dashboard
                  </h3>
                  <p className="text-xs text-slate-500">
                    Quorum: <span className="font-mono tabular-nums">{totalVotes}/{selected.quorumRequired}</span>{' '}
                    ballots · Approval threshold:{' '}
                    <span className="font-mono tabular-nums">{selected.majorityThresholdPct}%</span>{' '}
                    (Current: <span className="font-mono tabular-nums">{approvalPct}%</span>)
                  </p>
                </div>
                <select
                  aria-label="Vote capacity"
                  value={castAs}
                  onChange={(e) =>
                    setCastAs(e.target.value as 'Country Delegation' | 'Delegate Seat')
                  }
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium"
                >
                  <option value="Country Delegation">Vote as Country Delegation ({currentUser.countryCode})</option>
                  <option value="Delegate Seat">Vote as Individual Delegate Seat</option>
                </select>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-4 border-y border-slate-200 py-4 text-center">
                <div>
                  <p className="text-xs text-slate-500">In Favor</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-emerald-700 tabular-nums">
                    {inFavorCount}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Against</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-rose-700 tabular-nums">
                    {againstCount}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Abstain</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-slate-600 tabular-nums">
                    {abstainCount}
                  </p>
                </div>
              </div>

              {selected.status === ResolutionStatus.VOTING_OPEN ? (
                <div className="mt-5">
                  <p className="text-xs font-semibold text-slate-700">
                    Cast Official Ballot for {currentUser.fullName} ({currentUser.countryName})
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-3">
                    {[VoteChoice.IN_FAVOR, VoteChoice.AGAINST, VoteChoice.ABSTAIN].map((choice) => {
                      const active = userExistingVote?.choice === choice;
                      return (
                        <button
                          key={choice}
                          onClick={() => onCastVote(selected.id, choice, castAs)}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-md border px-3 py-2.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#0B2D5C] bg-[#0B2D5C] text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-xs font-medium text-slate-600">
                  Ballot closed — Status: {selected.status}.
                </p>
              )}

              {/* Roll Call Table */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold text-slate-500">Roll-Call Voting Record</h4>
                <div className="mt-2 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2 pr-4 font-medium">Delegation</th>
                        <th className="py-2 pr-4 font-medium">Delegate</th>
                        <th className="py-2 pr-4 font-medium">Capacity</th>
                        <th className="py-2 pr-4 font-medium">Ballot</th>
                        <th className="py-2 text-right font-medium">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selected.votes.map((v) => (
                        <tr key={v.id}>
                          <td className="py-2.5 pr-4 font-semibold text-[#0A192F]">{v.countryName}</td>
                          <td className="py-2.5 pr-4 text-slate-700">{v.voterName}</td>
                          <td className="py-2.5 pr-4 text-slate-500">{v.castAs}</td>
                          <td
                            className={`py-2.5 pr-4 font-semibold ${
                              v.choice === VoteChoice.IN_FAVOR
                                ? 'text-emerald-700'
                                : v.choice === VoteChoice.AGAINST
                                  ? 'text-rose-700'
                                  : 'text-slate-600'
                            }`}
                          >
                            {v.choice}
                          </td>
                          <td className="py-2.5 text-right font-mono text-slate-500 tabular-nums">
                            {v.timestamp}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Proposed Amendments */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="font-serif text-xl font-semibold text-[#0A192F]">
                Proposed Clause Amendments
              </h3>
              <form onSubmit={handleAmendmentSubmit} className="mt-4 space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <select
                    value={clauseRef}
                    onChange={(e) => setClauseRef(e.target.value)}
                    className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
                  >
                    {selected.operativeClauses.map((_, idx) => (
                      <option key={idx} value={`Operative Clause ${idx + 1}`}>
                        Operative Clause {idx + 1}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={amendmentText}
                    onChange={(e) => setAmendmentText(e.target.value)}
                    placeholder="Propose amendment wording..."
                    className="sm:col-span-2 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#0B2D5C] px-4 py-1.5 text-xs font-semibold text-[#0B2D5C] hover:bg-[#0B2D5C] hover:text-white transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Submit Amendment
                </button>
              </form>

              <div className="mt-5 divide-y divide-slate-200">
                {selected.amendments.length === 0 ? (
                  <p className="py-4 text-xs text-slate-500">No amendments filed on this draft yet.</p>
                ) : (
                  selected.amendments.map((amd) => (
                    <div key={amd.id} className="py-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span>
                          <strong className="text-[#0A192F]">{amd.clauseRef}</strong> ·{' '}
                          {amd.authorName} ({amd.countryName})
                        </span>
                        <span className="font-semibold text-[#0B2D5C]">{amd.status}</span>
                      </div>
                      <p className="mt-1.5 text-sm text-slate-700">{amd.proposedText}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Voting Audit Log Slice */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="font-serif text-lg font-semibold text-[#0A192F]">
                Recent Platform Voting &amp; Amendment Audit Log
              </h3>
              <div className="mt-3 divide-y divide-slate-100 text-xs">
                {auditLogs.slice(0, 6).map((log) => (
                  <div key={log.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <div>
                      <span className="font-mono font-semibold text-[#0B2D5C]">{log.action}</span>{' '}
                      <span className="text-slate-700">· {log.actor} · {log.detail}</span>
                    </div>
                    <span className="font-mono text-slate-400 tabular-nums">{log.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
