import React, { useState } from 'react';
import {
  Gavel,
  Languages,
  Mic,
  Radio,
  Scale,
  Send,
  ShieldAlert,
  ThumbsUp,
  Video,
} from 'lucide-react';
import {
  AssemblySession,
  CourtCase,
  DelegateProfile,
  LiveQuestion,
  LiveSpeakerRequest,
  PlatformRole,
  SecurityScenario,
  VoteChoice,
} from '../types/congress';

export type AssemblySubTab = 'general-assembly' | 'security-council' | 'court' | 'live';

interface AssembliesWorkspaceProps {
  activeSubTab: AssemblySubTab;
  onSubTabChange: (tab: AssemblySubTab) => void;
  currentUser: DelegateProfile;
  sessions: AssemblySession[];
  securityScenarios: SecurityScenario[];
  courtCases: CourtCase[];
  speakerQueue: LiveSpeakerRequest[];
  liveQuestions: LiveQuestion[];
  liveRecordingActive: boolean;
  onAddDebateStatement: (sessionId: string, statement: string) => void;
  onVoteSecuritySim: (scenarioId: string, choice: VoteChoice) => void;
  onSubmitCourtMemorial: (
    caseId: string,
    role: 'Applicant Counsel' | 'Respondent Counsel' | 'Amicus Researcher',
    summary: string,
  ) => void;
  onRequestSpeakerFloor: (topic: string) => void;
  onAdvanceSpeakerFloor: () => void;
  onToggleLiveRecording: () => void;
  onSubmitLiveQuestion: (question: string) => void;
  onUpvoteLiveQuestion: (questionId: string) => void;
}

const INTERPRETATION_CHANNELS: Record<
  string,
  { label: string; floorBanner: string; chairNote: string }
> = {
  en: {
    label: 'English (Original Floor)',
    floorBanner: 'Plenary Floor Active — Simultaneous 6-Language Interpretation Synchronized',
    chairNote: 'The Chair invites delegations to limit floor interventions to ninety seconds.',
  },
  fr: {
    label: 'Français',
    floorBanner: 'Séance Plénière Active — Interprétation simultanée en 6 langues synchronisée',
    chairNote: 'La Présidence invite les délégations à limiter leurs interventions à quatre-vingt-dix secondes.',
  },
  rw: {
    label: 'Kinyarwanda',
    floorBanner: 'Inteko Rusange Iri Kuba — Ubusobanuro mu ndimi esheshatu burahujwe',
    chairNote: 'Umuyobozi arasaba intumwa kugenera ijambo ryazo amasegonda mirongo cyenda.',
  },
  es: {
    label: 'Español',
    floorBanner: 'Sesión Plenaria Activa — Interpretación simultánea en 6 idiomas sincronizada',
    chairNote: 'La Presidencia invita a las delegaciones a limitar sus intervenciones a noventa segundos.',
  },
  ar: {
    label: 'العربية',
    floorBanner: 'الجلسة العامة نشطة — الترجمة الفورية بست لغات متزامنة',
    chairNote: 'تدعو الرئاسة الوفود إلى حصر مداخلاتها في تسعين ثانية.',
  },
  zh: {
    label: '中文',
    floorBanner: '全体会议进行中 — 六种语言同声传译已同步',
    chairNote: '主席团请各代表团将发言时间控制在九十秒以内。',
  },
};

export const AssembliesWorkspace: React.FC<AssembliesWorkspaceProps> = ({
  activeSubTab,
  onSubTabChange,
  currentUser,
  sessions,
  securityScenarios,
  courtCases,
  speakerQueue,
  liveQuestions,
  liveRecordingActive,
  onAddDebateStatement,
  onVoteSecuritySim,
  onSubmitCourtMemorial,
  onRequestSpeakerFloor,
  onAdvanceSpeakerFloor,
  onToggleLiveRecording,
  onSubmitLiveQuestion,
  onUpvoteLiveQuestion,
}) => {
  const [selectedSessionId, setSelectedSessionId] = useState(sessions[0]?.id ?? '');
  const [statementText, setStatementText] = useState('');

  const [selectedScenarioId, setSelectedScenarioId] = useState(securityScenarios[0]?.id ?? '');
  const [selectedCaseId, setSelectedCaseId] = useState(courtCases[0]?.id ?? '');
  const [courtRole, setCourtRole] = useState<'Applicant Counsel' | 'Respondent Counsel' | 'Amicus Researcher'>(
    'Applicant Counsel',
  );
  const [memorialText, setMemorialText] = useState('');

  const [interpLang, setInterpLang] = useState<string>('en');
  const [speakerTopic, setSpeakerTopic] = useState('');
  const [questionText, setQuestionText] = useState('');

  const selectedSession = sessions.find((s) => s.id === selectedSessionId) ?? sessions[0];
  const selectedScenario =
    securityScenarios.find((sc) => sc.id === selectedScenarioId) ?? securityScenarios[0];
  const selectedCase = courtCases.find((c) => c.id === selectedCaseId) ?? courtCases[0];

  const isModeratorOrChair = [
    PlatformRole.FOUNDER,
    PlatformRole.SECRETARY_GENERAL,
    PlatformRole.DEPUTY_SECRETARY_GENERAL,
    PlatformRole.PRESIDENT_OF_CONGRESS,
    PlatformRole.ASSEMBLY_PRESIDENT,
    PlatformRole.COUNCIL_PRESIDENT,
    PlatformRole.MODERATOR,
    PlatformRole.ADMINISTRATOR,
  ].includes(currentUser.role);

  const activeSpeaker = speakerQueue.find((s) => s.status === 'Speaking');
  const queuedSpeakers = speakerQueue.filter((s) => s.status === 'Queued');
  const interp = INTERPRETATION_CHANNELS[interpLang] ?? INTERPRETATION_CHANNELS.en;

  const handleStatementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!statementText.trim() || !selectedSession) return;
    onAddDebateStatement(selectedSession.id, statementText.trim());
    setStatementText('');
  };

  const handleMemorialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memorialText.trim() || !selectedCase) return;
    onSubmitCourtMemorial(selectedCase.id, courtRole, memorialText.trim());
    setMemorialText('');
  };

  const handleSpeakerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!speakerTopic.trim()) return;
    onRequestSpeakerFloor(speakerTopic.trim());
    setSpeakerTopic('');
  };

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    onSubmitLiveQuestion(questionText.trim());
    setQuestionText('');
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Sub-navigation Segmented Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-[#B48327]">
            Diplomatic Chambers &amp; Parliamentary Simulations
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#0A192F]">
            Assemblies &amp; Live Chambers
          </h1>
        </div>
        <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
          {[
            { id: 'general-assembly', label: 'General Assembly' },
            { id: 'security-council', label: 'Security Council Sim' },
            { id: 'court', label: 'International Court Sim' },
            { id: 'live', label: 'Live Congress' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => onSubTabChange(tab.id as AssemblySubTab)}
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

      {/* A. GENERAL ASSEMBLY */}
      {activeSubTab === 'general-assembly' && selectedSession && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <h2 className="text-xs font-semibold text-slate-500">Global Assembly Sessions</h2>
            {sessions.map((ses) => {
              const active = ses.id === selectedSession.id;
              return (
                <button
                  key={ses.id}
                  onClick={() => setSelectedSessionId(ses.id)}
                  className={`w-full rounded-lg border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#0B2D5C] bg-white'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono font-medium text-[#0B2D5C]">{ses.code}</span>
                    <span className="font-semibold text-slate-700">{ses.status}</span>
                  </div>
                  <p className="mt-1.5 font-serif text-base font-semibold text-[#0A192F]">
                    {ses.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {ses.committee} · {ses.date}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-mono font-medium text-[#0B2D5C]">{selectedSession.code}</span>
                <span>
                  {selectedSession.location} · Chair: {selectedSession.chair}
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0A192F]">
                {selectedSession.title}
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-6 border-t border-slate-200 pt-5 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">Order of the Day (Agenda)</h3>
                  <ul className="mt-2 space-y-2 text-sm text-slate-700">
                    {selectedSession.agendaItems.map((item) => (
                      <li key={item} className="border-b border-slate-100 pb-1.5 last:border-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">Official Session Record</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {selectedSession.summaryRecord}
                  </p>
                </div>
              </div>
            </div>

            {/* International Debates Feed */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="font-serif text-xl font-semibold text-[#0A192F]">
                International Debate Record
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Submit an official floor intervention as {currentUser.fullName} ({currentUser.countryName})
              </p>

              <form onSubmit={handleStatementSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={statementText}
                  onChange={(e) => setStatementText(e.target.value)}
                  placeholder="Enter delegation floor statement for the official record..."
                  className="flex-1 rounded-md border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#082043] whitespace-nowrap shrink-0"
                >
                  <Send className="h-3.5 w-3.5" />
                  Record Statement
                </button>
              </form>

              <div className="mt-6 divide-y divide-slate-200">
                {selectedSession.debates.length === 0 ? (
                  <p className="py-6 text-center text-sm text-slate-500">
                    No floor statements recorded yet for this session.
                  </p>
                ) : (
                  selectedSession.debates.map((deb) => (
                    <div key={deb.id} className="py-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-[#0A192F]">
                          {deb.speakerName} · Delegation of {deb.countryName}
                        </span>
                        <span className="font-mono tabular-nums">
                          {deb.role} · {deb.timestamp}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{deb.statement}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* B. SECURITY COUNCIL SIMULATION */}
      {activeSubTab === 'security-council' && selectedScenario && (
        <div className="mt-8 space-y-8">
          {/* Mandatory Distinction Notice */}
          <div className="flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div>
              <p className="font-semibold">
                Educational Simulation Notice — Distinct from Official UN Security Council Proceedings
              </p>
              <p className="mt-0.5 text-amber-900">
                All crisis exercises, peacebuilding proposals, and council votes in this module are structured educational simulations operated independently by UN CONGRESS for diplomatic training.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-slate-200 bg-white lg:grid-cols-12">
            <div className="min-h-[220px] bg-[#0A192F] lg:col-span-5">
              <img
                src="/src/assets/images/security_council_chamber_1797139417720.jpg"
                alt="Circular Council Chamber for diplomatic peacebuilding simulations"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 lg:col-span-7">
              <p className="text-xs font-medium text-[#B48327]">
                {selectedScenario.code} · {selectedScenario.region} · {selectedScenario.urgency}
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#0A192F]">
                {selectedScenario.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {selectedScenario.briefing}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {securityScenarios.map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => setSelectedScenarioId(sc.id)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      sc.id === selectedScenario.id
                        ? 'border-[#0B2D5C] bg-[#0B2D5C] text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {sc.code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-7">
              <h3 className="font-serif text-xl font-semibold text-[#0A192F]">
                Peacebuilding &amp; Conflict Prevention Proposals
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                {selectedScenario.peacebuildingProposals.map((prop, idx) => (
                  <li key={prop} className="flex gap-3 border-b border-slate-100 pb-3 last:border-0">
                    <span className="font-mono text-xs font-semibold text-[#B48327]">
                      0{idx + 1}.
                    </span>
                    <span>{prop}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-5">
              <p className="text-xs font-medium text-slate-500">Simulated Council Ballot</p>
              <h3 className="mt-1 font-serif text-lg font-semibold text-[#0A192F]">
                {selectedScenario.draftResolutionTitle}
              </h3>

              <div className="mt-4 space-y-2.5 text-xs">
                {[
                  { label: 'In Favor', count: selectedScenario.votes.inFavor, color: 'bg-emerald-600' },
                  { label: 'Against', count: selectedScenario.votes.against, color: 'bg-rose-600' },
                  { label: 'Abstain', count: selectedScenario.votes.abstain, color: 'bg-slate-400' },
                ].map((bar) => {
                  const total =
                    selectedScenario.votes.inFavor +
                    selectedScenario.votes.against +
                    selectedScenario.votes.abstain;
                  const pct = total > 0 ? Math.round((bar.count / total) * 100) : 0;
                  return (
                    <div key={bar.label}>
                      <div className="flex justify-between text-slate-700">
                        <span className="font-medium">{bar.label}</span>
                        <span className="font-mono tabular-nums">
                          {bar.count} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded bg-slate-100">
                        <div className={`h-full ${bar.color}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-xs font-semibold text-slate-700">
                  Cast Simulation Vote ({currentUser.countryName})
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {[VoteChoice.IN_FAVOR, VoteChoice.AGAINST, VoteChoice.ABSTAIN].map((choice) => {
                    const active = selectedScenario.userSimulatedVote === choice;
                    return (
                      <button
                        key={choice}
                        onClick={() => onVoteSecuritySim(selectedScenario.id, choice)}
                        className={`rounded-md border px-2 py-2 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#0B2D5C] bg-[#0B2D5C] text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* C. INTERNATIONAL COURT SIMULATION */}
      {activeSubTab === 'court' && selectedCase && (
        <div className="mt-8 space-y-6">
          <div className="flex items-start gap-3 rounded-lg border border-slate-300 bg-slate-50 p-4 text-xs text-slate-800">
            <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[#0B2D5C]" />
            <div>
              <p className="font-semibold">
                Educational Moot Court Notice — Non-Binding Legal Proceedings
              </p>
              <p className="mt-0.5 text-slate-600">
                Decisions, memorials, and advisory opinions in the International Court Simulation serve purely educational and legal research purposes and carry no binding judicial authority.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <h2 className="text-xs font-semibold text-slate-500">Moot Court Dockets</h2>
              {courtCases.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCaseId(c.id)}
                  className={`w-full rounded-lg border p-4 text-left transition-colors ${
                    c.id === selectedCase.id
                      ? 'border-[#0B2D5C] bg-white'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between text-xs text-slate-500">
                    <span className="font-mono font-medium text-[#0B2D5C]">{c.docket}</span>
                    <span>{c.stage}</span>
                  </div>
                  <p className="mt-1.5 font-serif text-base font-semibold text-[#0A192F]">
                    {c.title}
                  </p>
                </button>
              ))}
            </div>

            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <p className="font-mono text-xs text-[#0B2D5C]">
                  {selectedCase.docket} · {selectedCase.stage}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#0A192F]">
                  {selectedCase.title}
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 border-y border-slate-200 py-4 text-xs text-slate-600 sm:grid-cols-3">
                  <div>
                    <span className="font-semibold text-slate-800">Applicant:</span>{' '}
                    {selectedCase.applicantParty}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Respondent:</span>{' '}
                    {selectedCase.respondentParty}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Presiding Panel:</span>{' '}
                    {selectedCase.presidingPanel}
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-xs font-semibold text-slate-500">Question Presented</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {selectedCase.legalQuestion}
                  </p>
                </div>

                <div className="mt-4">
                  <h3 className="text-xs font-semibold text-slate-500">Study Precedents &amp; Instruments</h3>
                  <ul className="mt-1.5 list-disc pl-5 text-xs text-slate-600">
                    {selectedCase.precedentsCited.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Submit Moot Brief */}
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="font-serif text-xl font-semibold text-[#0A192F]">
                  Case Submissions &amp; Written Memorials
                </h3>
                <form onSubmit={handleMemorialSubmit} className="mt-4 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="text-xs font-semibold text-slate-700">Simulation Role:</label>
                    <select
                      value={courtRole}
                      onChange={(e) =>
                        setCourtRole(
                          e.target.value as 'Applicant Counsel' | 'Respondent Counsel' | 'Amicus Researcher',
                        )
                      }
                      className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium"
                    >
                      <option value="Applicant Counsel">Applicant Counsel</option>
                      <option value="Respondent Counsel">Respondent Counsel</option>
                      <option value="Amicus Researcher">Amicus Researcher</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      type="text"
                      value={memorialText}
                      onChange={(e) => setMemorialText(e.target.value)}
                      placeholder="File legal argument or research memorial summary..."
                      className="flex-1 rounded-md border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-md bg-[#0B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#082043] whitespace-nowrap shrink-0"
                    >
                      Submit Memorial
                    </button>
                  </div>
                </form>

                <div className="mt-6 divide-y divide-slate-200">
                  {selectedCase.submissions.length === 0 ? (
                    <p className="py-5 text-center text-sm text-slate-500">
                      No memorials submitted yet. File the opening submission above.
                    </p>
                  ) : (
                    selectedCase.submissions.map((sub) => (
                      <div key={sub.id} className="py-4">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="font-semibold text-[#0A192F]">
                            {sub.author} · {sub.role}
                          </span>
                          <span className="font-mono tabular-nums">{sub.date}</span>
                        </div>
                        <p className="mt-1.5 text-sm text-slate-700">{sub.summary}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* D. LIVE CONGRESS */}
      {activeSubTab === 'live' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* Virtual Plenary Stage */}
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-[#0A192F] text-white">
              <div className="relative aspect-video">
                <img
                  src="/src/assets/images/hero_diplomatic_assembly_1797139416989.jpg"
                  alt="Live UN CONGRESS Plenary Session feed"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/35 to-transparent p-6 flex flex-col justify-between">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded bg-[#0A192F]/80 px-3 py-1 text-xs font-semibold text-[#E6C16E]">
                      <Radio className="h-3.5 w-3.5" />
                      {liveRecordingActive ? 'PLENARY ARCHIVE RECORDING ACTIVE' : 'VIRTUAL PLENARY CHAMBER'}
                    </span>
                    <div className="flex items-center gap-2 rounded bg-[#0A192F]/85 px-3 py-1.5 text-xs">
                      <Languages className="h-3.5 w-3.5 text-[#E6C16E]" />
                      <select
                        aria-label="Simultaneous interpretation language"
                        value={interpLang}
                        onChange={(e) => setInterpLang(e.target.value)}
                        className="bg-transparent font-medium text-white focus:outline-none"
                      >
                        {Object.entries(INTERPRETATION_CHANNELS).map(([code, ch]) => (
                          <option key={code} value={code} className="text-[#0A192F]">
                            {ch.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#E6C16E]">{interp.floorBanner}</p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold">
                      {activeSpeaker
                        ? `Floor Recognized: ${activeSpeaker.delegateName} (${activeSpeaker.countryName})`
                        : 'Floor Open — Request Recognition'}
                    </h2>
                    <p className="mt-1 text-sm text-slate-200">
                      {activeSpeaker ? activeSpeaker.topic : interp.chairNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Moderation & Floor Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 bg-[#0B2344] px-6 py-3.5 text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <Video className="h-4 w-4 text-[#E6C16E]" />
                  <span>{interp.chairNote}</span>
                </div>
                {isModeratorOrChair && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={onAdvanceSpeakerFloor}
                      className="inline-flex items-center gap-1.5 rounded bg-[#C99A2E] px-3 py-1.5 font-semibold text-[#0A192F] hover:bg-[#d8aa3d] whitespace-nowrap shrink-0"
                    >
                      <Gavel className="h-3.5 w-3.5" />
                      Recognize Next Speaker
                    </button>
                    <button
                      onClick={onToggleLiveRecording}
                      className="rounded border border-slate-600 px-3 py-1.5 font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                    >
                      {liveRecordingActive ? 'Stop Recording' : 'Record Session'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Live Audience Q&A */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="font-serif text-xl font-semibold text-[#0A192F]">
                Live Audience &amp; Delegate Q&amp;A
              </h3>
              <form onSubmit={handleQuestionSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Submit a question to the Plenary Chair or current speaker..."
                  className="flex-1 rounded-md border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#0B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#082043] whitespace-nowrap shrink-0"
                >
                  Submit Question
                </button>
              </form>
              <div className="mt-5 divide-y divide-slate-200">
                {liveQuestions.map((q) => (
                  <div key={q.id} className="flex items-start justify-between gap-4 py-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        <span className="font-semibold text-[#0A192F]">{q.authorName}</span> ·{' '}
                        {q.countryName} · <span className="font-mono tabular-nums">{q.timestamp}</span>
                      </p>
                      <p className="mt-1 text-sm text-slate-800">{q.question}</p>
                    </div>
                    <button
                      onClick={() => onUpvoteLiveQuestion(q.id)}
                      className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-semibold tabular-nums shrink-0 ${
                        q.upvotedByUser
                          ? 'border-[#0B2D5C] bg-[#0B2D5C] text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <ThumbsUp className="h-3 w-3" />
                      {q.upvotes}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Rail: Speaker Queue & Request Floor */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <h3 className="font-serif text-lg font-semibold text-[#0A192F]">
                Request the Floor
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Join the speaker queue as {currentUser.fullName} ({currentUser.countryName})
              </p>
              <form onSubmit={handleSpeakerSubmit} className="mt-3 space-y-3">
                <input
                  type="text"
                  value={speakerTopic}
                  onChange={(e) => setSpeakerTopic(e.target.value)}
                  placeholder="Topic or clause reference..."
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#082043]"
                >
                  <Mic className="h-3.5 w-3.5" />
                  Request Speaking Slot
                </button>
              </form>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <h3 className="font-serif text-lg font-semibold text-[#0A192F]">
                Speaker Queue (<span className="font-mono tabular-nums">{queuedSpeakers.length}</span> waiting)
              </h3>
              <div className="mt-4 divide-y divide-slate-200">
                {speakerQueue.filter((s) => s.status !== 'Completed').map((sp) => (
                  <div key={sp.id} className="py-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0A192F]">{sp.delegateName}</span>
                      <span
                        className={`font-semibold ${
                          sp.status === 'Speaking' ? 'text-[#B48327]' : 'text-slate-500'
                        }`}
                      >
                        {sp.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">{sp.countryName}</p>
                    <p className="mt-1 text-xs text-slate-700">{sp.topic}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
