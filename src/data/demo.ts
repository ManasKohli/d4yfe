// Sample records for the signed-in areas.
// This file stands in for the database until Supabase is connected: every export here maps to a table or query.
// Names, dates, and school details are illustrative and must not be shown to real users as fact.

import type {
  Assignment, AvailabilitySlot, Bookable, Enrollment, Feedback, HardshipApplication, Me, Mentor, MentorSummary,
  OpenReview, QueueItem, RosterEntry, School, Session, Student, VolunteerEntry,
} from '@/types';

export const demoNotice = 'These pages show sample data. They switch to your own records as each one connects to the program database.';

// ---- Test accounts --------------------------------------------------------

/**
 * One ready-to-use account per role for sites built without a backend (preview mode). They only
 * choose which sample pages to show and unlock nothing real, so the password can be public.
 * A site connected to Supabase never accepts them.
 */
export const testPassword = 'D4yPilotTest1';

export const testAccounts: Me[] = [
  {
    id: 'student-sam', email: 'student@d4y.test', fullName: 'Sam L.', role: 'student', mentor: null,
    student: {
      track: 'Canada', cycle: '2027', cohortId: 'pilot', hasSeat: true, primaryMentorId: 'm1',
      enrolledModules: ['applicant-strategy', 'dat', 'casper', 'personal-statement'], credits: { review: 1, oneOnOne: 2 },
    },
  },
  { id: 'm1', email: 'mentor@d4y.test', fullName: 'Priya R.', role: 'mentor', student: null, mentor: { title: 'Second-year dental student', status: 'active', schedulingUrl: null } },
  { id: 'admin-1', email: 'admin@d4y.test', fullName: 'D4Y coordinator', role: 'admin', student: null, mentor: null },
];

// ---- Student portal -------------------------------------------------------

export const student: Student = {
  name: 'Sam L.',
  firstName: 'Sam',
  initials: 'SL',
  track: 'Canada',
  package: 'Application package',
  cycle: 'Applying fall 2027',
  startHereDone: 6,
  reviewRounds: { used: 1, total: 2 },
  oneOnOnes: { left: 2, total: 3 },
  mentorTurnaroundDays: 7,
};

/** Status of each module for this student, keyed by module slug. `done` counts finished chapters; `current` is the chapter index in progress. */
export const enrollment: Record<string, Enrollment> = {
  'applicant-strategy': { status: 'complete', done: 6 },
  dat: { status: 'in-progress', done: 3, current: 3 },
  casper: { status: 'enrolled', done: 0 },
  'personal-statement': { status: 'enrolled', done: 0 },
  'application-entries': { status: 'available', done: 0, note: 'Included in Premium. Chapter 5.1 is free to preview.' },
  interview: { status: 'upcoming', done: 0, note: 'Opens August 2027.' },
  'final-check-in': { status: 'available', done: 0, note: 'Included in Premium.' },
};

export const assignments: Assignment[] = [
  { id: 'a1', title: 'DAT study plan', module: 'dat', status: 'not-started', date: '2026-11-16', dateLabel: 'Due', instructions: 'Use the 12-week template. Include your diagnostic scores and weekly study hours.', answerSpec: ['file'] },
  { id: 'a2', title: 'Planning checklist and timeline', module: 'applicant-strategy', status: 'feedback-ready', date: '2026-10-20', dateLabel: 'Reviewed', feedbackId: 'f1', answerSpec: ['file'] },
  { id: 'a3', title: 'Personal statement draft 1', module: 'personal-statement', status: 'in-review', date: '2026-11-09', dateLabel: 'Submitted', answerSpec: ['file'] },
  {
    id: 'a4', title: 'CASPer practice set', module: 'casper', status: 'revise', date: '2026-10-18', dateLabel: 'Submitted',
    instructions: 'Two video responses and three typed responses, from the scenario bank. Keep each video under 60 seconds.',
    answerSpec: ['video_link', 'video_link', 'text', 'text', 'text'],
  },
];

export const feedback: Feedback[] = [
  {
    id: 'f1',
    assignmentId: 'a2',
    module: 'applicant-strategy',
    reviewer: 'Priya R.',
    reviewerRole: 'Second-year dental student, Canadian school',
    date: '2026-10-20',
    scores: { Completeness: 4, 'Accuracy of school requirements': 3, 'Realistic timeline': 3 },
    strengths: 'Clear school list with deadlines tracked for every program.',
    priorities: ['Book CASPer before McGill’s last sitting', 'Confirm letter writer types for Alberta', 'Move the DAT date three weeks earlier'],
    followUp: 'Which of your three Canadian schools is your first choice, and why?',
    feedbackFileName: 'planning-checklist-comments.docx',
  },
];

/** Times are stored in UTC and shown in the viewer's own time zone. */
export const sessions: Session[] = [
  { id: 's1', title: 'CASPer workshop', kind: 'Live', start: '2026-11-15T02:00:00Z', status: 'in-progress' },
  { id: 's2', title: 'DAT accountability group', kind: 'Group', start: '2026-11-20T03:00:00Z', status: 'in-progress' },
  { id: 's3', title: 'Office hours: PAT', kind: 'Drop-in', start: '2026-11-21T18:00:00Z', status: 'in-progress' },
  { id: 's4', title: 'DAT mentor check-in', kind: '1-1', start: '2026-11-24T01:30:00Z', status: 'booked' },
];

export const bookable: Bookable[] = [
  { id: 'b1', title: 'DAT check-in', minutes: 30, module: 'dat' },
  { id: 'b2', title: 'DAT score review', minutes: 30, module: 'dat' },
  { id: 'b3', title: 'Final check-in', minutes: 45, module: 'final-check-in' },
  { id: 'b4', title: 'Mock interview', minutes: 45, module: 'interview', opens: 'Opens August 2027' },
];

/** The demo student's seat and id, used by the mock API for access checks and upload paths (plan D14, D39). */
export const studentAccount = { id: 'student-sam', hasSeat: true };

/** Sample school data for layout only. Every school must be verified before launch. */
export const schools: School[] = [
  {
    id: 'toronto', name: 'University of Toronto', place: 'Toronto, ON', degree: 'DDS', country: 'Canada', casper: true, interview: 'Panel', verified: '2026-10',
    url: 'https://www.dentistry.utoronto.ca/', coordinates: { lat: 43.66, lon: -79.39 },
    facts: [['DAT', 'Canadian or US'], ['CASPer', 'Required'], ['Essays', 'Statement, accomplishment'], ['Interview', 'Panel, 20 min'], ['Deadline', 'Nov 1']],
  },
  {
    id: 'alberta', name: 'University of Alberta', place: 'Edmonton, AB', degree: 'DDS', country: 'Canada', casper: true, interview: 'MMI', verified: '2026-10',
    url: 'https://www.ualberta.ca/en/medicine-dentistry/', coordinates: { lat: 53.52, lon: -113.53 },
    facts: [['DAT', 'Canadian'], ['CASPer', 'Required'], ['Minimum GPA', '3.3'], ['Interview', 'MMI'], ['Deadline', 'Nov 1']],
  },
  {
    id: 'mcgill', name: 'McGill University', place: 'Montréal, QC', degree: 'DMD', country: 'Canada', casper: true, interview: null, verified: '2026-10',
    url: 'https://www.mcgill.ca/dentistry/', coordinates: { lat: 45.50, lon: -73.58 },
    facts: [['CASPer', 'English or French'], ['Documents', 'CV, verifier list'], ['Deadline', 'Nov 1']],
  },
  {
    id: 'nyu', name: 'NYU College of Dentistry', place: 'New York, NY', degree: 'DDS', country: 'US', casper: false, interview: 'Kira', verified: '2026-10',
    url: 'https://dental.nyu.edu/', coordinates: { lat: 40.74, lon: -73.98 },
    facts: [['Application', 'AADSAS'], ['Video', 'Kira assessment'], ['Deadline', 'See program page']],
  },
];

// ---- Mentor area ----------------------------------------------------------

export const mentor: Mentor = {
  name: 'Priya R.',
  initials: 'PR',
  role: 'Second-year dental student, Canadian school',
  monthlyReviewLimit: 4,
  monthlySessionLimit: 2,
  reviewsThisMonth: 3,
};

export const reviewQueue: QueueItem[] = [
  {
    id: 'q1', student: 'Sam L.', track: 'Canada', title: 'Personal statement draft 1', module: 'personal-statement',
    submitted: '2026-11-09', due: '2026-11-16', status: 'in-review',
    answers: [{ kind: 'file', label: 'File', fileName: 'personal-statement-draft-1.docx' }], note: 'I’m not sure my ending connects back to the opening story.',
  },
  {
    id: 'q2', student: 'Jordan K.', track: 'US', title: 'Experience log and 3 entries', module: 'application-entries',
    submitted: '2026-11-11', due: '2026-11-18', status: 'new',
    answers: [{ kind: 'file', label: 'File', fileName: 'experience-log.xlsx' }], note: '',
  },
  {
    id: 'q3', student: 'Ava T.', track: 'Canada', title: 'DAT study plan', module: 'dat',
    submitted: '2026-11-07', due: '2026-11-14', status: 'due-soon',
    answers: [{ kind: 'file', label: 'File', fileName: 'dat-study-plan.pdf' }], note: 'Diagnostic scores are on page 2.',
  },
  {
    id: 'q5', student: 'Ava T.', track: 'Canada', title: 'CASPer practice set', module: 'casper',
    submitted: '2026-11-12', due: '2026-11-19', status: 'new',
    answers: [
      { kind: 'video_link', label: 'Video 1', videoUrl: 'https://youtu.be/example-casper-1' },
      { kind: 'video_link', label: 'Video 2', videoUrl: 'https://www.loom.com/share/example-casper-2' },
      { kind: 'text', label: 'Typed 1', body: 'I would first speak with my colleague privately to understand why the report was late, then agree on a plan before the deadline.' },
      { kind: 'text', label: 'Typed 2', body: 'Fairness means applying the same rule to everyone, but I would ask whether the rule itself serves the patients it was written for.' },
      { kind: 'text', label: 'Typed 3', body: 'A time I disagreed with a supervisor: I raised my concern with data, accepted the decision, and followed up a week later.' },
    ],
    note: 'Video 2 is on Loom because my phone ran out of space.',
  },
];

export const availability: AvailabilitySlot[] = [
  { id: 'v1', day: 'Tuesday', start: '17:30', end: '19:00' },
  { id: 'v2', day: 'Thursday', start: '18:00', end: '20:00' },
  { id: 'v3', day: 'Saturday', start: '10:00', end: '12:00' },
];

export const volunteerLog: VolunteerEntry[] = [
  { id: 'h1', date: '2026-11-04', activity: 'Review: planning checklist', student: 'Sam L.', hours: 1.5 },
  { id: 'h2', date: '2026-11-02', activity: 'Session: DAT check-in', student: 'Ava T.', hours: 0.5 },
  { id: 'h3', date: '2026-10-28', activity: 'Review: CASPer practice set', student: 'Sam L.', hours: 2 },
  { id: 'h4', date: '2026-10-20', activity: 'Review: planning checklist', student: 'Jordan K.', hours: 1.5 },
  { id: 'h5', date: '2026-10-14', activity: 'Orientation', student: null, hours: 2 },
];

// ---- Admin ----------------------------------------------------------------

export const adminUser = { name: 'D4Y coordinator', initials: 'DC' };

export const cohort = { name: 'Pilot cohort', capacity: 25 };

export const roster: RosterEntry[] = [
  { id: 'u1', name: 'Sam L.', track: 'Canada', package: 'Application', mentor: 'Priya R.', modules: 4, done: 1 },
  { id: 'u2', name: 'Jordan K.', track: 'US', package: 'Premium', mentor: 'Priya R.', modules: 7, done: 2 },
  { id: 'u3', name: 'Ava T.', track: 'Canada', package: 'Essential', mentor: 'Priya R.', modules: 3, done: 0 },
  { id: 'u4', name: 'Noah M.', track: 'US', package: 'Individual modules', mentor: 'Daniel O.', modules: 2, done: 1 },
  { id: 'u5', name: 'Leila S.', track: 'Canada', package: 'Premium', mentor: 'Daniel O.', modules: 7, done: 3 },
  { id: 'u6', name: 'Hardship seat A-103', track: 'Canada', package: 'Premium', mentor: 'Mei W.', modules: 7, done: 0 },
  { id: 'u7', name: 'Ethan B.', track: 'Canada', package: 'Application', mentor: 'Daniel O.', modules: 4, done: 4 },
  { id: 'u8', name: 'Grace H.', track: 'US', package: 'Essential', mentor: 'Daniel O.', modules: 3, done: 1 },
  { id: 'u9', name: 'Omar F.', track: 'Canada', package: 'Premium', mentor: 'Daniel O.', modules: 7, done: 5 },
  { id: 'u10', name: 'Chloe D.', track: 'Canada', package: 'Application', mentor: 'Mei W.', modules: 4, done: 2 },
  { id: 'u11', name: 'Ryan P.', track: 'US', package: 'Individual modules', mentor: 'Mei W.', modules: 1, done: 0 },
  { id: 'u12', name: 'Hardship seat A-101', track: 'US', package: 'Application', mentor: 'Mei W.', modules: 4, done: 3 },
  { id: 'u13', name: 'Sofia G.', track: 'US', package: 'Premium', mentor: 'Hannah C.', modules: 7, done: 4 },
  { id: 'u14', name: 'Marcus W.', track: 'Canada', package: 'Essential', mentor: 'Hannah C.', modules: 3, done: 2 },
  { id: 'u15', name: 'Aisha N.', track: 'Canada', package: 'Application', mentor: 'Hannah C.', modules: 4, done: 1 },
  { id: 'u16', name: 'Lucas T.', track: 'US', package: 'Application', mentor: 'Tomás V.', modules: 4, done: 0 },
  { id: 'u17', name: 'Emily Z.', track: 'Canada', package: 'Premium', mentor: 'Tomás V.', modules: 7, done: 6 },
  { id: 'u18', name: 'Dev S.', track: 'Canada', package: 'Individual modules', mentor: 'Tomás V.', modules: 2, done: 2 },
];

export const mentors: MentorSummary[] = [
  { id: 'm1', name: 'Priya R.', role: 'Dental student', students: 3, reviewsThisMonth: 3, limit: 4, hours: 18, status: 'active' },
  { id: 'm2', name: 'Daniel O.', role: 'Dentist', students: 5, reviewsThisMonth: 3, limit: 3, hours: 11, status: 'active' },
  { id: 'm3', name: 'Mei W.', role: 'Recent graduate', students: 4, reviewsThisMonth: 3, limit: 4, hours: 9, status: 'active' },
  { id: 'm4', name: 'Arjun P.', role: 'D4Y alumni', students: 0, reviewsThisMonth: 0, limit: 2, hours: 0, status: 'onboarding' },
  { id: 'm5', name: 'Hannah C.', role: 'Dentist', students: 3, reviewsThisMonth: 2, limit: 4, hours: 14, status: 'active' },
  { id: 'm6', name: 'Tomás V.', role: 'Dental student', students: 3, reviewsThisMonth: 1, limit: 4, hours: 6, status: 'active' },
  { id: 'm7', name: 'Nadia E.', role: 'Recent graduate', students: 0, reviewsThisMonth: 0, limit: 3, hours: 2, status: 'onboarding' },
];

/** Open reviews across all mentors. `submitted` drives the escalation rule. */
export const openReviews: OpenReview[] = [
  { id: 'q1', student: 'Sam L.', title: 'Personal statement draft 1', mentor: 'Priya R.', submitted: '2026-11-09' },
  { id: 'q2', student: 'Jordan K.', title: 'Experience log and 3 entries', mentor: 'Priya R.', submitted: '2026-11-11' },
  { id: 'q3', student: 'Ava T.', title: 'DAT study plan', mentor: 'Priya R.', submitted: '2026-11-07' },
  { id: 'q5', student: 'Ava T.', title: 'CASPer practice set', mentor: 'Priya R.', submitted: '2026-11-12' },
  { id: 'q4', student: 'Leila S.', title: 'CASPer practice set', mentor: 'Daniel O.', submitted: '2026-11-04' },
  { id: 'q6', student: 'Omar F.', title: 'Recorded practice answers', mentor: 'Daniel O.', submitted: '2026-11-12' },
  { id: 'q7', student: 'Chloe D.', title: 'Personal statement draft 1', mentor: 'Mei W.', submitted: '2026-11-08' },
  { id: 'q8', student: 'Ryan P.', title: 'DAT study plan', mentor: 'Mei W.', submitted: '2026-11-10' },
  { id: 'q9', student: 'Sofia G.', title: 'Experience log and 3 entries', mentor: 'Hannah C.', submitted: '2026-11-05' },
  { id: 'q10', student: 'Aisha N.', title: 'Planning checklist and timeline', mentor: 'Hannah C.', submitted: '2026-11-13' },
  { id: 'q11', student: 'Lucas T.', title: 'Planning checklist and timeline', mentor: 'Tomás V.', submitted: '2026-11-03' },
  { id: 'q12', student: 'Emily Z.', title: 'Personal statement final draft', mentor: 'Tomás V.', submitted: '2026-11-11' },
];

export const completedReviewsThisMonth = 12;

/** Hardship applications are identified by number only so reviewers stay blind to the applicant. */
export const hardshipApplications: HardshipApplication[] = [
  { id: 'A-102', submitted: '2026-11-03', reviewsDone: 1, reviewsNeeded: 2, status: 'pending', outcome: null },
  { id: 'A-103', submitted: '2026-10-21', reviewsDone: 2, reviewsNeeded: 2, status: 'approved', outcome: 'Premium package' },
  { id: 'A-101', submitted: '2026-10-14', reviewsDone: 2, reviewsNeeded: 2, status: 'approved', outcome: 'Application package' },
  { id: 'A-104', submitted: '2026-11-06', reviewsDone: 1, reviewsNeeded: 2, status: 'pending', outcome: null },
  { id: 'A-105', submitted: '2026-11-10', reviewsDone: 0, reviewsNeeded: 2, status: 'pending', outcome: null },
  { id: 'A-106', submitted: '2026-11-12', reviewsDone: 0, reviewsNeeded: 2, status: 'pending', outcome: null },
];

/** The date the sample data is anchored to. Replace with the real current date once data is live. */
export const demoToday = '2026-11-13';
