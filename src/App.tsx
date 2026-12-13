import { useState } from 'react';
import { Menu, UserCheck, X } from 'lucide-react';
import { AcademyAndNewsWorkspace, AcademySubTab } from './components/AcademyAndNewsWorkspace';
import { AdminDashboard } from './components/AdminDashboard';
import { AssembliesWorkspace, AssemblySubTab } from './components/AssembliesWorkspace';
import { BrandMark } from './components/BrandMark';
import { DelegationsSubTab, DelegationsWorkspace } from './components/DelegationsWorkspace';
import { OverviewPage, PrimarySection } from './components/OverviewPage';
import { RegistrationModal } from './components/RegistrationModal';
import { ResolutionsWorkspace } from './components/ResolutionsWorkspace';
import { useCongressStore } from './store/useCongressStore';

export default function App() {
  const {
    state,
    currentUser,
    switchCurrentUser,
    switchCurrentRole,
    registerDelegate,
    verifyDelegate,
    addDebateStatement,
    scheduleSession,
    voteSecuritySimulation,
    submitResolution,
    endorseResolution,
    addAmendment,
    castVote,
    updateResolutionControls,
    submitCourtMemorial,
    registerForEvent,
    addPolicyIntervention,
    submitYouthApplication,
    toggleAcademyModule,
    addPublication,
    requestSpeakerFloor,
    advanceSpeakerFloor,
    toggleLiveRecording,
    submitLiveQuestion,
    upvoteLiveQuestion,
    updateDelegationStatement,
  } = useCongressStore();

  const [section, setSection] = useState<PrimarySection>('overview');
  const [assemblyTab, setAssemblyTab] = useState<AssemblySubTab>('general-assembly');
  const [delegationTab, setDelegationTab] = useState<DelegationsSubTab>('map');
  const [academyTab, setAcademyTab] = useState<AcademySubTab>('courses');
  const [isRegOpen, setIsRegOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (target: PrimarySection, subTab?: string) => {
    setSection(target);
    if (target === 'assemblies' && subTab) {
      setAssemblyTab(subTab as AssemblySubTab);
    } else if (target === 'delegations' && subTab) {
      setDelegationTab(subTab as DelegationsSubTab);
    } else if (target === 'academy' && subTab) {
      setAcademyTab(subTab as AcademySubTab);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0A192F]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-3.5">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            onClick={() => handleNavigate('overview')}
            className="inline-flex items-center gap-2.5 text-left font-serif text-lg font-bold tracking-tight text-[#0A192F] whitespace-nowrap shrink-0"
          >
            <BrandMark className="h-6 w-6 text-[#0B2D5C]" />
            <span>UN CONGRESS</span>
          </button>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'assemblies', label: 'Assemblies' },
              { id: 'delegations', label: 'Delegations' },
              { id: 'resolutions', label: 'Resolutions' },
              { id: 'academy', label: 'Academy' },
            ].map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id as PrimarySection)}
                  className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[#0B2D5C] font-semibold text-[#0A192F]'
                      : 'border-transparent hover:text-[#0A192F]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsRegOpen(true)}
              className="hidden items-center gap-2 rounded-md bg-[#0B2D5C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#082043] sm:inline-flex whitespace-nowrap shrink-0"
            >
              <UserCheck className="h-3.5 w-3.5 text-[#E6C16E]" aria-hidden="true" />
              <span>{currentUser.fullName.split(' ')[0]} · Delegate Portal</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="rounded-md border border-slate-300 p-2 text-slate-700 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-6 py-4 lg:hidden">
            <div className="flex flex-col space-y-2 text-sm font-medium">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'assemblies', label: 'Assemblies & Live Congress' },
                { id: 'delegations', label: 'Delegations, Policy & Youth' },
                { id: 'resolutions', label: 'Resolutions & Voting' },
                { id: 'academy', label: 'Diplomacy Academy & Events' },
                { id: 'admin', label: 'Administration Dashboard' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id as PrimarySection)}
                  className={`rounded-md px-3 py-2 text-left ${
                    section === item.id
                      ? 'bg-[#0B2D5C] font-semibold text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsRegOpen(true);
                }}
                className="mt-2 rounded-md bg-[#B48327] px-3 py-2.5 text-left text-xs font-semibold text-white"
              >
                Delegate Registration &amp; Role Portal
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Viewport */}
      <main className="flex-1">
        {section === 'overview' && (
          <OverviewPage
            currentUser={currentUser}
            delegatesCount={state.delegates.length}
            delegationsCount={state.delegations.length}
            resolutions={state.resolutions}
            events={state.events}
            publications={state.publications}
            onNavigate={handleNavigate}
            onOpenRegistration={() => setIsRegOpen(true)}
          />
        )}

        {section === 'assemblies' && (
          <AssembliesWorkspace
            activeSubTab={assemblyTab}
            onSubTabChange={setAssemblyTab}
            currentUser={currentUser}
            sessions={state.sessions}
            securityScenarios={state.securityScenarios}
            courtCases={state.courtCases}
            speakerQueue={state.speakerQueue}
            liveQuestions={state.liveQuestions}
            liveRecordingActive={state.liveRecordingActive}
            onAddDebateStatement={addDebateStatement}
            onVoteSecuritySim={voteSecuritySimulation}
            onSubmitCourtMemorial={submitCourtMemorial}
            onRequestSpeakerFloor={requestSpeakerFloor}
            onAdvanceSpeakerFloor={advanceSpeakerFloor}
            onToggleLiveRecording={toggleLiveRecording}
            onSubmitLiveQuestion={submitLiveQuestion}
            onUpvoteLiveQuestion={upvoteLiveQuestion}
          />
        )}

        {section === 'delegations' && (
          <DelegationsWorkspace
            activeSubTab={delegationTab}
            onSubTabChange={setDelegationTab}
            currentUser={currentUser}
            delegations={state.delegations}
            delegates={state.delegates}
            interventions={state.interventions}
            youthApplications={state.youthApplications}
            onAddPolicyIntervention={addPolicyIntervention}
            onSubmitYouthApplication={submitYouthApplication}
            onUpdateDelegationStatement={updateDelegationStatement}
          />
        )}

        {section === 'resolutions' && (
          <ResolutionsWorkspace
            currentUser={currentUser}
            resolutions={state.resolutions}
            auditLogs={state.auditLogs}
            onSubmitResolution={submitResolution}
            onEndorseResolution={endorseResolution}
            onAddAmendment={addAmendment}
            onCastVote={castVote}
          />
        )}

        {section === 'academy' && (
          <AcademyAndNewsWorkspace
            activeSubTab={academyTab}
            onSubTabChange={setAcademyTab}
            currentUser={currentUser}
            completedModules={state.completedModules}
            events={state.events}
            eventRegistrations={state.eventRegistrations}
            publications={state.publications}
            onToggleModule={toggleAcademyModule}
            onRegisterEvent={registerForEvent}
          />
        )}

        {section === 'admin' && (
          <AdminDashboard
            currentUser={currentUser}
            delegates={state.delegates}
            delegations={state.delegations}
            resolutions={state.resolutions}
            sessions={state.sessions}
            events={state.events}
            eventRegistrations={state.eventRegistrations}
            auditLogs={state.auditLogs}
            onVerifyDelegate={verifyDelegate}
            onUpdateResolutionControls={updateResolutionControls}
            onScheduleSession={scheduleSession}
            onAddPublication={addPublication}
          />
        )}
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-2 font-serif text-lg font-bold text-[#0A192F]">
                <BrandMark className="h-5 w-5 text-[#0B2D5C]" />
                <span>UN CONGRESS</span>
              </div>
              <p className="mt-2 text-xs font-semibold text-[#B48327]">
                UNITING NATIONS. EMPOWERING PEOPLE. BUILDING THE FUTURE.
              </p>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-600">
                Founded by Nayituriki Emmanuel · Proposed International Headquarters: Kigali, Rwanda.
                UN CONGRESS is an independent international diplomacy and policy dialogue platform. It is not an official United Nations organ, agency, or affiliated UN service, and its educational simulations are non-binding.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 text-xs sm:grid-cols-3 md:col-span-7">
              <div>
                <p className="font-semibold text-[#0A192F]">Chambers</p>
                <ul className="mt-2.5 space-y-2 text-slate-600">
                  <li>
                    <button onClick={() => handleNavigate('assemblies', 'general-assembly')} className="hover:text-[#0B2D5C]">
                      General Assembly
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNavigate('assemblies', 'security-council')} className="hover:text-[#0B2D5C]">
                      Security Council Sim
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNavigate('assemblies', 'court')} className="hover:text-[#0B2D5C]">
                      International Court Sim
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNavigate('assemblies', 'live')} className="hover:text-[#0B2D5C]">
                      Live Congress
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-[#0A192F]">Diplomacy &amp; Policy</p>
                <ul className="mt-2.5 space-y-2 text-slate-600">
                  <li>
                    <button onClick={() => handleNavigate('delegations', 'map')} className="hover:text-[#0B2D5C]">
                      Country Delegations
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNavigate('delegations', 'policy')} className="hover:text-[#0B2D5C]">
                      Global Policy Forums
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNavigate('delegations', 'youth')} className="hover:text-[#0B2D5C]">
                      Global Youth Congress
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNavigate('resolutions')} className="hover:text-[#0B2D5C]">
                      Resolution Center
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-[#0A192F]">Institution</p>
                <ul className="mt-2.5 space-y-2 text-slate-600">
                  <li>
                    <button onClick={() => handleNavigate('academy', 'courses')} className="hover:text-[#0B2D5C]">
                      Diplomacy Academy
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNavigate('academy', 'events')} className="hover:text-[#0B2D5C]">
                      Congress Tickets
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNavigate('academy', 'news')} className="hover:text-[#0B2D5C]">
                      News &amp; Publications
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNavigate('admin')} className="hover:text-[#0B2D5C]">
                      Administration
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500">
            <span>© 2026 UN CONGRESS Independent International Initiative · Kigali, Rwanda</span>
            <span>All platform roles and simulations are independent of the United Nations</span>
          </div>
        </div>
      </footer>

      {/* Delegate Registration & Role Switcher Modal */}
      <RegistrationModal
        isOpen={isRegOpen}
        onClose={() => setIsRegOpen(false)}
        currentUser={currentUser}
        delegates={state.delegates}
        delegations={state.delegations}
        onRegister={registerDelegate}
        onSwitchUser={switchCurrentUser}
        onSwitchRole={switchCurrentRole}
        onOpenAdmin={() => {
          setIsRegOpen(false);
          handleNavigate('admin');
        }}
      />
    </div>
  );
}
