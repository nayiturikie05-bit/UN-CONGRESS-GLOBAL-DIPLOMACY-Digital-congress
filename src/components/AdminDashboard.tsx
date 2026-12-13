import React, { useState } from 'react';
import { CalendarPlus, CheckCircle2, FilePlus, ShieldCheck, Sliders, XCircle } from 'lucide-react';
import {
  AssemblySession,
  AuditLogEntry,
  CongressEvent,
  CountryDelegation,
  DelegateProfile,
  EventRegistration,
  PlatformRole,
  PublicationItem,
  Resolution,
  ResolutionStatus,
  VerificationStatus,
} from '../types/congress';

interface AdminDashboardProps {
  currentUser: DelegateProfile;
  delegates: DelegateProfile[];
  delegations: CountryDelegation[];
  resolutions: Resolution[];
  sessions: AssemblySession[];
  events: CongressEvent[];
  eventRegistrations: EventRegistration[];
  auditLogs: AuditLogEntry[];
  onVerifyDelegate: (
    delegateId: string,
    status: VerificationStatus,
    institutionalVerified: boolean,
  ) => void;
  onUpdateResolutionControls: (
    resolutionId: string,
    status: ResolutionStatus,
    quorumRequired: number,
    majorityThresholdPct: number,
  ) => void;
  onScheduleSession: (payload: {
    title: string;
    committee: string;
    date: string;
    location: string;
    chair: string;
    agenda: string;
  }) => void;
  onAddPublication: (payload: {
    category: PublicationItem['category'];
    title: string;
    excerpt: string;
    bodyText: string;
  }) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentUser,
  delegates,
  delegations,
  resolutions,
  sessions,
  eventRegistrations,
  auditLogs,
  onVerifyDelegate,
  onUpdateResolutionControls,
  onScheduleSession,
  onAddPublication,
}) => {
  const [adminTab, setAdminTab] = useState<'verification' | 'voting' | 'sessions' | 'audit'>(
    'verification',
  );

  const [sesTitle, setSesTitle] = useState('');
  const [sesCommittee, setSesCommittee] = useState('General Assembly Plenary');
  const [sesDate, setSesDate] = useState('2027-01-15 · 10:00 CAT');
  const [sesLocation, setSesLocation] = useState('Kigali Hybrid Hall');
  const [sesAgenda, setSesAgenda] = useState('01. Opening Credentials\n02. Policy Compact Review');

  const [pubCategory, setPubCategory] =
    useState<PublicationItem['category']>('Congress Announcement');
  const [pubTitle, setPubTitle] = useState('');
  const [pubExcerpt, setPubExcerpt] = useState('');
  const [pubBody, setPubBody] = useState('');

  const verifiedCount = delegates.filter(
    (d) => d.verificationStatus === VerificationStatus.VERIFIED,
  ).length;
  const pendingCount = delegates.filter(
    (d) => d.verificationStatus === VerificationStatus.PENDING,
  ).length;

  const isExecutiveOrAdmin = [
    PlatformRole.FOUNDER,
    PlatformRole.EXECUTIVE_DIRECTOR,
    PlatformRole.SECRETARY_GENERAL,
    PlatformRole.DEPUTY_SECRETARY_GENERAL,
    PlatformRole.PRESIDENT_OF_CONGRESS,
    PlatformRole.ADMINISTRATOR,
    PlatformRole.MODERATOR,
  ].includes(currentUser.role);

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sesTitle.trim()) return;
    onScheduleSession({
      title: sesTitle.trim(),
      committee: sesCommittee,
      date: sesDate,
      location: sesLocation,
      chair: currentUser.fullName,
      agenda: sesAgenda,
    });
    setSesTitle('');
  };

  const handlePubSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pubTitle.trim() || !pubBody.trim()) return;
    onAddPublication({
      category: pubCategory,
      title: pubTitle.trim(),
      excerpt: pubExcerpt.trim() || pubBody.trim().slice(0, 120),
      bodyText: pubBody.trim(),
    });
    setPubTitle('');
    setPubExcerpt('');
    setPubBody('');
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-[#B48327]">
            Executive Council &amp; Secretariat Governance · Active Role: {currentUser.role}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#0A192F]">
            Global Administration Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
          {[
            { id: 'verification', label: 'Delegates & Verification' },
            { id: 'voting', label: 'Voting & Resolutions' },
            { id: 'sessions', label: 'Sessions & Publications' },
            { id: 'audit', label: 'Audit & Security Log' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() =>
                setAdminTab(tab.id as 'verification' | 'voting' | 'sessions' | 'audit')
              }
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                adminTab === tab.id
                  ? 'bg-white text-[#0A192F] shadow-sm'
                  : 'text-slate-600 hover:text-[#0A192F]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {!isExecutiveOrAdmin && (
        <div className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
          Viewing in read-only mode as <strong>{currentUser.role}</strong>. Switch to an administrative or leadership role via the Account Portal to approve applications or modify voting rules.
        </div>
      )}

      {/* Statistical Overview Strip */}
      <div className="mt-6 grid grid-cols-2 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="p-5">
          <p className="text-xs text-slate-500">Verified Delegates</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#0A192F] tabular-nums">
            {verifiedCount}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            <span className="font-mono tabular-nums">{pendingCount}</span> pending review
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-slate-500">Country Delegations</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#0A192F] tabular-nums">
            {delegations.length}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">Accredited member missions</p>
        </div>
        <div className="p-5">
          <p className="text-xs text-slate-500">Active Sessions &amp; Passes</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#0A192F] tabular-nums">
            {sessions.length} / {eventRegistrations.length}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">Sessions / issued tickets</p>
        </div>
        <div className="p-5">
          <p className="text-xs text-slate-500">Audited Platform Events</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#0A192F] tabular-nums">
            {auditLogs.length}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">Immutable action entries</p>
        </div>
      </div>

      {/* TAB 1: DELEGATE & INSTITUTION VERIFICATION */}
      {adminTab === 'verification' && (
        <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="font-serif text-xl font-semibold text-[#0A192F]">
            Delegate Applications &amp; Institutional Verification
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-3 pr-4 font-medium">Delegate</th>
                  <th className="py-3 pr-4 font-medium">Country &amp; Category</th>
                  <th className="py-3 pr-4 font-medium">Organization</th>
                  <th className="py-3 pr-4 font-medium">Role</th>
                  <th className="py-3 pr-4 font-medium">Status</th>
                  <th className="py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {delegates.map((del) => (
                  <tr key={del.id}>
                    <td className="py-3.5 pr-4">
                      <p className="font-semibold text-[#0A192F]">{del.fullName}</p>
                      <p className="text-slate-500">{del.email}</p>
                    </td>
                    <td className="py-3.5 pr-4">
                      <p className="font-medium text-slate-800">{del.countryName}</p>
                      <p className="text-slate-500">{del.applicantCategory}</p>
                    </td>
                    <td className="py-3.5 pr-4">
                      <p className="text-slate-800">{del.organization}</p>
                      <p className="text-slate-500">
                        {del.institutionalVerified ? 'Institution Verified' : 'Institution Unverified'}
                      </p>
                    </td>
                    <td className="py-3.5 pr-4 text-slate-700">{del.role}</td>
                    <td className="py-3.5 pr-4 font-semibold text-[#0B2D5C]">
                      {del.verificationStatus}
                    </td>
                    <td className="py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          disabled={!isExecutiveOrAdmin}
                          onClick={() =>
                            onVerifyDelegate(del.id, VerificationStatus.VERIFIED, true)
                          }
                          className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-40"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Verify
                        </button>
                        <button
                          disabled={!isExecutiveOrAdmin}
                          onClick={() =>
                            onVerifyDelegate(del.id, VerificationStatus.REJECTED, false)
                          }
                          className="inline-flex items-center gap-1 rounded border border-rose-300 bg-rose-50 px-2.5 py-1 font-semibold text-rose-800 hover:bg-rose-100 disabled:opacity-40"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Decline
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: CONTROL VOTING SESSIONS & RULES */}
      {adminTab === 'voting' && (
        <div className="mt-8 space-y-4">
          {resolutions.map((res) => (
            <div
              key={res.id}
              className="flex flex-col justify-between gap-4 rounded-lg border border-slate-200 bg-white p-5 md:flex-row md:items-center"
            >
              <div>
                <p className="font-mono text-xs text-[#0B2D5C]">
                  {res.docketNumber} · {res.votes.length} recorded ballots
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-[#0A192F]">{res.title}</h3>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <label className="flex items-center gap-1.5 text-slate-600">
                  <Sliders className="h-3.5 w-3.5" />
                  Status:
                  <select
                    disabled={!isExecutiveOrAdmin}
                    value={res.status}
                    onChange={(e) =>
                      onUpdateResolutionControls(
                        res.id,
                        e.target.value as ResolutionStatus,
                        res.quorumRequired,
                        res.majorityThresholdPct,
                      )
                    }
                    className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-[#0A192F] disabled:opacity-50"
                  >
                    {Object.values(ResolutionStatus).map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex items-center gap-1.5 text-slate-600">
                  Quorum:
                  <input
                    type="number"
                    min={1}
                    max={50}
                    disabled={!isExecutiveOrAdmin}
                    value={res.quorumRequired}
                    onChange={(e) =>
                      onUpdateResolutionControls(
                        res.id,
                        res.status,
                        Number(e.target.value) || 8,
                        res.majorityThresholdPct,
                      )
                    }
                    className="w-16 rounded border border-slate-300 px-2 py-1 font-mono tabular-nums"
                  />
                </label>
                <label className="flex items-center gap-1.5 text-slate-600">
                  Majority %:
                  <input
                    type="number"
                    min={50}
                    max={90}
                    disabled={!isExecutiveOrAdmin}
                    value={res.majorityThresholdPct}
                    onChange={(e) =>
                      onUpdateResolutionControls(
                        res.id,
                        res.status,
                        res.quorumRequired,
                        Number(e.target.value) || 60,
                      )
                    }
                    className="w-16 rounded border border-slate-300 px-2 py-1 font-mono tabular-nums"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: SCHEDULE SESSIONS & MANAGE PUBLICATIONS */}
      {adminTab === 'sessions' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <form
            onSubmit={handleScheduleSubmit}
            className="space-y-4 rounded-lg border border-slate-200 bg-white p-6"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B48327]">
              <CalendarPlus className="h-4 w-4" />
              General Assembly Scheduling
            </div>
            <h2 className="font-serif text-xl font-semibold text-[#0A192F]">
              Schedule Congress Session
            </h2>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Session Title *</label>
              <input
                type="text"
                required
                disabled={!isExecutiveOrAdmin}
                value={sesTitle}
                onChange={(e) => setSesTitle(e.target.value)}
                placeholder="e.g., Special Session on Global Water Security"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Committee</label>
                <input
                  type="text"
                  disabled={!isExecutiveOrAdmin}
                  value={sesCommittee}
                  onChange={(e) => setSesCommittee(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Date &amp; Time</label>
                <input
                  type="text"
                  disabled={!isExecutiveOrAdmin}
                  value={sesDate}
                  onChange={(e) => setSesDate(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Location / Hall</label>
              <input
                type="text"
                disabled={!isExecutiveOrAdmin}
                value={sesLocation}
                onChange={(e) => setSesLocation(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Agenda Items (one per line)
              </label>
              <textarea
                rows={3}
                disabled={!isExecutiveOrAdmin}
                value={sesAgenda}
                onChange={(e) => setSesAgenda(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={!isExecutiveOrAdmin}
              className="rounded-md bg-[#0B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#082043] disabled:opacity-40"
            >
              Publish Session to Assembly Calendar
            </button>
          </form>

          <form
            onSubmit={handlePubSubmit}
            className="space-y-4 rounded-lg border border-slate-200 bg-white p-6"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B48327]">
              <FilePlus className="h-4 w-4" />
              Press &amp; Secretariat Dispatch
            </div>
            <h2 className="font-serif text-xl font-semibold text-[#0A192F]">
              Publish Official Statement or Report
            </h2>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Category</label>
              <select
                disabled={!isExecutiveOrAdmin}
                value={pubCategory}
                onChange={(e) => setPubCategory(e.target.value as PublicationItem['category'])}
                className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="Congress Announcement">Congress Announcement</option>
                <option value="Policy Publication">Policy Publication</option>
                <option value="Country Report">Country Report</option>
                <option value="Research Paper">Research Paper</option>
                <option value="Official Statement">Official Statement</option>
                <option value="Event Coverage">Event Coverage</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Headline *</label>
              <input
                type="text"
                required
                disabled={!isExecutiveOrAdmin}
                value={pubTitle}
                onChange={(e) => setPubTitle(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Summary Excerpt</label>
              <input
                type="text"
                disabled={!isExecutiveOrAdmin}
                value={pubExcerpt}
                onChange={(e) => setPubExcerpt(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Full Text *</label>
              <textarea
                rows={3}
                required
                disabled={!isExecutiveOrAdmin}
                value={pubBody}
                onChange={(e) => setPubBody(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={!isExecutiveOrAdmin}
              className="rounded-md bg-[#0B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#082043] disabled:opacity-40"
            >
              Publish to News Center
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: PLATFORM AUDIT & SECURITY LOG */}
      {adminTab === 'audit' && (
        <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0B2D5C]">
            <ShieldCheck className="h-4 w-4" />
            Role-Based Access &amp; Transparent Governance Trail
          </div>
          <h2 className="mt-1 font-serif text-xl font-semibold text-[#0A192F]">
            Platform Audit Log
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4 font-medium">Timestamp</th>
                  <th className="py-2.5 pr-4 font-medium">Actor</th>
                  <th className="py-2.5 pr-4 font-medium">Action</th>
                  <th className="py-2.5 pr-4 font-medium">Target</th>
                  <th className="py-2.5 font-medium">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {auditLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-3 pr-4 font-mono text-slate-500 tabular-nums whitespace-nowrap">
                      {log.timestamp}
                    </td>
                    <td className="py-3 pr-4 font-semibold text-[#0A192F]">{log.actor}</td>
                    <td className="py-3 pr-4 font-mono text-[#0B2D5C]">{log.action}</td>
                    <td className="py-3 pr-4 text-slate-700">{log.target}</td>
                    <td className="py-3 text-slate-600">{log.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
