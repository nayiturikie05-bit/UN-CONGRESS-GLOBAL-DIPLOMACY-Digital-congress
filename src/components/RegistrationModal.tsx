import React, { useState } from 'react';
import { CheckCircle2, ShieldAlert, Upload, X } from 'lucide-react';
import { POLICY_CATEGORIES } from '../data/seedData';
import {
  ApplicantCategory,
  CountryDelegation,
  DelegateProfile,
  PlatformRole,
  VerificationStatus,
} from '../types/congress';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: DelegateProfile;
  delegates: DelegateProfile[];
  delegations: CountryDelegation[];
  onRegister: (payload: {
    fullName: string;
    countryCode: string;
    countryName: string;
    email: string;
    photoUrl?: string;
    applicantCategory: ApplicantCategory;
    professionalBackground: string;
    organization: string;
    position: string;
    expertise: string[];
    biography: string;
    languages: string[];
  }) => void;
  onSwitchUser: (delegateId: string) => void;
  onSwitchRole: (role: PlatformRole) => void;
  onOpenAdmin: () => void;
}

const ALL_ROLES = Object.values(PlatformRole);
const ALL_CATEGORIES = Object.values(ApplicantCategory);

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  delegates,
  delegations,
  onRegister,
  onSwitchUser,
  onSwitchRole,
  onOpenAdmin,
}) => {
  const [tab, setTab] = useState<'register' | 'profile'>('profile');
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('RWA');
  const [email, setEmail] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [applicantCategory, setApplicantCategory] = useState<ApplicantCategory>(
    ApplicantCategory.INTERNATIONAL_DELEGATE,
  );
  const [professionalBackground, setProfessionalBackground] = useState('');
  const [organization, setOrganization] = useState('');
  const [position, setPosition] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState<string[]>([
    'International Peace and Security',
  ]);
  const [biography, setBiography] = useState('');
  const [languagesInput, setLanguagesInput] = useState('English, Français');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');

  if (!isOpen) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 600_000) {
      setErrorMsg('Please select a profile image under 600 KB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoUrl(reader.result);
        setErrorMsg('');
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleExpertise = (topic: string) => {
    setSelectedExpertise((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !organization.trim() || !position.trim()) {
      setErrorMsg('Please complete Full Name, Email, Organization, and Position.');
      return;
    }
    const country = delegations.find((d) => d.code === countryCode) ?? delegations[0];
    onRegister({
      fullName: fullName.trim(),
      countryCode: country.code,
      countryName: country.name,
      email: email.trim(),
      photoUrl: photoUrl || undefined,
      applicantCategory,
      professionalBackground: professionalBackground.trim() || 'International Policy & Diplomacy',
      organization: organization.trim(),
      position: position.trim(),
      expertise: selectedExpertise.length ? selectedExpertise : ['Global Governance'],
      biography:
        biography.trim() ||
        `Accredited applicant representing ${organization.trim()} in international policy dialogues.`,
      languages: languagesInput
        .split(',')
        .map((l) => l.trim())
        .filter(Boolean),
    });
    setErrorMsg('');
    setSubmittedNotice(
      'Application submitted. Your delegate credentials are queued for institutional verification in the Administration Dashboard.',
    );
    setTab('profile');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A192F]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delegate-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="delegate-modal-title" className="font-serif text-xl font-semibold text-[#0A192F]">
              Delegate Accreditation &amp; Identity Portal
            </h2>
            <p className="text-xs text-slate-500">
              Platform roles represent independent UN CONGRESS offices, not official United Nations appointments
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Segmented Tab Bar */}
        <div className="border-b border-slate-200 bg-slate-50 px-6 py-2.5">
          <div className="inline-flex rounded-md bg-slate-200/70 p-1">
            <button
              onClick={() => setTab('profile')}
              className={`rounded px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                tab === 'profile' ? 'bg-white text-[#0A192F] shadow-sm' : 'text-slate-600 hover:text-[#0A192F]'
              }`}
            >
              Active Credential &amp; Role Switcher
            </button>
            <button
              onClick={() => setTab('register')}
              className={`rounded px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                tab === 'register' ? 'bg-white text-[#0A192F] shadow-sm' : 'text-slate-600 hover:text-[#0A192F]'
              }`}
            >
              New Delegate Registration
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {submittedNotice && (
            <div className="mb-5 flex items-start gap-2.5 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <span>{submittedNotice}</span>
            </div>
          )}

          {tab === 'profile' ? (
            <div className="space-y-6">
              {/* Current Delegate Card */}
              <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-slate-50/70 p-5 sm:flex-row sm:items-start">
                {currentUser.photoUrl ? (
                  <img
                    src={currentUser.photoUrl}
                    alt={currentUser.fullName}
                    className="h-16 w-16 rounded-md border border-slate-200 object-cover shrink-0"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-[#0B2D5C] font-serif text-xl font-semibold text-white">
                    {currentUser.initials}
                  </div>
                )}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-lg font-semibold text-[#0A192F]">
                      {currentUser.fullName}
                    </h3>
                    <span className="text-xs font-semibold text-[#0B2D5C]">
                      {currentUser.verificationStatus} ·{' '}
                      {currentUser.institutionalVerified ? 'Institution Verified' : 'Institutional Check Pending'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {currentUser.role} · {currentUser.organization} · {currentUser.countryName}
                  </p>
                  <p className="mt-2 text-sm text-slate-700">{currentUser.biography}</p>
                  <p className="mt-2 text-xs text-slate-500">
                    Expertise: {currentUser.expertise.join(', ')} · Languages: {currentUser.languages.join(', ')}
                  </p>
                </div>
              </div>

              {/* Switch Active Profile */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Switch Active Delegate Account
                  </label>
                  <select
                    value={currentUser.id}
                    onChange={(e) => onSwitchUser(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#0A192F] focus:border-[#0B2D5C] focus:outline-none"
                  >
                    {delegates.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.fullName} ({d.countryName} — {d.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Preview Platform Role Permissions
                  </label>
                  <select
                    value={currentUser.role}
                    onChange={(e) => onSwitchRole(e.target.value as PlatformRole)}
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#0A192F] focus:border-[#0B2D5C] focus:outline-none"
                  >
                    {ALL_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <p className="text-xs text-slate-500">
                  Executive &amp; secretariat officers can manage credentials, voting rules, and publications.
                </p>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="rounded-md border border-[#0B2D5C] px-4 py-2 text-xs font-semibold text-[#0B2D5C] transition-colors hover:bg-[#0B2D5C] hover:text-white whitespace-nowrap shrink-0"
                >
                  Open Administration Dashboard →
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="flex items-center gap-2 rounded-md border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Dr. Amara Okafor"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="delegate@institution.org"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Country Delegation *</label>
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                  >
                    {delegations.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name} ({c.region})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Registration Category *</label>
                  <select
                    value={applicantCategory}
                    onChange={(e) => setApplicantCategory(e.target.value as ApplicantCategory)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                  >
                    {ALL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Organization / Ministry / University *</label>
                  <input
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., Kigali Policy Institute"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Position / Title *</label>
                  <input
                    type="text"
                    required
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    placeholder="e.g., Senior Policy Analyst"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Professional Background</label>
                  <input
                    type="text"
                    value={professionalBackground}
                    onChange={(e) => setProfessionalBackground(e.target.value)}
                    placeholder="e.g., Climate Finance & Public Law"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Languages (comma-separated)</label>
                  <input
                    type="text"
                    value={languagesInput}
                    onChange={(e) => setLanguagesInput(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Profile Photograph (optional)
                </label>
                <div className="mt-1 flex items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100">
                    <Upload className="h-3.5 w-3.5" />
                    Upload Photo
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                  {photoUrl && (
                    <span className="text-xs text-emerald-700">Photograph attached</span>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Areas of Expertise</label>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {POLICY_CATEGORIES.map((topic) => {
                    const active = selectedExpertise.includes(topic);
                    return (
                      <button
                        type="button"
                        key={topic}
                        onClick={() => toggleExpertise(topic)}
                        className={`rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#0B2D5C] bg-[#0B2D5C] text-white'
                            : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Delegate Biography</label>
                <textarea
                  rows={3}
                  value={biography}
                  onChange={(e) => setBiography(e.target.value)}
                  placeholder="Summarize your diplomatic, academic, NGO, or youth leadership background..."
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B2D5C] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#0B2D5C] px-5 py-2 text-xs font-semibold text-white hover:bg-[#082043]"
                >
                  Submit Delegate Application
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
