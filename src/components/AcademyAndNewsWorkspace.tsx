import React, { useState } from 'react';
import { Award, BookOpen, CalendarCheck, CheckCircle2, Ticket } from 'lucide-react';
import { ACADEMY_COURSES } from '../data/seedData';
import {
  CongressEvent,
  DelegateProfile,
  EventRegistration,
  PublicationItem,
} from '../types/congress';

export type AcademySubTab = 'courses' | 'events' | 'news';

interface AcademyAndNewsWorkspaceProps {
  activeSubTab: AcademySubTab;
  onSubTabChange: (tab: AcademySubTab) => void;
  currentUser: DelegateProfile;
  completedModules: string[];
  events: CongressEvent[];
  eventRegistrations: EventRegistration[];
  publications: PublicationItem[];
  onToggleModule: (moduleId: string) => void;
  onRegisterEvent: (eventId: string, mode: 'In-Person' | 'Virtual') => void;
}

export const AcademyAndNewsWorkspace: React.FC<AcademyAndNewsWorkspaceProps> = ({
  activeSubTab,
  onSubTabChange,
  currentUser,
  completedModules,
  events,
  eventRegistrations,
  publications,
  onToggleModule,
  onRegisterEvent,
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState(ACADEMY_COURSES[0].id);
  const [attendanceModes, setAttendanceModes] = useState<Record<string, 'In-Person' | 'Virtual'>>({});
  const [pubCategoryFilter, setPubCategoryFilter] = useState<string>('All');
  const [selectedPubId, setSelectedPubId] = useState<string>(publications[0]?.id ?? '');

  const selectedCourse =
    ACADEMY_COURSES.find((c) => c.id === selectedCourseId) ?? ACADEMY_COURSES[0];
  const courseDoneCount = selectedCourse.modules.filter((m) =>
    completedModules.includes(m.id),
  ).length;
  const courseCompleted = courseDoneCount === selectedCourse.modules.length;

  const filteredPubs =
    pubCategoryFilter === 'All'
      ? publications
      : publications.filter((p) => p.category === pubCategoryFilter);
  const selectedPub =
    filteredPubs.find((p) => p.id === selectedPubId) ?? filteredPubs[0] ?? publications[0];

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-[#B48327]">
            Diplomatic Training, Global Summits &amp; Official Publications
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#0A192F]">
            Diplomacy Academy, Events &amp; Press
          </h1>
        </div>
        <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
          {[
            { id: 'courses', label: 'Diplomacy Academy (8 Courses)' },
            { id: 'events', label: 'Congress Events & Tickets' },
            { id: 'news', label: 'News & Publications' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => onSubTabChange(tab.id as AcademySubTab)}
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

      {/* I. DIPLOMACY ACADEMY */}
      {activeSubTab === 'courses' && (
        <div className="mt-8 space-y-8">
          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-slate-200 bg-white lg:grid-cols-12">
            <div className="min-h-[220px] bg-[#0B2D5C] lg:col-span-5">
              <img
                src="/src/assets/images/diplomacy_academy_seminar_1797139416954.jpg"
                alt="Diplomacy Academy roundtable seminar with international delegates"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 lg:col-span-7">
              <p className="text-xs font-semibold text-[#B48327]">
                Open Multilateral Curriculum · Enrolled as {currentUser.fullName}
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#0A192F]">
                UN CONGRESS Diplomacy Academy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Complete structured modules across international relations, diplomatic protocol, international law, negotiation, public speaking, conflict resolution, international organizations, and global governance to earn digital completion certificates.
              </p>
              <p className="mt-4 font-mono text-xs text-slate-600 tabular-nums">
                Progress across curriculum: {completedModules.length} modules completed
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              {ACADEMY_COURSES.map((course) => {
                const done = course.modules.filter((m) =>
                  completedModules.includes(m.id),
                ).length;
                const active = course.id === selectedCourse.id;
                return (
                  <button
                    key={course.id}
                    onClick={() => setSelectedCourseId(course.id)}
                    className={`w-full rounded-lg border p-4 text-left transition-colors ${
                      active
                        ? 'border-[#0B2D5C] bg-white'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#0B2D5C]">
                        {course.code} · {course.level}
                      </span>
                      <span className="font-mono tabular-nums">
                        {done}/{course.modules.length} modules
                      </span>
                    </div>
                    <p className="mt-1 font-serif text-base font-semibold text-[#0A192F]">
                      {course.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Instructor: {course.instructor} · {course.durationHours}h
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-[#0B2D5C]">
                    {selectedCourse.code} · {selectedCourse.level}
                  </span>
                  <span>
                    {selectedCourse.durationHours} hours · Lead Instructor: {selectedCourse.instructor}
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0A192F]">
                  {selectedCourse.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {selectedCourse.summary}
                </p>

                <div className="mt-6 border-t border-slate-200 pt-5">
                  <h3 className="text-xs font-semibold text-slate-500">
                    Course Modules (mark completed as you study)
                  </h3>
                  <div className="mt-3 divide-y divide-slate-200">
                    {selectedCourse.modules.map((mod) => {
                      const isDone = completedModules.includes(mod.id);
                      return (
                        <div
                          key={mod.id}
                          className="flex items-center justify-between gap-4 py-3.5"
                        >
                          <div className="flex items-center gap-3">
                            <BookOpen className="h-4 w-4 text-slate-400 shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-[#0A192F]">{mod.title}</p>
                              <p className="font-mono text-xs text-slate-500 tabular-nums">
                                {mod.durationMin} minutes seminar
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => onToggleModule(mod.id)}
                            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                              isDone
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {isDone ? 'Completed' : 'Mark Complete'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Certificate Preview */}
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#B48327]">
                  <Award className="h-4 w-4" />
                  Diplomacy Academy Credential
                </div>
                {courseCompleted ? (
                  <div className="mt-3 rounded-md border border-[#C99A2E]/50 bg-[#FBF9F5] p-5">
                    <p className="text-xs font-semibold tracking-wider text-[#8F6519]">
                      UN CONGRESS DIPLOMACY ACADEMY · KIGALI
                    </p>
                    <h4 className="mt-2 font-serif text-xl font-semibold text-[#0A192F]">
                      Certificate of Completion Awarded to {currentUser.fullName}
                    </h4>
                    <p className="mt-1 text-sm text-slate-700">
                      For completing all seminar modules in{' '}
                      <strong>{selectedCourse.title}</strong> ({selectedCourse.code}) under{' '}
                      {selectedCourse.instructor}.
                    </p>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-slate-600">
                    Complete all{' '}
                    <span className="font-mono tabular-nums">{selectedCourse.modules.length}</span>{' '}
                    modules in this course ({courseDoneCount}/{selectedCourse.modules.length} done) to unlock your verifiable Academy certificate.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* C. INTERNATIONAL CONGRESS EVENTS & DIGITAL TICKETS */}
      {activeSubTab === 'events' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            {events.map((evt) => {
              const existingTicket = eventRegistrations.find(
                (r) => r.eventId === evt.id && r.delegateName === currentUser.fullName,
              );
              const mode = attendanceModes[evt.id] ?? 'Virtual';
              return (
                <div key={evt.id} className="rounded-lg border border-slate-200 bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#B48327]">{evt.tier}</span>
                    <span>
                      {evt.dates} · {evt.location}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#0A192F]">
                    {evt.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{evt.description}</p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {evt.registeredCount} / {evt.capacity} accredited · {evt.format}
                    </span>
                    {existingTicket ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CalendarCheck className="h-4 w-4" />
                        Accredited ({existingTicket.ticketCode})
                      </span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <select
                          aria-label="Attendance format"
                          value={mode}
                          onChange={(e) =>
                            setAttendanceModes((prev) => ({
                              ...prev,
                              [evt.id]: e.target.value as 'In-Person' | 'Virtual',
                            }))
                          }
                          className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        >
                          <option value="Virtual">Virtual</option>
                          <option value="In-Person">In-Person</option>
                        </select>
                        <button
                          onClick={() => onRegisterEvent(evt.id, mode)}
                          className="rounded-md bg-[#0B2D5C] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#082043] whitespace-nowrap shrink-0"
                        >
                          Register &amp; Issue Pass
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-4 lg:col-span-4">
            <h2 className="font-serif text-xl font-semibold text-[#0A192F]">
              Your Digital Delegate Tickets
            </h2>
            {eventRegistrations.filter((r) => r.delegateName === currentUser.fullName).length ===
            0 ? (
              <div className="rounded-lg border border-slate-200 bg-white p-6 text-xs text-slate-500">
                No event passes issued for {currentUser.fullName} yet. Register for an assembly on the left to generate a digital accreditation pass.
              </div>
            ) : (
              eventRegistrations
                .filter((r) => r.delegateName === currentUser.fullName)
                .map((reg) => (
                  <div
                    key={reg.id}
                    className="rounded-lg border border-[#0B2D5C]/30 bg-white p-5"
                  >
                    <div className="flex items-center justify-between text-xs text-[#B48327]">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Ticket className="h-4 w-4" />
                        Delegate Accreditation Pass
                      </span>
                      <span className="font-mono font-semibold text-[#0B2D5C]">
                        {reg.attendanceMode}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-base font-semibold text-[#0A192F]">
                      {reg.eventTitle}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      {reg.delegateName} · Delegation of {reg.countryName}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                      <div>
                        <p className="text-[11px] text-slate-400">Credential Serial</p>
                        <p className="font-mono text-xs font-semibold text-[#0A192F]">
                          {reg.ticketCode}
                        </p>
                      </div>
                      {/* Geometric Credential Matrix */}
                      <svg viewBox="0 0 36 36" className="h-10 w-10 text-[#0B2D5C]" aria-hidden="true">
                        <rect x="2" y="2" width="10" height="10" fill="currentColor" />
                        <rect x="24" y="2" width="10" height="10" fill="currentColor" />
                        <rect x="2" y="24" width="10" height="10" fill="currentColor" />
                        <rect x="15" y="15" width="6" height="6" fill="#C99A2E" />
                        <rect x="15" y="4" width="6" height="6" fill="currentColor" />
                        <rect x="4" y="15" width="6" height="6" fill="currentColor" />
                        <rect x="24" y="16" width="10" height="4" fill="currentColor" />
                        <rect x="16" y="24" width="8" height="10" fill="currentColor" />
                      </svg>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {/* J. INTERNATIONAL NEWS AND PUBLICATIONS */}
      {activeSubTab === 'news' && selectedPub && (
        <div className="mt-8 space-y-6">
          <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
            {[
              'All',
              'Congress Announcement',
              'Policy Publication',
              'Country Report',
              'Official Statement',
              'Research Paper',
              'Event Coverage',
            ].map((cat) => (
              <button
                key={cat}
                onClick={() => setPubCategoryFilter(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  pubCategoryFilter === cat
                    ? 'bg-white text-[#0A192F] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A192F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              {filteredPubs.map((pub) => (
                <button
                  key={pub.id}
                  onClick={() => setSelectedPubId(pub.id)}
                  className={`w-full rounded-lg border p-4 text-left transition-colors ${
                    pub.id === selectedPub.id
                      ? 'border-[#0B2D5C] bg-white'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <p className="text-xs text-slate-500">
                    {pub.category} · {pub.publishedAt}
                  </p>
                  <p className="mt-1 font-serif text-base font-semibold text-[#0A192F]">
                    {pub.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{pub.excerpt}</p>
                </button>
              ))}
            </div>

            <article className="rounded-lg border border-slate-200 bg-white p-8 lg:col-span-7">
              <p className="text-xs font-semibold text-[#B48327]">
                {selectedPub.category} · {selectedPub.publishedAt} · {selectedPub.readTime}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#0A192F]">
                {selectedPub.title}
              </h2>
              <p className="mt-2 border-b border-slate-200 pb-4 text-xs text-slate-500">
                By {selectedPub.author}
              </p>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">
                {selectedPub.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </article>
          </div>
        </div>
      )}
    </div>
  );
};
