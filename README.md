# Paper-Airplanes-Program
Module 1: Authentication & Onboarding (Auth & i18n)

Role-Based Access Control (RBAC): Mock authentication supporting Student, Tutor, and Facilitator roles.

Localization (i18n): Global language toggle for English and Arabic (next-intl or react-i18next) with dynamic RTL/LTR layout flipping.

Student Onboarding Flow: Displays application status (Conditional Acceptance vs. Waiting List) and tracks completion of 7 mandatory onboarding training units with embedded quizzes.

Module 2: Student Learning Portal

Match Profile & Schedule: Displays matched tutor details and upcoming weekly lessons. Includes automatic conversion of source timezones (UTC/BST) to the user's local browser timezone.

Curriculum Progress: Level progression viewer (A1–B2 CEFR) containing downloadable lesson materials and assignment submission forms.

Attendance Log: Weekly post-lesson confirmation interface.

Module 3: Tutor Portal

Student Management Dashboard: View matched student details, curriculum progress, and shared lesson plans.

Grading & Attendance: Grade submitted assignments and log weekly session attendance.

Safeguarding & Incident Reporting: Form to log critical incidents (plagiarism, safeguarding concerns) routed directly to Admin logs.

Module 4: Admin & Facilitator Command Center

Matching & Waiting List: Board to view active pairings, re-match tutors/students, and manage waiting-list priority queues.

Attendance & Safeguarding Monitor: Centralized view of all session logs and flagged incident reports.

Returning Student Process: Form viewer to process re-enrollment applications for upcoming terms.

2. GitHub Project Board Structure
Epic 1: Shared Core Architecture & Onboarding
User Story 1.1: As a user, I want to toggle between English and Arabic so that I can navigate the platform comfortably.

[Task] Set up Next.js App Router with next-intl and configure Tailwind CSS dir="rtl" dynamic switching.

[Task] Build reusable Shadcn UI core components (Navbar, Sidebar, Base Layouts, Language Switcher).

User Story 1.2: As a new Student, I want to view my onboarding checklist and take quizzes so that I can gain full platform access.

[Task] Implement Mock Auth context and state with Zustand.

[Task] Build Student Onboarding UI featuring conditional acceptance cards and the 7-unit progress tracker.

Epic 2: Student Dashboard & Learning Hub
User Story 2.1: As a Student, I want my lesson times automatically converted to my local timezone so I never miss a class.

[Task] Create Timezone conversion module using date-fns-tz to translate UTC/BST schedule data to local client time.

[Task] Build Student Learning Dashboard layout (Matched Tutor Profile, Timezone Banner, Weekly Schedule Card).

User Story 2.2: As a Student, I want to submit assignments and track my CEFR level progress.

[Task] Construct Curriculum Progress View (CEFR A1–B2 timeline) with assignment upload mock modal.

[Task] Build Student Attendance confirmation form.

Epic 3: Tutor Portal & Incident Management
User Story 3.1: As a Tutor, I want to manage assignments and confirm attendance so my student stays on track.

[Task] Build Tutor Dashboard UI with assigned student profiles and lesson plan sharing view.

[Task] Build Assignment Grading interface and Attendance Logger table.

User Story 3.2: As a Tutor, I want to submit incident reports so that safety/academic issues are escalated.

[Task] Build Safeguarding & Plagiarism incident reporting modal with reactive state updates.

Epic 4: Admin & Facilitator Control Panel
User Story 4.1: As an Admin, I want an overview of active matches and waiting lists so I can handle re-matching efficiently.

[Task] Build Admin Pairing Overview board and Waiting List management interface with filters.

[Task] Build Re-matching modal flow to update state locally.

User Story 4.2: As an Admin, I want to review flagged incidents and process returning students.

[Task] Build Incident Log review table with severity badges.

[Task] Build Returning Student Applications view and approval workflow.
