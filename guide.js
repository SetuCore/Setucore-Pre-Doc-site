"use strict";
const $ = (id) => document.getElementById(id);
const modules = [
  [
    "admission",
    "Admissions",
    "Student records",
    "Administrator",
    "Register an applicant, shortlist them and admit them into a class. Check the application number before creating a second record.",
  ],
  [
    "attendance",
    "Attendance",
    "Student records",
    "Teacher, parent, student",
    "Mark a class register for a date. Students and linked parents can review their own attendance. Use Student lifecycle for period records and corrections.",
  ],
  [
    "schedule",
    "Timetable",
    "Teaching",
    "Teacher, student",
    "Publish the weekly room and class schedule. Use Academic centre for subject allocation and timetable conflict checks.",
  ],
  [
    "materials",
    "Study notes",
    "Teaching",
    "Teacher, student",
    "Share a lesson link with an assigned class. Check student visibility from that class before distributing the link.",
  ],
  [
    "homework",
    "Assignments",
    "Teaching",
    "Teacher, student",
    "Set a due date and assign work. The student submits, then the teacher reviews the submission and sends feedback.",
  ],
  [
    "assessments",
    "Exams & results",
    "Teaching",
    "Teacher, student, parent",
    "Schedule assessments and record marks. For controlled publication and report cards, enable Examination centre too.",
  ],
  [
    "finance",
    "Fees & accounts",
    "Money",
    "Cashier, administrator, parent",
    "Issue an invoice, collect a payment and review the receipt. Check the remaining balance before accepting another payment.",
  ],
  [
    "communication",
    "Notices",
    "Community",
    "Administrator, teacher, parent",
    "Send a notice to a class or the school. Use Communication centre for acknowledgement tracking and scheduled circulars.",
  ],
  [
    "leave",
    "Leave",
    "People",
    "Administrator, teacher, student",
    "Submit a leave request with dates and review the decision. Staff balances and payroll adjustments are handled under HR & payroll.",
  ],
  [
    "library",
    "Library",
    "Campus",
    "Librarian, student",
    "Catalogue a title, issue a loan and record the return. A title already on loan cannot be issued again.",
  ],
  [
    "academics",
    "Academic centre",
    "Teaching",
    "Administrator, teacher",
    "Create academic sessions, classrooms and subject assignments. Set up custom staff permissions, then preview year rollover before confirming.",
  ],
  [
    "transport",
    "Transport",
    "Campus",
    "Transport manager, administrator",
    "Create routes and vehicles and assign students. Check current allocations when a child changes route.",
  ],
  [
    "lifecycle",
    "Student lifecycle",
    "Student records",
    "Administrator, teacher",
    "Manage intake, CSV batches, evidence, attendance corrections, progression and exits. Issue a certificate and check its public verification status.",
  ],
  [
    "examination",
    "Examination centre",
    "Teaching",
    "Exam controller, teacher, student, parent",
    "Plan papers, seating and admit cards. Run quizzes, moderate results, publish report cards and process re-evaluation.",
    "Academic centre and Exams & results",
  ],
  [
    "connect",
    "Communication centre",
    "Community",
    "Administrator, teacher, student, parent",
    "Use authorised conversations and private attachments. Schedule a meeting, send a circular and review acknowledgements. External delivery needs separate configuration.",
  ],
  [
    "workforce",
    "HR & payroll",
    "People",
    "HR manager, accountant, employee",
    "Manage appointments, shifts, leave, salary structures and advances. Review payroll before locking it, then release payslips.",
    "Academic centre",
  ],
  [
    "accounting",
    "Finance centre",
    "Money",
    "Accountant, cashier",
    "Configure fee schedules, discounts and approvals. Reconcile collections, check cancellation or refund history and export reports.",
    "Fees & accounts",
  ],
];
const roles = [
  [
    "Owner",
    "Manage schools and plans, switch on modules, review the Commercial centre and publish website content. Review security events in the Phase 9 operations view.",
  ],
  [
    "SetuCore operator",
    "Open the team desk. Sales staff convert website enquiries to leads. Support staff track onboarding and reply to tickets. Each grant is assigned by the owner.",
  ],
  [
    "School administrator",
    "Set up classes, allocate teachers, manage records and review School subscription for your plan, quotas and invoices.",
  ],
  [
    "Teacher",
    "Select an assigned class. Take attendance, share notes, review assignments and record marks. Check published results before directing families to them.",
  ],
  [
    "Student",
    "Review your timetable, attendance, materials and homework. Open an eligible online exam during its scheduled window. Check released reports and outstanding fees.",
  ],
  [
    "Parent",
    "Select a linked child to review attendance, notices, fees and results. Use Communication centre for teacher appointments and private feedback.",
  ],
  [
    "Cashier and accountant",
    "A cashier records school collections. An authorised accountant reviews reconciliation, approvals and reports. The platform subscription ledger lives in Commercial centre.",
  ],
  [
    "Specialist staff",
    "Use Library for loans or Transport for routes. HR, payroll and examination permissions can be delegated through custom staff access and the required modules.",
  ],
];
const stories = [
  [
    "The second click on a payment",
    "Replay a simulated subscription payment with the original request and reference. One receipt remains. The school fee register stays unchanged.",
  ],
  [
    "A family with two children",
    "Open each child's results individually. A family link controls visibility. A shared class alone does not grant access to another child's report.",
  ],
  [
    "A certificate after withdrawal",
    "Issue a certificate in a test school and open its verification page. Revoke the certificate and check again. The public status reflects the change.",
  ],
  [
    "A private classroom discussion",
    "Post a class message, then change a student's enrolment. Membership is checked again when reading, and a new student does not inherit the old conversation.",
  ],
  [
    "A school outgrows its plan",
    "Set a seat limit equal to current enrolment. The next admission is blocked while existing records remain. Raising the quota restores capacity.",
  ],
  [
    "An absence that reaches payroll",
    "Review approved unpaid leave beside attendance, recalculate a draft payroll run and verify its deductions before locking. A published payslip is scoped to its employee.",
  ],
];
const phases = [
  [
    "01",
    "Core ERP",
    "School provisioning, account roles, school isolation, service panels and audit logs.",
  ],
  [
    "02",
    "Academic operations",
    "Academic years, subjects, timetables, custom roles and rollover.",
  ],
  [
    "Web",
    "Public website",
    "Contact enquiries, blog and documentation publishing, search metadata and sitemap.",
  ],
  [
    "03",
    "Student lifecycle",
    "Intake, enrolment, registers, certificates, promotion and exit.",
  ],
  [
    "04",
    "School finance",
    "Fee billing, reconciliation, budgets, vendors and reporting.",
  ],
  [
    "05",
    "Examinations",
    "Assessments, online papers, grading, approvals and report cards.",
  ],
  [
    "06",
    "People and pay",
    "Staff records, attendance, leave, advances and payroll.",
  ],
  [
    "07",
    "Communication",
    "Messaging, announcements, notifications and family engagement.",
  ],
  [
    "08",
    "SaaS operations",
    "Subscriptions, platform invoices, school resources, CRM and internal teams.",
  ],
  [
    "09",
    "Security and production readiness",
    "Authenticator codes, session controls, release checks, health monitoring, encrypted backups, privacy workflows and deployment templates. Staging acceptance remains open.",
  ],
  [
    "10?",
    "Proposed next release",
    "Dedicated staging rollout, independent review, recovery rehearsal, scale testing and launch gates. Scope awaits owner approval.",
  ],
  [
    "Idea",
    "Future module candidates",
    "Inventory and procurement, hostel management, alumni services and a mobile experience. These are suggestions without a release date.",
  ],
];
const checks = [
  "Run the preview on a separate staging database. Verify the change from 153 to 159 protected tables and test two-school isolation.",
  "Enrol privileged accounts and test recovery with a disposable owner.",
  "Restore a backup into an isolated database and record recovery time.",
  "Test HTTPS, proxy headers and certificate renewal in staging.",
  "Review retention, consent and account closure with your school team.",
  "Verify worker alerts, load targets and resource usage at pilot size.",
  "Review invoicing and tax fields before commercial use. Payment simulation moves no money.",
  "Verify domain ownership, routing and school branding separately.",
  "Approve external communication providers and consent before any live use.",
  "Obtain pilot acceptance and practise rollback before rollout.",
];
const pairs = (target, items) =>
  ($(target).innerHTML = items
    .map(
      ([title, copy]) =>
        `<details><summary>${title}</summary><p>${copy}</p></details>`,
    )
    .join(""));
pairs("roles", roles);
$("walk").innerHTML = stories
  .map(
    ([title, copy], i) =>
      `<article><small>CASE 0${i + 1}</small><h3>${title}</h3><p>${copy}</p></article>`,
  )
  .join("");
$("history").innerHTML = phases
  .map(
    ([n, t, c], i) =>
      `<article><strong>${n}</strong><div><h3>${t}</h3><p>${c}</p></div><small>${i < 9 ? "Integrated" : i === 9 ? "Local build" : "Proposed"}</small></article>`,
  )
  .join("");
for (const g of new Set(modules.map((m) => m[2])))
  $("group").add(new Option(g, g));
function show() {
  const a = modules.filter(
    (m) =>
      (!$("group").value || m[2] === $("group").value) &&
      m
        .join(" ")
        .toLowerCase()
        .includes($("search").value.toLowerCase().trim()),
  );
  $("count").textContent =
    a.length +
    " of 17 modules" +
    (a.length ? "" : " · Try another search or reset filters");
  $("list").innerHTML = a
    .map(
      ([key, title, cat, who, how, needs]) =>
        `<details><summary>${title}<small>${cat}</small></summary><p><b>${who}</b></p><p>${how}</p><p>Module key <code>${key}</code> ${needs ? " · Requires " + needs : ""}</p></details>`,
    )
    .join("");
}
$("group").onchange = $("search").oninput = show;
$("clear").onclick = () => {
  $("group").value = $("search").value = "";
  show();
};
show();
const key = "setucore.prodoc.9",
  local = () => {
    $("storage").textContent =
      "Browser storage unavailable. This checklist will reset when the guide closes.";
  };
let saved = [];
try {
  const s = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(s)) saved = s;
} catch {
  local();
}
$("checks").innerHTML = checks
  .map(
    (c, i) =>
      `<label><input type="checkbox" ${saved.includes(i) ? "checked" : ""}>${c}</label>`,
  )
  .join("");
const boxes = Array.from($("checks").querySelectorAll("input"));
function sync() {
  const selected = boxes.flatMap((b, i) => (b.checked ? [i] : []));
  $("remaining").textContent = checks.length - selected.length;
  $("fraction").textContent =
    selected.length + " of " + checks.length + " reviewed";
  $("progress").max = checks.length;
  $("progress").value = selected.length;
  try {
    localStorage.setItem(key, JSON.stringify(selected));
  } catch {
    local();
  }
}
$("checks").onchange = sync;
$("reset").onclick = () => {
  if (confirm("Clear this browser’s review checklist?")) {
    boxes.forEach((b) => (b.checked = false));
    sync();
  }
};
sync();
let current;
onbeforeprint = () => {
  current = [
    $("group").value,
    $("search").value,
    Array.from(document.querySelectorAll("details"), (d) => d.open),
  ];
  $("clear").click();
  document.querySelectorAll("details").forEach((d) => (d.open = true));
};
onafterprint = () => {
  if (!current) return;
  [$("group").value, $("search").value] = current;
  show();
  document
    .querySelectorAll("details")
    .forEach((d, i) => (d.open = current[2][i]));
  current = null;
};
$("print").onclick = () => window.print();
const marker = new IntersectionObserver(
  (entries) => {
    for (const e of entries)
      if (e.isIntersecting)
        document
          .querySelectorAll("nav a")
          .forEach((a) =>
            a.classList.toggle("active", a.hash === "#" + e.target.id),
          );
  },
  { rootMargin: "-5% 0% -68% 0%" },
);
document.querySelectorAll("section").forEach((s) => marker.observe(s));
