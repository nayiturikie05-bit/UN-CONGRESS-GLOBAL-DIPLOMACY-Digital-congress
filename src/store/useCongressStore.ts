import { useCallback, useEffect, useState } from 'react';
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_COURT_CASES,
  INITIAL_DELEGATES,
  INITIAL_DELEGATIONS,
  INITIAL_EVENTS,
  INITIAL_INTERVENTIONS,
  INITIAL_LIVE_QUESTIONS,
  INITIAL_PUBLICATIONS,
  INITIAL_RESOLUTIONS,
  INITIAL_SECURITY_SCENARIOS,
  INITIAL_SESSIONS,
  INITIAL_SPEAKER_QUEUE,
  INITIAL_YOUTH_APPLICATIONS,
} from '../data/seedData';
import {
  ApplicantCategory,
  AssemblySession,
  AuditLogEntry,
  CongressEvent,
  CountryDelegation,
  CourtCase,
  DelegateProfile,
  EventRegistration,
  LiveQuestion,
  LiveSpeakerRequest,
  PlatformRole,
  PolicyIntervention,
  PublicationItem,
  Resolution,
  ResolutionStatus,
  SecurityScenario,
  VerificationStatus,
  VoteChoice,
  YouthApplication,
} from '../types/congress';

const STORAGE_KEY = 'un_congress_platform_state_v1';

export interface CongressState {
  currentUserId: string;
  delegates: DelegateProfile[];
  delegations: CountryDelegation[];
  sessions: AssemblySession[];
  securityScenarios: SecurityScenario[];
  resolutions: Resolution[];
  courtCases: CourtCase[];
  events: CongressEvent[];
  eventRegistrations: EventRegistration[];
  interventions: PolicyIntervention[];
  youthApplications: YouthApplication[];
  completedModules: string[];
  publications: PublicationItem[];
  speakerQueue: LiveSpeakerRequest[];
  liveQuestions: LiveQuestion[];
  auditLogs: AuditLogEntry[];
  liveRecordingActive: boolean;
}

const DEFAULT_STATE: CongressState = {
  currentUserId: 'del-founder',
  delegates: INITIAL_DELEGATES,
  delegations: INITIAL_DELEGATIONS,
  sessions: INITIAL_SESSIONS,
  securityScenarios: INITIAL_SECURITY_SCENARIOS,
  resolutions: INITIAL_RESOLUTIONS,
  courtCases: INITIAL_COURT_CASES,
  events: INITIAL_EVENTS,
  eventRegistrations: [
    {
      id: 'reg-seed-1',
      eventId: 'evt-annual-2027',
      eventTitle: 'UN CONGRESS Annual Global Congress — Kigali 2027',
      delegateName: 'Nayituriki Emmanuel',
      countryName: 'Rwanda',
      attendanceMode: 'In-Person',
      ticketCode: 'UNC-KGL-2027-0001',
      accreditedAt: '2026-12-01',
    },
  ],
  interventions: INITIAL_INTERVENTIONS,
  youthApplications: INITIAL_YOUTH_APPLICATIONS,
  completedModules: ['ir-1', 'dp-1'],
  publications: INITIAL_PUBLICATIONS,
  speakerQueue: INITIAL_SPEAKER_QUEUE,
  liveQuestions: INITIAL_LIVE_QUESTIONS,
  auditLogs: INITIAL_AUDIT_LOGS,
  liveRecordingActive: false,
};

function nowUtcLabel(): string {
  const d = new Date();
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const min = String(d.getUTCMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min} UTC`;
}

function loadInitialState(): CongressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CongressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useCongressStore() {
  const [state, setState] = useState<CongressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors on private browsing
    }
  }, [state]);

  const currentUser =
    state.delegates.find((d) => d.id === state.currentUserId) || state.delegates[0];

  const appendAudit = (
    prev: CongressState,
    action: string,
    target: string,
    detail: string,
    actorOverride?: string,
  ): AuditLogEntry[] => {
    const actor = actorOverride ?? `${currentUser.fullName} (${currentUser.countryCode})`;
    return [
      {
        id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: nowUtcLabel(),
        actor,
        action,
        target,
        detail,
      },
      ...prev.auditLogs,
    ].slice(0, 60);
  };

  const switchCurrentUser = useCallback((delegateId: string) => {
    setState((prev) => ({ ...prev, currentUserId: delegateId }));
  }, []);

  const switchCurrentRole = useCallback((role: PlatformRole) => {
    setState((prev) => ({
      ...prev,
      delegates: prev.delegates.map((d) =>
        d.id === prev.currentUserId ? { ...d, role } : d,
      ),
      auditLogs: appendAudit(prev, 'ROLE_PREVIEW', currentUser.fullName, `Switched platform role to ${role}`),
    }));
  }, [currentUser.fullName, currentUser.countryCode]);

  const registerDelegate = useCallback(
    (payload: {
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
    }) => {
      const id = `del-${Date.now()}`;
      const initials = payload.fullName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() ?? '')
        .join('');

      const roleMap: Record<ApplicantCategory, PlatformRole> = {
        [ApplicantCategory.INTERNATIONAL_DELEGATE]: PlatformRole.DELEGATE,
        [ApplicantCategory.COUNTRY_REPRESENTATIVE]: PlatformRole.DELEGATION_LEADER,
        [ApplicantCategory.DIPLOMAT_RESEARCHER]: PlatformRole.RESEARCHER,
        [ApplicantCategory.YOUTH_REPRESENTATIVE]: PlatformRole.DELEGATE,
        [ApplicantCategory.GOV_NGO_REPRESENTATIVE]: PlatformRole.DELEGATE,
        [ApplicantCategory.STUDENT]: PlatformRole.STUDENT,
        [ApplicantCategory.OBSERVER]: PlatformRole.OBSERVER,
        [ApplicantCategory.CONGRESS_ADMIN]: PlatformRole.ADMINISTRATOR,
      };

      const newProfile: DelegateProfile = {
        id,
        fullName: payload.fullName,
        countryCode: payload.countryCode,
        countryName: payload.countryName,
        email: payload.email,
        photoUrl: payload.photoUrl,
        initials: initials || 'DG',
        applicantCategory: payload.applicantCategory,
        role: roleMap[payload.applicantCategory],
        professionalBackground: payload.professionalBackground,
        organization: payload.organization,
        position: payload.position,
        expertise: payload.expertise,
        biography: payload.biography,
        languages: payload.languages,
        verificationStatus: VerificationStatus.PENDING,
        institutionalVerified: false,
        joinedAt: new Date().toISOString().slice(0, 10),
      };

      setState((prev) => ({
        ...prev,
        currentUserId: id,
        delegates: [newProfile, ...prev.delegates],
        auditLogs: appendAudit(
          prev,
          'DELEGATE_REGISTERED',
          payload.fullName,
          `Registered as ${payload.applicantCategory} (${payload.countryName}) — awaiting verification`,
          `${payload.fullName} (${payload.countryCode})`,
        ),
      }));
      return newProfile;
    },
    [],
  );

  const verifyDelegate = useCallback(
    (delegateId: string, status: VerificationStatus, institutionalVerified: boolean) => {
      setState((prev) => {
        const target = prev.delegates.find((d) => d.id === delegateId);
        return {
          ...prev,
          delegates: prev.delegates.map((d) =>
            d.id === delegateId
              ? { ...d, verificationStatus: status, institutionalVerified }
              : d,
          ),
          auditLogs: appendAudit(
            prev,
            'VERIFICATION_UPDATE',
            target?.fullName ?? delegateId,
            `Status set to ${status} (Institution verified: ${institutionalVerified ? 'Yes' : 'No'})`,
          ),
        };
      });
    },
    [],
  );

  const addDebateStatement = useCallback(
    (sessionId: string, statement: string) => {
      setState((prev) => ({
        ...prev,
        sessions: prev.sessions.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                debates: [
                  ...s.debates,
                  {
                    id: `deb-${Date.now()}`,
                    speakerName: currentUser.fullName,
                    countryName: currentUser.countryName,
                    role: currentUser.role,
                    timestamp: nowUtcLabel().split(' ')[1] + ' UTC',
                    statement,
                  },
                ],
              }
            : s,
        ),
        auditLogs: appendAudit(prev, 'FLOOR_STATEMENT', sessionId, 'Submitted General Assembly floor statement'),
      }));
    },
    [currentUser],
  );

  const scheduleSession = useCallback(
    (payload: { title: string; committee: string; date: string; location: string; chair: string; agenda: string }) => {
      const code = `GA-2027-SES-${String(state.sessions.length + 1).padStart(2, '0')}`;
      const newSession: AssemblySession = {
        id: `ses-${Date.now()}`,
        code,
        title: payload.title,
        committee: payload.committee,
        date: payload.date,
        location: payload.location,
        chair: payload.chair,
        status: 'Scheduled',
        agendaItems: payload.agenda
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
        summaryRecord: 'Session scheduled by Congress Administration. Preparatory working papers open.',
        debates: [],
      };
      setState((prev) => ({
        ...prev,
        sessions: [newSession, ...prev.sessions],
        auditLogs: appendAudit(prev, 'SCHEDULE_SESSION', code, payload.title),
      }));
    },
    [state.sessions.length],
  );

  const voteSecuritySimulation = useCallback((scenarioId: string, choice: VoteChoice) => {
    setState((prev) => ({
      ...prev,
      securityScenarios: prev.securityScenarios.map((sc) => {
        if (sc.id !== scenarioId) return sc;
        const prevVote = sc.userSimulatedVote;
        const votes = { ...sc.votes };
        if (prevVote === VoteChoice.IN_FAVOR) votes.inFavor = Math.max(0, votes.inFavor - 1);
        if (prevVote === VoteChoice.AGAINST) votes.against = Math.max(0, votes.against - 1);
        if (prevVote === VoteChoice.ABSTAIN) votes.abstain = Math.max(0, votes.abstain - 1);

        if (choice === VoteChoice.IN_FAVOR) votes.inFavor += 1;
        if (choice === VoteChoice.AGAINST) votes.against += 1;
        if (choice === VoteChoice.ABSTAIN) votes.abstain += 1;
        return { ...sc, votes, userSimulatedVote: choice };
      }),
    }));
  }, []);

  const submitResolution = useCallback(
    (payload: {
      title: string;
      category: string;
      summary: string;
      operativeClauses: string[];
      quorumRequired: number;
      majorityThresholdPct: number;
    }) => {
      const docketNumber = `UNC-RES-2026-0${state.resolutions.length + 1}`;
      const newRes: Resolution = {
        id: `res-${Date.now()}`,
        docketNumber,
        title: payload.title,
        category: payload.category,
        sponsorCountry: currentUser.countryName,
        sponsorName: currentUser.fullName,
        coSponsors: [],
        status: ResolutionStatus.VOTING_OPEN,
        summary: payload.summary,
        operativeClauses: payload.operativeClauses,
        quorumRequired: payload.quorumRequired,
        majorityThresholdPct: payload.majorityThresholdPct,
        endorsements: 1,
        endorsedByUser: true,
        amendments: [],
        votes: [],
        createdAt: new Date().toISOString().slice(0, 10),
      };

      setState((prev) => ({
        ...prev,
        resolutions: [newRes, ...prev.resolutions],
        auditLogs: appendAudit(prev, 'SUBMIT_RESOLUTION', docketNumber, payload.title),
      }));
    },
    [currentUser, state.resolutions.length],
  );

  const endorseResolution = useCallback((resolutionId: string) => {
    setState((prev) => ({
      ...prev,
      resolutions: prev.resolutions.map((r) => {
        if (r.id !== resolutionId) return r;
        const already = Boolean(r.endorsedByUser);
        return {
          ...r,
          endorsedByUser: !already,
          endorsements: already ? Math.max(0, r.endorsements - 1) : r.endorsements + 1,
        };
      }),
    }));
  }, []);

  const addAmendment = useCallback(
    (resolutionId: string, clauseRef: string, proposedText: string) => {
      setState((prev) => {
        const resTarget = prev.resolutions.find((r) => r.id === resolutionId);
        return {
          ...prev,
          resolutions: prev.resolutions.map((r) =>
            r.id === resolutionId
              ? {
                  ...r,
                  amendments: [
                    ...r.amendments,
                    {
                      id: `amd-${Date.now()}`,
                      authorName: currentUser.fullName,
                      countryName: currentUser.countryName,
                      clauseRef,
                      proposedText,
                      status: 'Under Review',
                      createdAt: new Date().toISOString().slice(0, 10),
                    },
                  ],
                }
              : r,
          ),
          auditLogs: appendAudit(
            prev,
            'PROPOSE_AMENDMENT',
            resTarget?.docketNumber ?? resolutionId,
            `Proposed amendment to ${clauseRef}`,
          ),
        };
      });
    },
    [currentUser],
  );

  const castVote = useCallback(
    (resolutionId: string, choice: VoteChoice, castAs: 'Country Delegation' | 'Delegate Seat') => {
      setState((prev) => {
        const targetRes = prev.resolutions.find((r) => r.id === resolutionId);
        return {
          ...prev,
          resolutions: prev.resolutions.map((r) => {
            if (r.id !== resolutionId) return r;
            const filtered = r.votes.filter((v) => v.voterName !== currentUser.fullName);
            return {
              ...r,
              votes: [
                ...filtered,
                {
                  id: `v-${Date.now()}`,
                  voterName: currentUser.fullName,
                  countryCode: currentUser.countryCode,
                  countryName: currentUser.countryName,
                  choice,
                  castAs,
                  timestamp: nowUtcLabel(),
                },
              ],
            };
          }),
          auditLogs: appendAudit(
            prev,
            'CAST_VOTE',
            targetRes?.docketNumber ?? resolutionId,
            `Recorded ${castAs} ballot: ${choice}`,
          ),
        };
      });
    },
    [currentUser],
  );

  const updateResolutionControls = useCallback(
    (resolutionId: string, status: ResolutionStatus, quorumRequired: number, majorityThresholdPct: number) => {
      setState((prev) => {
        const resTarget = prev.resolutions.find((r) => r.id === resolutionId);
        return {
          ...prev,
          resolutions: prev.resolutions.map((r) =>
            r.id === resolutionId
              ? { ...r, status, quorumRequired, majorityThresholdPct }
              : r,
          ),
          auditLogs: appendAudit(
            prev,
            'ADMIN_VOTING_RULE',
            resTarget?.docketNumber ?? resolutionId,
            `Status: ${status}, Quorum: ${quorumRequired}, Majority: ${majorityThresholdPct}%`,
          ),
        };
      });
    },
    [],
  );

  const submitCourtMemorial = useCallback(
    (caseId: string, role: 'Applicant Counsel' | 'Respondent Counsel' | 'Amicus Researcher', summary: string) => {
      setState((prev) => ({
        ...prev,
        courtCases: prev.courtCases.map((c) =>
          c.id === caseId
            ? {
                ...c,
                submissions: [
                  ...c.submissions,
                  {
                    id: `sub-${Date.now()}`,
                    author: currentUser.fullName,
                    role,
                    summary,
                    date: new Date().toISOString().slice(0, 10),
                  },
                ],
              }
            : c,
        ),
        auditLogs: appendAudit(prev, 'COURT_MEMORIAL', caseId, `Filed ${role} educational submission`),
      }));
    },
    [currentUser],
  );

  const registerForEvent = useCallback(
    (eventId: string, attendanceMode: 'In-Person' | 'Virtual') => {
      setState((prev) => {
        const evt = prev.events.find((e) => e.id === eventId);
        if (!evt) return prev;
        const existing = prev.eventRegistrations.find(
          (r) => r.eventId === eventId && r.delegateName === currentUser.fullName,
        );
        if (existing) return prev;
        const ticketCode = `UNC-${evt.tier.slice(0, 3).toUpperCase()}-${String(
          Math.floor(1000 + Math.random() * 9000),
        )}`;
        const reg: EventRegistration = {
          id: `reg-${Date.now()}`,
          eventId,
          eventTitle: evt.title,
          delegateName: currentUser.fullName,
          countryName: currentUser.countryName,
          attendanceMode,
          ticketCode,
          accreditedAt: new Date().toISOString().slice(0, 10),
        };
        return {
          ...prev,
          events: prev.events.map((e) =>
            e.id === eventId ? { ...e, registeredCount: e.registeredCount + 1 } : e,
          ),
          eventRegistrations: [reg, ...prev.eventRegistrations],
          auditLogs: appendAudit(prev, 'EVENT_ACCREDITATION', evt.title, `Issued pass ${ticketCode}`),
        };
      });
    },
    [currentUser],
  );

  const addPolicyIntervention = useCallback(
    (category: string, title: string, content: string) => {
      const item: PolicyIntervention = {
        id: `pol-${Date.now()}`,
        category,
        authorName: currentUser.fullName,
        countryName: currentUser.countryName,
        organization: currentUser.organization,
        title,
        content,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        interventions: [item, ...prev.interventions],
        auditLogs: appendAudit(prev, 'POLICY_BRIEF', category, title),
      }));
    },
    [currentUser],
  );

  const submitYouthApplication = useCallback(
    (payload: { ageGroup: string; focusArea: string; proposalSummary: string }) => {
      const app: YouthApplication = {
        id: `ya-${Date.now()}`,
        applicantName: currentUser.fullName,
        countryName: currentUser.countryName,
        ageGroup: payload.ageGroup,
        focusArea: payload.focusArea,
        proposalSummary: payload.proposalSummary,
        submittedAt: new Date().toISOString().slice(0, 10),
        status: 'Under Review',
      };
      setState((prev) => ({
        ...prev,
        youthApplications: [app, ...prev.youthApplications],
        auditLogs: appendAudit(prev, 'YOUTH_APPLICATION', payload.focusArea, 'Submitted Global Youth Congress application'),
      }));
    },
    [currentUser],
  );

  const toggleAcademyModule = useCallback((moduleId: string) => {
    setState((prev) => {
      const exists = prev.completedModules.includes(moduleId);
      return {
        ...prev,
        completedModules: exists
          ? prev.completedModules.filter((id) => id !== moduleId)
          : [...prev.completedModules, moduleId],
      };
    });
  }, []);

  const addPublication = useCallback(
    (payload: {
      category: PublicationItem['category'];
      title: string;
      excerpt: string;
      bodyText: string;
    }) => {
      const pub: PublicationItem = {
        id: `pub-${Date.now()}`,
        category: payload.category,
        title: payload.title,
        author: `${currentUser.fullName} · ${currentUser.position}`,
        publishedAt: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        readTime: '3 min read',
        excerpt: payload.excerpt,
        body: payload.bodyText
          .split('\n')
          .map((p) => p.trim())
          .filter(Boolean),
      };
      setState((prev) => ({
        ...prev,
        publications: [pub, ...prev.publications],
        auditLogs: appendAudit(prev, 'PUBLISH_DOCUMENT', payload.category, payload.title),
      }));
    },
    [currentUser],
  );

  const requestSpeakerFloor = useCallback(
    (topic: string) => {
      setState((prev) => ({
        ...prev,
        speakerQueue: [
          ...prev.speakerQueue,
          {
            id: `sp-${Date.now()}`,
            delegateName: currentUser.fullName,
            countryName: currentUser.countryName,
            topic,
            status: 'Queued',
          },
        ],
      }));
    },
    [currentUser],
  );

  const advanceSpeakerFloor = useCallback(() => {
    setState((prev) => {
      let promoted = false;
      const updated = prev.speakerQueue.map((sp) => {
        if (sp.status === 'Speaking') return { ...sp, status: 'Completed' as const };
        if (sp.status === 'Queued' && !promoted) {
          promoted = true;
          return { ...sp, status: 'Speaking' as const };
        }
        return sp;
      });
      return { ...prev, speakerQueue: updated };
    });
  }, []);

  const toggleLiveRecording = useCallback(() => {
    setState((prev) => ({
      ...prev,
      liveRecordingActive: !prev.liveRecordingActive,
      auditLogs: appendAudit(
        prev,
        'SESSION_RECORDING',
        'Live Plenary Chamber',
        !prev.liveRecordingActive ? 'Started archive recording' : 'Paused archive recording',
      ),
    }));
  }, []);

  const submitLiveQuestion = useCallback(
    (question: string) => {
      setState((prev) => ({
        ...prev,
        liveQuestions: [
          {
            id: `lq-${Date.now()}`,
            authorName: currentUser.fullName,
            countryName: currentUser.countryName,
            question,
            upvotes: 1,
            upvotedByUser: true,
            timestamp: nowUtcLabel().split(' ')[1] + ' UTC',
          },
          ...prev.liveQuestions,
        ],
      }));
    },
    [currentUser],
  );

  const upvoteLiveQuestion = useCallback((questionId: string) => {
    setState((prev) => ({
      ...prev,
      liveQuestions: prev.liveQuestions.map((q) => {
        if (q.id !== questionId) return q;
        const already = Boolean(q.upvotedByUser);
        return {
          ...q,
          upvotedByUser: !already,
          upvotes: already ? Math.max(0, q.upvotes - 1) : q.upvotes + 1,
        };
      }),
    }));
  }, []);

  const updateDelegationStatement = useCallback(
    (countryCode: string, officialStatement: string) => {
      setState((prev) => ({
        ...prev,
        delegations: prev.delegations.map((d) =>
          d.code === countryCode ? { ...d, officialStatement } : d,
        ),
        auditLogs: appendAudit(prev, 'UPDATE_DELEGATION', countryCode, 'Updated national policy statement'),
      }));
    },
    [],
  );

  return {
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
  };
}
