/**
 * EDUNOVA — Stakeholder Portal Controller
 * Dynamically renders authenticated views for Student, College, and Company roles.
 */

document.addEventListener('DOMContentLoaded', () => {
  loadPersistedCourses();
  initDashboardPortal();
  initSignOut();
  hydrateFromFirebaseBackend();
});

async function hydrateFromFirebaseBackend() {
  if (!window.EdunovaBackend) return;
  const email = sessionStorage.getItem('edunova_email') || '';
  const role = (getLockedSessionRole() || sessionStorage.getItem('edunova_role') || 'student').toLowerCase();

  try {
    if (role === 'student' && email) {
      const remoteCourses = await window.EdunovaBackend.loadStudentCourses(email);
      if (Array.isArray(remoteCourses) && remoteCourses.length) {
        remoteCourses.forEach((rc) => {
          const localCourse = STUDENT_DATA.courses.find((c) => c.id === rc.id);
          if (!localCourse) return;
          localCourse.completedModules = rc.completedModules ?? localCourse.completedModules;
          localCourse.nextLesson = rc.nextLesson || localCourse.nextLesson;
          if (Array.isArray(rc.modules) && Array.isArray(localCourse.modules)) {
            rc.modules.forEach((rm) => {
              const lm = localCourse.modules.find((m) => m.id === rm.id);
              if (lm) {
                lm.videoCompleted = Boolean(rm.videoCompleted);
                lm.quizPassed = Boolean(rm.quizPassed);
                lm.bestScore = rm.bestScore ?? null;
              }
            });
          }
        });
        renderStudentDashboard();
      } else {
        await window.EdunovaBackend.saveStudentCourses(email, STUDENT_DATA.courses);
      }
    }

    if (role === 'college' && typeof window.EdunovaBackend.fetchRegisteredStudents === 'function') {
      const remoteStudents = await window.EdunovaBackend.fetchRegisteredStudents();
      if (Array.isArray(remoteStudents) && remoteStudents.length) {
        COLLEGE_DATA.students = remoteStudents;
        COLLEGE_DATA.totalCohort = remoteStudents.length;
        renderCollegeDashboard();
      }
    }

    if (typeof window.EdunovaBackend.loadCompanyData === 'function') {
      const remoteCompany = await window.EdunovaBackend.loadCompanyData();
      if (remoteCompany) {
        if (Array.isArray(remoteCompany.opportunities)) COMPANY_DATA.opportunities = remoteCompany.opportunities;
        if (Array.isArray(remoteCompany.activities)) COMPANY_DATA.activities = remoteCompany.activities;
        savePersistedCompanyData({ skipRemote: true });
        if (role === 'company') renderCompanyDashboard();
        if (role === 'college') renderCollegeDashboard();
        if (role === 'student') renderStudentDashboard();
      }
    }
  } catch (e) {
    console.error('[Edunova Firestore] Sync error:', e);
  }
}

const COURSES_STORAGE_KEY = 'edunova_courses_v6';

function loadPersistedCourses() {
  try {
    const raw = localStorage.getItem(COURSES_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const defaults = STUDENT_DATA.courses.slice();
      const merged = parsed.slice();
      defaults.forEach((defCourse) => {
        if (!merged.some((c) => c.id === defCourse.id)) {
          merged.push(defCourse);
        }
      });
      STUDENT_DATA.courses = merged;
    }
  } catch (e) {
    // Ignore malformed storage data and keep defaults
  }
}

function savePersistedCourses() {
  try {
    localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(STUDENT_DATA.courses));
  } catch (e) {
    // Ignore storage quota errors
  }
  const email = sessionStorage.getItem('edunova_email');
  if (email && window.EdunovaBackend && typeof window.EdunovaBackend.saveStudentCourses === 'function') {
    window.EdunovaBackend.saveStudentCourses(email, STUDENT_DATA.courses).catch((err) => {
      console.error('[Edunova Firestore] Failed to save studentProgress:', err);
    });
  }
}

const STUDENT_DATA = {
  standing: 'Active',
  semester: 'Semester 6 · On Track',
  activeFilter: 'all',
  searchQuery: '',
  courses: [
    {
      id: 'genai-zero-to-advanced',
      code: 'AI-101',
      dept: 'Generative AI',
      format: '24 VIDEOS · 6 MODULES',
      theme: 'theme-emerald',
      title: 'GENERATIVE AI: ZERO TO ADVANCED – Complete Learning Series',
      instructor: 'Edunova AI Faculty',
      completedModules: 0,
      totalModules: Array.isArray(window.GENAI_COURSE_MODULES) ? window.GENAI_COURSE_MODULES.length : 24,
      nextLesson: '1. Introduction to Artificial Intelligence, Machine Learning and Deep Learning',
      modules: Array.isArray(window.GENAI_COURSE_MODULES) ? window.GENAI_COURSE_MODULES : []
    },
    {
      id: 'webdev-zero-to-advanced',
      code: 'WEB-101',
      dept: 'Web Development',
      format: '24 LESSONS · 6 MODULES',
      theme: 'theme-slate',
      title: 'WEB DEVELOPMENT: ZERO TO ADVANCED – Full-Stack Learning Series',
      instructor: 'Edunova Web Faculty',
      completedModules: 0,
      totalModules: Array.isArray(window.WEBDEV_COURSE_MODULES) ? window.WEBDEV_COURSE_MODULES.length : 24,
      nextLesson: '1. How the Web Works: HTTP, DNS, Browsers & Client-Server Architecture',
      modules: Array.isArray(window.WEBDEV_COURSE_MODULES) ? window.WEBDEV_COURSE_MODULES : []
    },
    {
      id: 'build-deploy-website-scratch',
      code: 'WEB-101',
      dept: 'Build & Deploy Real-World Applications',
      format: '10 CHAPTERS · 80 MIN · LIVE PROJECT',
      theme: 'theme-forest',
      title: 'Build a Website From Scratch and Deploy It Live | Complete Beginner Tutorial',
      instructor: 'Edunova Web Dev Faculty',
      completedModules: 0,
      totalModules: Array.isArray(window.WEBDEV_COURSE_MODULES) ? window.WEBDEV_COURSE_MODULES.length : 10,
      nextLesson: '1. Introduction: What We Are Building & Final Result Preview',
      modules: Array.isArray(window.WEBDEV_COURSE_MODULES) ? window.WEBDEV_COURSE_MODULES : []
    },
    {
      id: 'devops-zero-to-advanced',
      code: 'DEV-101',
      dept: 'DevOps Engineering',
      format: '24 VIDEOS · 6 MODULES',
      theme: 'theme-sand',
      title: 'DEVOPS: ZERO TO ADVANCED – Complete Learning Series',
      instructor: 'Edunova DevOps Faculty',
      completedModules: 0,
      totalModules: Array.isArray(window.DEVOPS_COURSE_MODULES) ? window.DEVOPS_COURSE_MODULES.length : 24,
      nextLesson: '1. Introduction to DevOps, SDLC, CI/CD & DevSecOps Culture',
      modules: Array.isArray(window.DEVOPS_COURSE_MODULES) ? window.DEVOPS_COURSE_MODULES : []
    }
  ],
  quizzes: [],
  videos: []
};

const ROLE_DATA = {
  student: {
    roleName: 'Student',
    pillLabel: 'STUDENT PORTAL',
    avatarInitials: 'ST',
    userName: 'Student',
    userTitle: 'Edunova Learner'
  },

  college: {
    roleName: 'College',
    pillLabel: 'COLLEGIATE PORTAL',
    avatarInitials: 'CA',
    userName: 'College Admin',
    userTitle: 'Institutional & Placement Coordinator'
  },

  company: {
    roleName: 'Company',
    pillLabel: 'COMPANY PORTAL',
    avatarInitials: 'CP',
    userName: 'Company Partner',
    userTitle: 'Industry Hiring Partner'
  }
};

function getLockedSessionRole() {
  const isAuthenticated = sessionStorage.getItem('edunova_authenticated') === 'true';
  const sessionRole = (sessionStorage.getItem('edunova_role') || '').toLowerCase();
  if (isAuthenticated && ROLE_DATA[sessionRole]) {
    return sessionRole;
  }
  return null;
}

/**
 * Initializes and populates the dashboard portal based on URL params or session storage
 */
function initDashboardPortal() {
  const params = new URLSearchParams(window.location.search);
  const lockedRole = getLockedSessionRole();

  let activeRole = lockedRole || params.get('role') || sessionStorage.getItem('edunova_role') || 'student';
  activeRole = activeRole.toLowerCase();

  if (!ROLE_DATA[activeRole]) {
    activeRole = 'student';
  }

  // When authenticated, lock the user to their logged-in role and hide the role switcher
  const switcher = document.querySelector('.role-quick-switcher');
  if (lockedRole) {
    if (switcher) switcher.remove();
    if (params.get('role') !== lockedRole) {
      params.set('role', lockedRole);
      const nextUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState(null, '', nextUrl);
    }
    renderRoleData(lockedRole);
    return;
  }

  renderRoleData(activeRole);

  // Setup quick role switcher buttons (only available when not locked to a logged-in session)
  const switchBtns = document.querySelectorAll('.quick-switch-btn');
  switchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetRole = btn.getAttribute('data-switch-role');
      if (ROLE_DATA[targetRole]) {
        switchBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        sessionStorage.setItem('edunova_role', targetRole);
        renderRoleData(targetRole);
      }
    });
  });
}

/**
 * Renders the dashboard components for a given role
 */
function renderRoleData(roleKey) {
  const lockedRole = getLockedSessionRole();
  if (lockedRole && roleKey !== lockedRole) {
    roleKey = lockedRole;
  }

  const data = ROLE_DATA[roleKey];
  if (!data) return;

  // Update switcher button active state
  document.querySelectorAll('.quick-switch-btn').forEach(btn => {
    if (btn.getAttribute('data-switch-role') === roleKey) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Topbar
  const pillEl = document.getElementById('portal-role-pill');
  if (pillEl) pillEl.textContent = data.pillLabel;

  const sessionName = roleKey === 'student' ? sessionStorage.getItem('edunova_name') : null;
  const displayName = sessionName || data.userName;
  const initials = sessionName
    ? sessionName.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || data.avatarInitials
    : data.avatarInitials;

  const avatarEl = document.getElementById('user-avatar');
  if (avatarEl) avatarEl.textContent = initials;

  const userNameEl = document.getElementById('user-name');
  if (userNameEl) userNameEl.textContent = displayName;

  const userRoleEl = document.getElementById('user-role-title');
  if (userRoleEl) userRoleEl.textContent = data.userTitle;

  const studentView = document.getElementById('student-portal-view');
  const collegeView = document.getElementById('college-portal-view');
  const stakeholderView = document.getElementById('stakeholder-portal-view');

  if (roleKey === 'student') {
    if (studentView) studentView.hidden = false;
    if (collegeView) collegeView.hidden = true;
    if (stakeholderView) stakeholderView.hidden = true;
    renderStudentDashboard();
    return;
  }

  if (roleKey === 'college') {
    if (studentView) studentView.hidden = true;
    if (collegeView) collegeView.hidden = false;
    if (stakeholderView) stakeholderView.hidden = true;
    renderCollegeDashboard();
    return;
  }

  if (studentView) studentView.hidden = true;
  if (collegeView) collegeView.hidden = true;
  if (stakeholderView) stakeholderView.hidden = false;
  renderCompanyDashboard();
}

const COMPANY_STORAGE_KEY = 'edunova_company_data_v2';

const DEFAULT_COMPANY_DATA = {
  activeTypeFilter: 'all',
  searchQuery: '',
  activityFilter: 'all',
  opportunities: [],
  activities: []
};

function loadPersistedCompanyData() {
  try {
    const raw = localStorage.getItem(COMPANY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.opportunities) && Array.isArray(parsed.activities)) {
        return {
          activeTypeFilter: parsed.activeTypeFilter || 'all',
          searchQuery: parsed.searchQuery || '',
          activityFilter: parsed.activityFilter || 'all',
          opportunities: parsed.opportunities,
          activities: parsed.activities
        };
      }
    }
  } catch (e) {
    // Ignore storage errors
  }
  return JSON.parse(JSON.stringify(DEFAULT_COMPANY_DATA));
}

function savePersistedCompanyData(options = {}) {
  try {
    localStorage.setItem(COMPANY_STORAGE_KEY, JSON.stringify({
      activeTypeFilter: COMPANY_DATA.activeTypeFilter,
      searchQuery: COMPANY_DATA.searchQuery,
      activityFilter: COMPANY_DATA.activityFilter,
      opportunities: COMPANY_DATA.opportunities,
      activities: COMPANY_DATA.activities
    }));
  } catch (e) {
    // Ignore storage errors
  }
  if (!options.skipRemote && window.EdunovaBackend && typeof window.EdunovaBackend.saveCompanyData === 'function') {
    window.EdunovaBackend.saveCompanyData(COMPANY_DATA).catch((err) => {
      console.error('[Edunova Firestore] Failed to save companyData:', err);
    });
  }
}

const COMPANY_DATA = loadPersistedCompanyData();

/**
 * Renders the working Company Portal view:
 * 1. Platform terms (company can only give internships/projects to students & view their activity)
 * 2. Give & manage internships or projects for students
 * 3. Look at student activity on those internships/projects
 */
function renderCompanyDashboard() {
  const container = document.getElementById('stakeholder-portal-view');
  if (!container) return;

  const { activeTypeFilter, searchQuery, activityFilter, opportunities, activities } = COMPANY_DATA;
  const query = searchQuery.trim().toLowerCase();

  const filteredOpps = opportunities.filter(opp => {
    if (activeTypeFilter === 'internship' && opp.type !== 'Internship') return false;
    if (activeTypeFilter === 'project' && opp.type !== 'Project') return false;
    if (query) {
      const hay = `${opp.title} ${opp.college || ''} ${opp.student || ''} ${opp.type} ${opp.status} ${opp.stage || ''}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const filteredActivities = activities.filter(act => {
    if (activityFilter === 'internship' && act.type !== 'Internship') return false;
    if (activityFilter === 'project' && act.type !== 'Project') return false;
    if (query) {
      const hay = `${act.student} ${act.title} ${act.action}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const internshipCount = opportunities.filter(o => o.type === 'Internship').length;
  const projectCount = opportunities.filter(o => o.type === 'Project').length;

  container.innerHTML = `
    <!-- 1. PLATFORM TERMS -->
    <section class="company-terms-section" aria-label="Company Portal Terms">
      <div class="company-terms-card">
        <div class="company-terms-header">
          <span class="company-terms-badge">COMPANY PORTAL TERMS</span>
          <h1 class="company-terms-title">Permitted Company Scope</h1>
          <p class="company-terms-intro">
            Companies on Edunova <strong>give projects or internships to Colleges</strong>, which then <strong>assign them to Students</strong> while all three portals stay synced.
          </p>
        </div>

        <div class="company-terms-list">
          <article class="company-term-item">
            <div class="company-term-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
            </div>
            <div class="company-term-body">
              <h2>1. Give Projects &amp; Internships to College</h2>
              <p>Assign projects or internships to a partner college; the college then assigns them to eligible students.</p>
            </div>
          </article>

          <article class="company-term-item">
            <div class="company-term-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
            <div class="company-term-body">
              <h2>2. Look at Student Activity</h2>
              <p>Monitor student progress, milestone submissions, and updates for your assigned internships and projects.</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 2. GIVE INTERNSHIPS OR PROJECTS TO STUDENTS -->
    <section class="company-work-section" aria-label="Internships and Projects">
      <div class="company-section-bar">
        <div>
          <h2 class="student-section-title">Projects &amp; Internships Given to College</h2>
          <p class="company-section-sub">Assign projects or internships to a college; track which student the college assigns and their live progress.</p>
        </div>
        <button type="button" class="btn-minimal-action primary" id="btn-give-opportunity">
          + Give Project / Internship to College
        </button>
      </div>

      <div class="student-toolbar">
        <div class="student-filter-tabs" role="tablist" aria-label="Filter by type">
          <button type="button" class="filter-tab-btn ${activeTypeFilter === 'all' ? 'active' : ''}" data-company-filter="all">All (${opportunities.length})</button>
          <button type="button" class="filter-tab-btn ${activeTypeFilter === 'internship' ? 'active' : ''}" data-company-filter="internship">Internships (${internshipCount})</button>
          <button type="button" class="filter-tab-btn ${activeTypeFilter === 'project' ? 'active' : ''}" data-company-filter="project">Projects (${projectCount})</button>
        </div>
        <div class="student-search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="search" id="company-search-input" class="student-search-input" placeholder="Search projects, colleges, or students..." value="${escapeHtml(searchQuery)}" aria-label="Search projects, colleges, or students">
        </div>
      </div>

      <div class="company-opps-grid">
        ${filteredOpps.length ? filteredOpps.map(opp => `
          <article class="company-opp-card">
            <div class="company-opp-top">
              <span class="company-type-pill ${opp.type === 'Internship' ? 'type-internship' : 'type-project'}">${escapeHtml(opp.type)}</span>
              <span class="company-status-pill ${opp.status === 'Completed' ? 'status-done' : 'status-active'}">${escapeHtml(opp.stage || opp.status)}</span>
            </div>
            <h3 class="company-opp-title">${escapeHtml(opp.title)}</h3>
            <p class="company-opp-desc">${escapeHtml(opp.description)}</p>
            <div class="company-opp-meta">
              <span><strong>College:</strong> ${escapeHtml(opp.college || 'Edunova Partner Institution')}</span>
              <span><strong>Student:</strong> ${opp.student ? escapeHtml(opp.student) : 'Pending College Assignment'}</span>
              <span><strong>Duration:</strong> ${escapeHtml(opp.duration)}</span>
            </div>
            <div class="company-opp-progress">
              <div class="company-progress-label">
                <span>Activity Progress</span>
                <span>${opp.progress}%</span>
              </div>
              <div class="company-progress-track">
                <div class="company-progress-fill" style="width: ${opp.progress}%"></div>
              </div>
            </div>
            <div class="company-opp-actions">
              <button type="button" class="btn-minimal-action" data-view-opp-activity="${escapeHtml(opp.id)}">Look at Activity</button>
              <button type="button" class="btn-minimal-action" data-toggle-opp-status="${escapeHtml(opp.id)}">
                ${opp.status === 'Completed' ? 'Reopen' : 'Mark Completed'}
              </button>
              <button type="button" class="btn-minimal-action danger" data-remove-opp="${escapeHtml(opp.id)}" aria-label="Remove ${escapeHtml(opp.title)}">Remove</button>
            </div>
          </article>
        `).join('') : `
          <div class="company-empty-state">
            <p>No internships or projects match your current filter. Click <strong>+ Give Internship / Project</strong> to assign one to a student.</p>
          </div>
        `}
      </div>
    </section>

    <!-- 3. LOOK AT STUDENT ACTIVITY -->
    <section class="company-activity-section" aria-label="Student Activity">
      <div class="company-section-bar">
        <div>
          <h2 class="student-section-title">Student Activity</h2>
          <p class="company-section-sub">Live updates and submissions from students on your internships and projects.</p>
        </div>
        <div class="student-filter-tabs" role="tablist" aria-label="Filter student activity">
          <button type="button" class="filter-tab-btn ${activityFilter === 'all' ? 'active' : ''}" data-activity-filter="all">All Activity</button>
          <button type="button" class="filter-tab-btn ${activityFilter === 'internship' ? 'active' : ''}" data-activity-filter="internship">Internships</button>
          <button type="button" class="filter-tab-btn ${activityFilter === 'project' ? 'active' : ''}" data-activity-filter="project">Projects</button>
        </div>
      </div>

      <div class="company-activity-list">
        ${filteredActivities.length ? filteredActivities.map(act => `
          <article class="company-activity-row">
            <div class="company-activity-main">
              <div class="company-activity-top">
                <span class="company-activity-student">${escapeHtml(act.student)}</span>
                <span class="company-type-pill ${act.type === 'Internship' ? 'type-internship' : 'type-project'}">${escapeHtml(act.type)}</span>
                <span class="company-activity-time">${escapeHtml(act.time)}</span>
              </div>
              <div class="company-activity-action">${escapeHtml(act.action)}</div>
              <div class="company-activity-opp">On: ${escapeHtml(act.title)}</div>
            </div>
            <div class="company-activity-right">
              <span class="company-activity-pct">${act.progress}%</span>
              <button type="button" class="btn-minimal-action" data-inspect-activity="${escapeHtml(act.id)}">Inspect</button>
            </div>
          </article>
        `).join('') : `
          <div class="company-empty-state">
            <p>No student activity recorded for this filter yet.</p>
          </div>
        `}
      </div>
    </section>
  `;

  // Wire up interactive controls
  const giveBtn = container.querySelector('#btn-give-opportunity');
  if (giveBtn) {
    giveBtn.addEventListener('click', openCompanyOfferModal);
  }

  container.querySelectorAll('[data-company-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      COMPANY_DATA.activeTypeFilter = btn.getAttribute('data-company-filter');
      savePersistedCompanyData();
      renderCompanyDashboard();
    });
  });

  container.querySelectorAll('[data-activity-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      COMPANY_DATA.activityFilter = btn.getAttribute('data-activity-filter');
      savePersistedCompanyData();
      renderCompanyDashboard();
    });
  });

  const searchInput = container.querySelector('#company-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      COMPANY_DATA.searchQuery = e.target.value;
      savePersistedCompanyData();
      renderCompanyDashboard();
      const restored = document.getElementById('company-search-input');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    });
  }

  container.querySelectorAll('[data-toggle-opp-status]').forEach(btn => {
    btn.addEventListener('click', () => {
      const oppId = btn.getAttribute('data-toggle-opp-status');
      const opp = COMPANY_DATA.opportunities.find(o => o.id === oppId);
      if (!opp) return;
      opp.status = opp.status === 'Completed' ? 'Active' : 'Completed';
      if (opp.status === 'Completed') {
        opp.progress = 100;
      }
      COMPANY_DATA.activities.unshift({
        id: `act-${Date.now()}`,
        opportunityId: opp.id,
        student: opp.student,
        type: opp.type,
        title: opp.title,
        action: opp.status === 'Completed'
          ? `Marked ${opp.type.toLowerCase()} as Completed`
          : `Reopened ${opp.type.toLowerCase()} for continued activity`,
        progress: opp.progress,
        time: 'Just now',
        details: `Status updated by company portal for ${opp.student}.`
      });
      savePersistedCompanyData();
      renderCompanyDashboard();
    });
  });

  container.querySelectorAll('[data-remove-opp]').forEach(btn => {
    btn.addEventListener('click', () => {
      const oppId = btn.getAttribute('data-remove-opp');
      COMPANY_DATA.opportunities = COMPANY_DATA.opportunities.filter(o => o.id !== oppId);
      COMPANY_DATA.activities = COMPANY_DATA.activities.filter(a => a.opportunityId !== oppId);
      savePersistedCompanyData();
      renderCompanyDashboard();
    });
  });

  container.querySelectorAll('[data-view-opp-activity]').forEach(btn => {
    btn.addEventListener('click', () => {
      const oppId = btn.getAttribute('data-view-opp-activity');
      openCompanyOpportunityActivityModal(oppId);
    });
  });

  container.querySelectorAll('[data-inspect-activity]').forEach(btn => {
    btn.addEventListener('click', () => {
      const actId = btn.getAttribute('data-inspect-activity');
      const act = COMPANY_DATA.activities.find(a => a.id === actId);
      if (act) {
        openCompanyOpportunityActivityModal(act.opportunityId, actId);
      }
    });
  });
}

/**
 * Opens modal to give a new internship or project to a student
 */
function openCompanyOfferModal() {
  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  function closeModal() {
    backdrop.remove();
  }

  backdrop.innerHTML = `
    <div class="student-modal" role="dialog" aria-modal="true" aria-labelledby="company-offer-modal-title">
      <div class="student-modal-header">
        <div>
          <span class="quiz-course-tag">COMPANY PORTAL · ASSIGN TO COLLEGE</span>
          <h3 class="student-modal-title" id="company-offer-modal-title">Give Project or Internship to College</h3>
        </div>
        <button type="button" class="modal-close-btn" aria-label="Close modal">✕</button>
      </div>
      <form id="company-offer-form" class="student-modal-body">
        <div class="college-form-grid">
          <div class="college-form-row-2">
            <div class="college-form-field">
              <label for="opp-type">Type</label>
              <select id="opp-type" class="college-form-input" required>
                <option value="Project">Project</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div class="college-form-field">
              <label for="opp-duration">Duration</label>
              <input type="text" id="opp-duration" class="college-form-input" placeholder="e.g. 8 Weeks · Remote" value="8 Weeks · Remote" required>
            </div>
          </div>
          <div class="college-form-field">
            <label for="opp-title">Project / Internship Title</label>
            <input type="text" id="opp-title" class="college-form-input" placeholder="e.g. Full-Stack Analytics Dashboard Project" required>
          </div>
          <div class="college-form-field">
            <label for="opp-college">Assign to College</label>
            <input type="text" id="opp-college" class="college-form-input" value="Edunova Partner Institution" placeholder="Enter partner college name" required>
          </div>
          <div class="college-form-field">
            <label for="opp-desc">Scope &amp; Deliverables</label>
            <textarea id="opp-desc" class="college-form-input" rows="3" placeholder="Describe what the college &amp; student will build or work on..." required></textarea>
          </div>
        </div>
        <div class="quiz-modal-footer">
          <span class="quiz-progress-label">College will assign this to a student in the College Portal</span>
          <button type="submit" class="btn-minimal-action primary">Send to College</button>
        </div>
      </form>
    </div>
  `;

  backdrop.querySelector('.modal-close-btn').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  backdrop.querySelector('#company-offer-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const type = backdrop.querySelector('#opp-type').value;
    const duration = backdrop.querySelector('#opp-duration').value.trim();
    const title = backdrop.querySelector('#opp-title').value.trim();
    const college = backdrop.querySelector('#opp-college').value.trim();
    const description = backdrop.querySelector('#opp-desc').value.trim();

    if (!title || !college || !description) return;

    const newOppId = `opp-${Date.now()}`;
    COMPANY_DATA.opportunities.unshift({
      id: newOppId,
      type,
      title,
      college,
      student: '',
      studentEmail: '',
      assignedByCollege: false,
      stage: 'Assigned to College',
      duration: duration || 'Flexible',
      description,
      status: 'Active',
      progress: 0,
      createdAt: 'Just now'
    });

    COMPANY_DATA.activities.unshift({
      id: `act-${Date.now()}`,
      opportunityId: newOppId,
      student: college,
      type,
      title,
      action: `Company sent ${type.toLowerCase()} to ${college} (awaiting student assignment)`,
      progress: 0,
      time: 'Just now',
      details: description
    });

    savePersistedCompanyData();
    closeModal();
    renderCompanyDashboard();
  });

  document.body.appendChild(backdrop);
}

/**
 * Opens modal to look at a student's activity for a specific internship or project
 */
function openCompanyOpportunityActivityModal(oppId, highlightActId) {
  const opp = COMPANY_DATA.opportunities.find(o => o.id === oppId);
  const relatedActivities = COMPANY_DATA.activities.filter(a => a.opportunityId === oppId);
  if (!opp && !relatedActivities.length) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  function closeModal() {
    backdrop.remove();
  }

  backdrop.innerHTML = `
    <div class="student-modal" role="dialog" aria-modal="true" aria-labelledby="activity-modal-title">
      <div class="student-modal-header">
        <div>
          <span class="quiz-course-tag">${escapeHtml(opp ? opp.type.toUpperCase() : 'ACTIVITY')} · STUDENT ACTIVITY</span>
          <h3 class="student-modal-title" id="activity-modal-title">${escapeHtml(opp ? opp.title : relatedActivities[0].title)}</h3>
        </div>
        <button type="button" class="modal-close-btn" aria-label="Close modal">✕</button>
      </div>
      <div class="student-modal-body">
        ${opp ? `
          <div class="company-activity-summary">
            <div><strong>Student:</strong> ${escapeHtml(opp.student)}</div>
            <div><strong>Status:</strong> ${escapeHtml(opp.status)} (${opp.progress}%)</div>
            <div><strong>Duration:</strong> ${escapeHtml(opp.duration)}</div>
          </div>
        ` : ''}
        <div class="company-modal-activity-list">
          ${relatedActivities.length ? relatedActivities.map(act => `
            <div class="company-modal-activity-item ${act.id === highlightActId ? 'highlighted' : ''}">
              <div class="company-activity-top">
                <span class="company-activity-student">${escapeHtml(act.action)}</span>
                <span class="company-activity-time">${escapeHtml(act.time)}</span>
              </div>
              <p class="company-modal-activity-detail">${escapeHtml(act.details)}</p>
            </div>
          `).join('') : '<p class="company-modal-activity-detail">No activity logged yet for this assignment.</p>'}
        </div>
      </div>
      <div class="quiz-modal-footer">
        <span class="quiz-progress-label">Read-only view of student activity</span>
        <button type="button" class="btn-minimal-action primary" id="btn-close-activity-modal">Close</button>
      </div>
    </div>
  `;

  backdrop.querySelector('.modal-close-btn').addEventListener('click', closeModal);
  backdrop.querySelector('#btn-close-activity-modal').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.body.appendChild(backdrop);
}

/**
 * Renders the minimal student dashboard: My Status, Courses, and Quizzes
 */
function renderStudentDashboard() {
  const container = document.getElementById('student-portal-view');
  if (!container) return;

  const { semester, courses, activeFilter, searchQuery } = STUDENT_DATA;
  const query = searchQuery.trim().toLowerCase();

  const totalCoursePct = courses.length
    ? Math.round(
        courses.reduce((sum, c) => sum + (c.completedModules / c.totalModules) * 100, 0) / courses.length
      )
    : 0;
  const completedCourses = courses.filter(c => c.completedModules >= c.totalModules).length;

  const filteredCourses = courses.filter(c => {
    const isDone = c.completedModules >= c.totalModules;
    if (activeFilter === 'in-progress' && isDone) return false;
    if (activeFilter === 'completed' && !isDone) return false;
    if (query) {
      const hay = `${c.code} ${c.title} ${c.dept} ${c.instructor}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  container.innerHTML = `
    <!-- 1. MY STATUS (Spotlight Banner) -->
    <section class="student-status-section" aria-label="My Status">
      <div class="status-spotlight-wrap">
        <div class="status-spotlight-banner">
          <div class="status-banner-left">
            <span class="status-banner-pill">${semester}</span>
            <div>
              <h1 class="status-banner-headline">Your Learning Status: ${totalCoursePct}% Complete</h1>
              <p class="status-banner-sub">${courses.length ? `${courses.length} active courses in your learning track.` : 'No courses enrolled yet.'}</p>
            </div>
          </div>
          <button type="button" class="status-banner-cta" id="btn-resume-learning">
            View Courses
          </button>
        </div>
      </div>
    </section>

    <!-- 2. COURSES (Filter Tabs + Search + 3-Column Visual Cards) -->
    <section class="student-courses-section" aria-label="My Courses">
      <div class="student-toolbar">
        <div class="student-filter-tabs" role="tablist" aria-label="Filter courses">
          <button type="button" class="filter-tab-btn ${activeFilter === 'all' ? 'active' : ''}" data-filter="all">All (${courses.length})</button>
          <button type="button" class="filter-tab-btn ${activeFilter === 'in-progress' ? 'active' : ''}" data-filter="in-progress">In Progress (${courses.length - completedCourses})</button>
          <button type="button" class="filter-tab-btn ${activeFilter === 'completed' ? 'active' : ''}" data-filter="completed">Completed (${completedCourses})</button>
        </div>
        <div class="student-search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="search" id="student-search-input" class="student-search-input" placeholder="Search courses..." value="${searchQuery.replace(/"/g, '&quot;')}" aria-label="Search courses">
        </div>
      </div>

      <div class="student-section-header">
        <h2 class="student-section-title">Courses</h2>
        <span class="student-section-meta">${filteredCourses.length} Shown</span>
      </div>

      <div class="courses-grid">
        ${filteredCourses.length ? filteredCourses.map(course => {
          const pct = Math.round((course.completedModules / course.totalModules) * 100);
          const isDone = course.completedModules >= course.totalModules;
          return `
            <article class="course-card">
              <div class="course-card-banner ${course.theme}">
                <div class="course-banner-top">
                  <span class="course-code-pill">${course.code}</span>
                  <span class="course-progress-pct">${pct}%</span>
                </div>
                <h3 class="course-banner-headline">${course.title}</h3>
              </div>
              <div class="course-card-body">
                <div class="course-tag-row">
                  <span class="course-dept-label">${course.dept}</span>
                  <span class="course-format-pill">${course.format}</span>
                </div>
                <p class="course-meta">${course.instructor} · ${course.completedModules}/${course.totalModules} modules</p>
                <div class="course-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="course-progress-fill" style="width: ${pct}%"></div>
                </div>
                <div class="course-card-footer">
                  <span class="course-next-lesson">${isDone ? 'Completed' : `Next: ${course.nextLesson}`}</span>
                  <div class="course-btn-group">
                    ${Array.isArray(course.modules) && course.modules.length ? `
                      <button type="button" class="btn-minimal-action primary" data-open-course-id="${course.id}">
                        ${isDone ? 'Review Course' : (course.completedModules > 0 ? 'Continue' : 'Start Course')}
                      </button>
                    ` : `
                      <button type="button" class="btn-minimal-action ${isDone ? '' : 'primary'}" data-course-id="${course.id}" ${isDone ? 'disabled' : ''}>
                        ${isDone ? 'Done' : 'Complete'}
                      </button>
                    `}
                  </div>
                </div>
              </div>
            </article>
          `;
        }).join('') : `<p class="course-meta">${courses.length ? 'No courses match your filter.' : 'No courses enrolled yet.'}</p>`}
      </div>
    </section>

    <!-- 3. ASSIGNED PROJECTS & INTERNSHIPS (FROM COLLEGE / COMPANY) -->
    <section class="student-courses-section" aria-label="Assigned Projects and Internships">
      ${(() => {
        const currentEmail = (sessionStorage.getItem('edunova_email') || '').trim().toLowerCase();
        const currentName = (sessionStorage.getItem('edunova_name') || ROLE_DATA.student.userName || 'Student').trim().toLowerCase();
        const assignedOpps = (COMPANY_DATA.opportunities || []).filter((opp) => {
          if (!opp.student) return false;
          if (!currentEmail) return true;
          const oppEmail = (opp.studentEmail || '').trim().toLowerCase();
          const oppStudent = (opp.student || '').trim().toLowerCase();
          return (oppEmail && oppEmail === currentEmail) || oppStudent === currentName || oppStudent === 'student';
        });
        return `
          <div class="student-section-header">
            <h2 class="student-section-title">Assigned Projects &amp; Internships</h2>
            <span class="student-section-meta">${assignedOpps.length} Assigned</span>
          </div>
          <div class="company-opps-grid">
            ${assignedOpps.length ? assignedOpps.map(opp => `
              <article class="company-opp-card">
                <div class="company-opp-top">
                  <span class="company-type-pill ${opp.type === 'Internship' ? 'type-internship' : 'type-project'}">${escapeHtml(opp.type)}</span>
                  <span class="company-status-pill ${opp.status === 'Completed' ? 'status-done' : 'status-active'}">${escapeHtml(opp.stage || opp.status)}</span>
                </div>
                <h3 class="company-opp-title">${escapeHtml(opp.title)}</h3>
                <p class="company-opp-desc">${escapeHtml(opp.description)}</p>
                <div class="company-opp-meta">
                  <span><strong>Assigned via:</strong> ${escapeHtml(opp.college || 'Edunova Partner Institution')}</span>
                  <span><strong>Duration:</strong> ${escapeHtml(opp.duration)}</span>
                </div>
                <div class="company-opp-progress">
                  <div class="company-progress-label">
                    <span>Your Progress</span>
                    <span>${opp.progress || 0}%</span>
                  </div>
                  <div class="company-progress-track">
                    <div class="company-progress-fill" style="width: ${opp.progress || 0}%"></div>
                  </div>
                </div>
                <div class="company-opp-actions">
                  <button type="button" class="btn-minimal-action primary" data-student-update-opp="${escapeHtml(opp.id)}">
                    ${opp.status === 'Completed' ? 'Update Submission' : 'Update Progress'}
                  </button>
                  <button type="button" class="btn-minimal-action" data-student-view-opp="${escapeHtml(opp.id)}">
                    View Activity
                  </button>
                </div>
              </article>
            `).join('') : `
              <div class="company-empty-state">
                <p>No projects or internships assigned yet. Once a company sends a project to your college and your college assigns it to you, it will appear here.</p>
              </div>
            `}
          </div>
        `;
      })()}
    </section>
  `;

  const resumeBtn = document.getElementById('btn-resume-learning');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
      container.querySelector('.student-courses-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  container.querySelectorAll('[data-filter]').forEach(tab => {
    tab.addEventListener('click', () => {
      STUDENT_DATA.activeFilter = tab.getAttribute('data-filter');
      renderStudentDashboard();
    });
  });

  const searchInput = document.getElementById('student-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      STUDENT_DATA.searchQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderStudentDashboard();
      const refreshed = document.getElementById('student-search-input');
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    });
  }

  container.querySelectorAll('[data-open-course-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      openCoursePlayerModal(btn.getAttribute('data-open-course-id'));
    });
  });

  container.querySelectorAll('[data-course-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      advanceCourseModule(btn.getAttribute('data-course-id'));
    });
  });

  container.querySelectorAll('[data-quiz-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      openQuizModal(btn.getAttribute('data-quiz-id'));
    });
  });

  container.querySelectorAll('[data-student-update-opp]').forEach(btn => {
    btn.addEventListener('click', () => {
      openStudentProjectUpdateModal(btn.getAttribute('data-student-update-opp'));
    });
  });

  container.querySelectorAll('[data-student-view-opp]').forEach(btn => {
    btn.addEventListener('click', () => {
      openCompanyOpportunityActivityModal(btn.getAttribute('data-student-view-opp'));
    });
  });

  container.querySelectorAll('[data-video-id]').forEach(el => {
    el.addEventListener('click', () => {
      openVideoModal(el.getAttribute('data-video-id'));
    });
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openVideoModal(el.getAttribute('data-video-id'));
        }
      });
    }
  });

  if (window.EdunovaAI && typeof window.EdunovaAI.mount === 'function') {
    window.EdunovaAI.mount();
  }
}

/**
 * Advances a course's completed module count by 1 and refreshes the view
 */
function advanceCourseModule(courseId) {
  const course = STUDENT_DATA.courses.find(c => c.id === courseId);
  if (!course || course.completedModules >= course.totalModules) return;
  course.completedModules += 1;
  savePersistedCourses();
  renderStudentDashboard();
}

let ytApiPromise = null;

/**
 * Loads the YouTube IFrame Player API once so video completion can be tracked on-page
 */
function ensureYouTubeAPI() {
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      resolve(window.YT);
    };

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.onerror = () => reject(new Error('Failed to load YouTube Player API'));
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

/**
 * Opens an interactive sequential course player modal:
 * - Plays YouTube videos directly inside the webpage (no redirect)
 * - Unlocks the 10-question quiz only after the video finishes completely
 * - Requires >= 70% on the quiz to unlock the next video; otherwise requires re-watching
 */
function openCoursePlayerModal(courseId) {
  const course = STUDENT_DATA.courses.find(c => c.id === courseId);
  if (!course || !Array.isArray(course.modules) || !course.modules.length) return;

  const isModuleUnlocked = (idx) => idx === 0 || course.modules[idx - 1].quizPassed === true;
  let activeModuleIdx = course.modules.findIndex((m, idx) => isModuleUnlocked(idx) && !m.quizPassed);
  if (activeModuleIdx === -1) activeModuleIdx = course.modules.length - 1;

  let mode = 'video'; // 'video' | 'quiz' | 'result'
  let quizQuestionIdx = 0;
  let quizAnswers = [];
  let lastQuizResult = null;

  let ytPlayer = null;
  let progressTimer = null;
  let canvasInterval = null;
  let canvasCurrentTime = 0;
  let canvasPlaying = false;
  const CANVAS_DURATION = 24;
  let maxWatchedTime = 0;
  let voiceoverEnabled = true;
  let lastSpokenPart = -1;

  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  function stopVoiceover() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    lastSpokenPart = -1;
  }

  function speakLessonPart(mod, partIdx) {
    if (!voiceoverEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    let script = '';
    if (Array.isArray(mod.narrationParts) && mod.narrationParts[partIdx]) {
      script = mod.narrationParts[partIdx];
    } else if (partIdx === 0) {
      script = `Welcome to ${mod.title}. In this lesson, you will learn: ${(mod.learningObjectives || []).join('. ')}.`;
    } else if (partIdx === 1) {
      script = `Let us walk through the core concepts: ${(mod.topicBreakdown || []).map(t => t.topic).join('. ')}.`;
    } else if (partIdx === 2) {
      script = `Now let us look at the practical demonstration for ${mod.title}. Review the practical code pattern on screen and see how each piece works together.`;
    } else {
      script = `Let us recap the key takeaways. ${(mod.keyTakeaways || []).join('. ')}. Your practice assignment is: ${mod.assignment || ''}. When the video ends, take the 10-question quiz and score at least 70 percent to unlock the next lesson.`;
    }

    const utterance = new SpeechSynthesisUtterance(script);
    utterance.lang = 'en-US';
    utterance.rate = 0.98;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  }

  function cleanupPlayer() {
    stopVoiceover();
    if (progressTimer) {
      clearInterval(progressTimer);
      progressTimer = null;
    }
    if (canvasInterval) {
      clearInterval(canvasInterval);
      canvasInterval = null;
    }
    canvasPlaying = false;
    const html5El = backdrop.querySelector('#course-html5-player');
    if (html5El) {
      html5El.pause();
      html5El.removeAttribute('src');
    }
    if (ytPlayer && typeof ytPlayer.destroy === 'function') {
      try {
        ytPlayer.destroy();
      } catch (e) {
        // Ignore teardown errors
      }
      ytPlayer = null;
    }
  }

  function closeModal() {
    cleanupPlayer();
    document.removeEventListener('keydown', onKeyDown);
    backdrop.remove();
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') closeModal();
  }
  document.addEventListener('keydown', onKeyDown);

  function syncCourseProgress() {
    const passedCount = course.modules.filter(m => m.quizPassed).length;
    course.completedModules = passedCount;
    const nextPending = course.modules.find(m => !m.quizPassed);
    course.nextLesson = nextPending ? nextPending.title : 'All modules completed';
    savePersistedCourses();
    renderStudentDashboard();
  }

  function renderModuleListHtml() {
    let lastModuleGroup = '';
    return `
      <div class="course-module-stepper" role="tablist" aria-label="Course Lessons">
        ${course.modules.map((m, idx) => {
          const unlocked = isModuleUnlocked(idx);
          const isActive = idx === activeModuleIdx;
          const statusText = m.quizPassed
            ? `Passed (${m.bestScore}%)`
            : unlocked
              ? (m.videoCompleted ? 'Quiz Ready' : (m.duration || 'Watch'))
              : 'Locked';
          const groupHeader = m.moduleName && m.moduleName !== lastModuleGroup
            ? `<div class="course-module-group-label">${m.moduleName}</div>`
            : '';
          if (m.moduleName) lastModuleGroup = m.moduleName;
          return `
            ${groupHeader}
            <button
              type="button"
              class="course-module-step ${isActive ? 'active' : ''} ${m.quizPassed ? 'passed' : ''} ${unlocked ? '' : 'locked'}"
              data-module-idx="${idx}"
              ${unlocked ? '' : 'disabled'}
            >
              <span class="module-step-title">${m.title}</span>
              <span class="module-step-status">${unlocked ? '' : '🔒 '}${statusText}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function mountHtml5Player(mod) {
    const videoEl = backdrop.querySelector('#course-html5-player');
    const statusEl = backdrop.querySelector('#course-video-gate-msg');
    const quizBtn = backdrop.querySelector('[data-start-module-quiz]');
    if (!videoEl) return;

    maxWatchedTime = 0;

    videoEl.addEventListener('timeupdate', () => {
      if (!videoEl.seeking && videoEl.currentTime > maxWatchedTime) {
        maxWatchedTime = videoEl.currentTime;
      }
      if (!videoEl.paused && videoEl.duration > 0) {
        const partIdx = Math.min(3, Math.floor((videoEl.currentTime / videoEl.duration) * 4));
        if (partIdx !== lastSpokenPart) {
          lastSpokenPart = partIdx;
          speakLessonPart(mod, partIdx);
        }
      }
    });

    videoEl.addEventListener('play', () => {
      if (!voiceoverEnabled || !('speechSynthesis' in window)) return;
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      } else if (lastSpokenPart === -1) {
        const partIdx = videoEl.duration > 0
          ? Math.min(3, Math.floor((videoEl.currentTime / videoEl.duration) * 4))
          : 0;
        lastSpokenPart = partIdx;
        speakLessonPart(mod, partIdx);
      }
    });

    videoEl.addEventListener('pause', () => {
      if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
      }
    });

    videoEl.addEventListener('seeking', () => {
      if (!mod.videoCompleted && videoEl.currentTime > maxWatchedTime + 1.5) {
        videoEl.currentTime = maxWatchedTime;
      }
    });

    videoEl.addEventListener('ended', () => {
      stopVoiceover();
      mod.videoCompleted = true;
      savePersistedCourses();
      if (statusEl) {
        statusEl.textContent = 'Video completed! You can now take the 10-question quiz (70% required to unlock the next video).';
        statusEl.classList.add('ready');
      }
      if (quizBtn) {
        quizBtn.disabled = false;
      }
    });

    videoEl.addEventListener('error', () => {
      const errCode = videoEl.error ? videoEl.error.code : 'unknown';
      if (statusEl) {
        statusEl.textContent = `Video playback error (code ${errCode}) loading ${mod.videoUrl}.`;
      }
    });

    videoEl.play().catch(() => {
      // Autoplay may be blocked by browser policy; user can click play
    });
  }

  function mountYouTubePlayer(mod) {
    const hostEl = backdrop.querySelector('#yt-course-player');
    const statusEl = backdrop.querySelector('#course-video-gate-msg');
    const quizBtn = backdrop.querySelector('[data-start-module-quiz]');
    if (!hostEl) return;

    maxWatchedTime = 0;

    ensureYouTubeAPI()
      .then((YT) => {
        if (!document.body.contains(backdrop) || mode !== 'video') return;

        ytPlayer = new YT.Player(hostEl, {
          events: {
            onReady: () => {
              progressTimer = setInterval(() => {
                if (!ytPlayer || typeof ytPlayer.getCurrentTime !== 'function') return;
                const state = ytPlayer.getPlayerState();
                if (state === YT.PlayerState.PLAYING) {
                  const cur = ytPlayer.getCurrentTime();
                  if (!mod.videoCompleted && cur > maxWatchedTime + 4) {
                    ytPlayer.seekTo(maxWatchedTime, true);
                  } else if (cur > maxWatchedTime) {
                    maxWatchedTime = cur;
                  }
                }
              }, 1000);
            },
            onStateChange: (event) => {
              if (event.data === YT.PlayerState.ENDED) {
                mod.videoCompleted = true;
                savePersistedCourses();
                if (statusEl) {
                  statusEl.textContent = 'Video completed! You can now take the 10-question quiz (70% required to unlock the next video).';
                  statusEl.classList.add('ready');
                }
                if (quizBtn) {
                  quizBtn.disabled = false;
                }
              }
            },
            onError: (event) => {
              if (statusEl) {
                statusEl.textContent = window.location.protocol === 'file:'
                  ? `YouTube player error (${event.data}): Open the site via a local server (http://localhost) instead of file:// so YouTube embeds can play.`
                  : `YouTube player error (${event.data}): This video could not be played in the embed.`;
              }
            }
          }
        });
      })
      .catch(() => {
        if (statusEl) {
          statusEl.textContent = 'Unable to load the embedded YouTube player. Please check your internet connection.';
        }
      });
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = String(text || '').split(/\s+/);
    let line = '';
    let lineCount = 0;
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        ctx.fillText(line, x, y);
        y += lineHeight;
        lineCount += 1;
        line = words[i];
        if (maxLines && lineCount >= maxLines) return y;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, y);
      y += lineHeight;
    }
    return y;
  }

  function drawCanvasSlide(canvas, mod, currentTime) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const partIdx = Math.min(3, Math.floor((currentTime / CANVAS_DURATION) * 4));

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0b1912');
    bg.addColorStop(1, '#12291e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle accent bar
    ctx.fillStyle = '#10b981';
    ctx.fillRect(0, 0, w, 6);

    // Top metadata pill
    ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
    ctx.fillRect(48, 34, 864, 40);
    ctx.fillStyle = '#6ee7b7';
    ctx.font = '600 15px monospace';
    ctx.fillText(`${(mod.moduleName || 'COURSE LESSON').toUpperCase()}  ·  PART ${partIdx + 1} OF 4`, 64, 59);

    // Lesson title
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 28px sans-serif';
    let cursorY = wrapCanvasText(ctx, mod.title, 48, 118, 864, 36, 2);

    cursorY += 16;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(48, cursorY);
    ctx.lineTo(912, cursorY);
    ctx.stroke();
    cursorY += 36;

    const sectionTitles = [
      'LEARNING OBJECTIVES',
      'TOPIC BREAKDOWN',
      'PRACTICAL CODE DEMONSTRATION',
      'KEY TAKEAWAYS & PRACTICE ASSIGNMENT'
    ];

    ctx.fillStyle = '#34d399';
    ctx.font = '700 16px monospace';
    ctx.fillText(sectionTitles[partIdx], 48, cursorY);
    cursorY += 34;

    if (partIdx === 0) {
      ctx.fillStyle = '#e5e7eb';
      ctx.font = '400 21px sans-serif';
      (mod.learningObjectives || []).slice(0, 3).forEach((obj) => {
        ctx.fillStyle = '#10b981';
        ctx.fillText('•', 48, cursorY);
        ctx.fillStyle = '#f3f4f6';
        cursorY = wrapCanvasText(ctx, obj, 74, cursorY, 830, 30, 2) + 14;
      });
    } else if (partIdx === 1) {
      (mod.topicBreakdown || []).slice(0, 4).forEach((item) => {
        ctx.fillStyle = '#6ee7b7';
        ctx.font = '600 17px monospace';
        ctx.fillText(item.time || '', 48, cursorY);
        ctx.fillStyle = '#f3f4f6';
        ctx.font = '400 20px sans-serif';
        cursorY = wrapCanvasText(ctx, item.topic || '', 215, cursorY, 695, 28, 2) + 14;
      });
    } else if (partIdx === 2) {
      ctx.fillStyle = '#07100c';
      ctx.fillRect(48, cursorY - 12, 864, 210);
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
      ctx.strokeRect(48, cursorY - 12, 864, 210);
      ctx.fillStyle = '#a7f3d0';
      ctx.font = '500 18px monospace';
      const codeLines = String(mod.practicalDemo || '// Practical demonstration').split('\n').slice(0, 6);
      let codeY = cursorY + 22;
      codeLines.forEach((line) => {
        ctx.fillText(line.slice(0, 76), 68, codeY);
        codeY += 30;
      });
    } else {
      ctx.font = '400 19px sans-serif';
      (mod.keyTakeaways || []).slice(0, 2).forEach((tk) => {
        ctx.fillStyle = '#10b981';
        ctx.fillText('✓', 48, cursorY);
        ctx.fillStyle = '#f3f4f6';
        cursorY = wrapCanvasText(ctx, tk, 76, cursorY, 832, 27, 2) + 12;
      });
      if (mod.assignment) {
        cursorY += 8;
        ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
        ctx.fillRect(48, cursorY - 18, 864, 86);
        ctx.fillStyle = '#6ee7b7';
        ctx.font = '700 15px monospace';
        ctx.fillText('PRACTICE ASSIGNMENT', 64, cursorY + 4);
        ctx.fillStyle = '#ffffff';
        ctx.font = '400 17px sans-serif';
        wrapCanvasText(ctx, mod.assignment, 64, cursorY + 30, 830, 24, 2);
      }
    }
  }

  function mountInteractiveCanvasPlayer(mod) {
    const canvas = backdrop.querySelector('#course-canvas-player');
    const toggleBtn = backdrop.querySelector('[data-canvas-toggle]');
    const progressTrack = backdrop.querySelector('[data-canvas-progress]');
    const progressFill = backdrop.querySelector('[data-canvas-progress-fill]');
    const timeLabel = backdrop.querySelector('[data-canvas-time]');
    const statusEl = backdrop.querySelector('#course-video-gate-msg');
    const quizBtn = backdrop.querySelector('[data-start-module-quiz]');
    if (!canvas) return;

    canvasCurrentTime = 0;
    maxWatchedTime = 0;
    canvasPlaying = true;
    lastSpokenPart = -1;

    const formatSec = (s) => {
      const whole = Math.max(0, Math.floor(s));
      const m = Math.floor(whole / 60);
      const sec = whole % 60;
      return `${m}:${String(sec).padStart(2, '0')}`;
    };

    const syncUI = () => {
      drawCanvasSlide(canvas, mod, canvasCurrentTime);
      const pct = Math.min(100, (canvasCurrentTime / CANVAS_DURATION) * 100);
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (timeLabel) timeLabel.textContent = `${formatSec(canvasCurrentTime)} / ${formatSec(CANVAS_DURATION)}`;
      if (toggleBtn) toggleBtn.textContent = canvasPlaying ? 'Pause' : 'Play';
    };

    const startPlayback = () => {
      if (canvasInterval) clearInterval(canvasInterval);
      canvasPlaying = true;
      const partIdx = Math.min(3, Math.floor((canvasCurrentTime / CANVAS_DURATION) * 4));
      if (partIdx !== lastSpokenPart) {
        lastSpokenPart = partIdx;
        speakLessonPart(mod, partIdx);
      } else if (voiceoverEnabled && 'speechSynthesis' in window && window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      syncUI();

      canvasInterval = setInterval(() => {
        if (!canvasPlaying) return;
        canvasCurrentTime = Math.min(CANVAS_DURATION, canvasCurrentTime + 0.25);
        if (canvasCurrentTime > maxWatchedTime) {
          maxWatchedTime = canvasCurrentTime;
        }
        const nextPart = Math.min(3, Math.floor((canvasCurrentTime / CANVAS_DURATION) * 4));
        if (nextPart !== lastSpokenPart && canvasCurrentTime < CANVAS_DURATION) {
          lastSpokenPart = nextPart;
          speakLessonPart(mod, nextPart);
        }
        syncUI();

        if (canvasCurrentTime >= CANVAS_DURATION) {
          clearInterval(canvasInterval);
          canvasInterval = null;
          canvasPlaying = false;
          stopVoiceover();
          mod.videoCompleted = true;
          savePersistedCourses();
          syncUI();
          if (statusEl) {
            statusEl.textContent = 'Video completed! You can now take the 10-question quiz (70% required to unlock the next video).';
            statusEl.classList.add('ready');
          }
          if (quizBtn) {
            quizBtn.disabled = false;
          }
        }
      }, 250);
    };

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (canvasPlaying) {
          canvasPlaying = false;
          if (canvasInterval) {
            clearInterval(canvasInterval);
            canvasInterval = null;
          }
          if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
            window.speechSynthesis.pause();
          }
          syncUI();
        } else {
          if (canvasCurrentTime >= CANVAS_DURATION) {
            canvasCurrentTime = 0;
            lastSpokenPart = -1;
          }
          startPlayback();
        }
      });
    }

    if (progressTrack) {
      progressTrack.addEventListener('click', (e) => {
        const rect = progressTrack.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const target = ratio * CANVAS_DURATION;
        canvasCurrentTime = mod.videoCompleted ? target : Math.min(target, maxWatchedTime);
        lastSpokenPart = -1;
        syncUI();
      });
    }

    startPlayback();
  }

  function render() {
    cleanupPlayer();
    const mod = course.modules[activeModuleIdx];
    const passedCount = course.modules.filter(m => m.quizPassed).length;

    if (mode === 'video') {
      backdrop.innerHTML = `
        <div class="student-modal wide" role="dialog" aria-modal="true" aria-label="${course.title}">
          <div class="student-modal-header">
            <div>
              <span class="video-stage-badge">${course.code} · ${passedCount}/${course.totalModules} Modules Passed</span>
              <h3 class="student-modal-title">${course.title} — ${mod.title}</h3>
            </div>
            <button type="button" class="student-modal-close" aria-label="Close course player">&times;</button>
          </div>
          <div class="student-modal-body">
            ${renderModuleListHtml()}
            <div class="video-player-stage">
              ${mod.videoUrl ? `
                <video id="course-html5-player" class="video-player-el" src="${mod.videoUrl}" controls autoplay muted playsinline preload="auto">
                  <source src="${mod.videoUrl}" type="video/webm">
                  Your browser does not support HTML5 video playback.
                </video>
              ` : mod.youtubeId ? `
                <iframe
                  id="yt-course-player"
                  class="video-player-el"
                  src="https://www.youtube.com/embed/${mod.youtubeId}?enablejsapi=1&rel=0&modestbranding=1&playsinline=1${window.location.protocol.startsWith('http') ? `&origin=${encodeURIComponent(window.location.origin)}` : ''}"
                  title="${mod.title}"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe>
              ` : `
                <div class="canvas-player-wrap">
                  <canvas id="course-canvas-player" class="video-player-el" width="960" height="540"></canvas>
                  <div class="canvas-player-controls">
                    <button type="button" class="canvas-play-btn" data-canvas-toggle>Pause</button>
                    <div class="canvas-progress-bar" data-canvas-progress role="slider" aria-label="Lesson progress" tabindex="0">
                      <div class="canvas-progress-fill" data-canvas-progress-fill></div>
                    </div>
                    <span class="canvas-time-label" data-canvas-time>0:00 / 0:24</span>
                  </div>
                </div>
              `}
            </div>
            <p id="course-video-gate-msg" class="course-gate-msg ${mod.videoCompleted ? 'ready' : ''}">
              ${mod.videoCompleted
                ? 'Video completed! Take the 10-question quiz and score at least 70% to unlock the next video.'
                : 'Watch the full video completely (without skipping) to unlock the 10-question quiz.'}
            </p>
            ${mod.learningObjectives ? `
              <details class="lesson-guide-box">
                <summary class="lesson-guide-summary">Lesson Guide: Objectives, Timestamps, Demo &amp; Assignment (${mod.duration || '25:00'})</summary>
                <div class="lesson-guide-content">
                  <div>
                    <strong>Learning Objectives</strong>
                    <ul class="video-takeaways">${mod.learningObjectives.map(o => `<li>${o}</li>`).join('')}</ul>
                  </div>
                  <div>
                    <strong>Topic Breakdown</strong>
                    <ul class="video-takeaways">${(mod.topicBreakdown || []).map(t => `<li><code>${t.time}</code> — ${t.topic}</li>`).join('')}</ul>
                  </div>
                  ${mod.practicalDemo ? `<div><strong>Practical Demonstration</strong><pre class="lesson-demo-code">${mod.practicalDemo}</pre></div>` : ''}
                  ${mod.keyTakeaways ? `<div><strong>Key Takeaways &amp; Recap</strong><ul class="video-takeaways">${mod.keyTakeaways.map(k => `<li>${k}</li>`).join('')}</ul></div>` : ''}
                  ${mod.assignment ? `<div><strong>Practice Assignment:</strong> <span>${mod.assignment}</span></div>` : ''}
                </div>
              </details>
            ` : ''}
          </div>
          <div class="student-modal-footer">
            <button type="button" class="btn-minimal-action" data-course-close>Close</button>
            <button type="button" class="btn-minimal-action" data-ask-ai-tutor>Ask AI Tutor</button>
            ${(mod.videoUrl || !mod.youtubeId) ? `
              <button type="button" class="btn-minimal-action" data-toggle-voiceover>
                ${voiceoverEnabled ? 'Audio: On' : 'Audio: Muted'}
              </button>
            ` : ''}
            <button type="button" class="btn-minimal-action primary" data-start-module-quiz ${mod.videoCompleted ? '' : 'disabled'}>
              Start Quiz (${mod.questions.length} Questions · 70% to Pass)
            </button>
          </div>
        </div>
      `;

      const voiceBtn = backdrop.querySelector('[data-toggle-voiceover]');
      if (voiceBtn) {
        voiceBtn.addEventListener('click', () => {
          voiceoverEnabled = !voiceoverEnabled;
          voiceBtn.textContent = voiceoverEnabled ? 'Audio: On' : 'Audio: Muted';
          if (!voiceoverEnabled) {
            stopVoiceover();
          } else {
            const videoEl = backdrop.querySelector('#course-html5-player');
            const partIdx = videoEl && videoEl.duration > 0
              ? Math.min(3, Math.floor((videoEl.currentTime / videoEl.duration) * 4))
              : Math.min(3, Math.floor((canvasCurrentTime / CANVAS_DURATION) * 4));
            lastSpokenPart = partIdx;
            speakLessonPart(mod, partIdx);
          }
        });
      }

      const askAiBtn = backdrop.querySelector('[data-ask-ai-tutor]');
      if (askAiBtn && window.EdunovaAI && typeof window.EdunovaAI.openWithContext === 'function') {
        askAiBtn.addEventListener('click', () => {
          window.EdunovaAI.openWithContext({
            courseTitle: course.title,
            lessonTitle: mod.title,
            moduleObj: mod
          });
        });
      }

      backdrop.querySelector('[data-start-module-quiz]').addEventListener('click', () => {
        if (!mod.videoCompleted) return;
        mode = 'quiz';
        quizQuestionIdx = 0;
        quizAnswers = new Array(mod.questions.length).fill(null);
        render();
      });

      if (mod.videoUrl) {
        mountHtml5Player(mod);
      } else if (mod.youtubeId) {
        mountYouTubePlayer(mod);
      } else {
        mountInteractiveCanvasPlayer(mod);
      }
    } else if (mode === 'quiz') {
      const qObj = mod.questions[quizQuestionIdx];
      const isLast = quizQuestionIdx === mod.questions.length - 1;
      const selected = quizAnswers[quizQuestionIdx];

      backdrop.innerHTML = `
        <div class="student-modal wide" role="dialog" aria-modal="true" aria-label="${mod.title} Quiz">
          <div class="student-modal-header">
            <div>
              <span class="video-stage-badge">${course.code} · Module Quiz (70% Required)</span>
              <h3 class="student-modal-title">${mod.title}</h3>
            </div>
            <button type="button" class="student-modal-close" aria-label="Close quiz">&times;</button>
          </div>
          <div class="student-modal-body">
            <span class="quiz-q-progress">Question ${quizQuestionIdx + 1} of ${mod.questions.length}</span>
            <p class="quiz-q-text">${qObj.q}</p>
            <div class="quiz-options-list">
              ${qObj.options.map((opt, idx) => `
                <button type="button" class="quiz-option-btn ${selected === idx ? 'selected' : ''}" data-opt-idx="${idx}">
                  ${String.fromCharCode(65 + idx)}. ${opt}
                </button>
              `).join('')}
            </div>
          </div>
          <div class="student-modal-footer">
            <button type="button" class="btn-minimal-action" data-back-to-video>Back to Video</button>
            <button type="button" class="btn-minimal-action primary" data-quiz-next ${selected === null ? 'disabled' : ''}>
              ${isLast ? 'Submit Quiz' : 'Next Question'}
            </button>
          </div>
        </div>
      `;

      backdrop.querySelector('[data-back-to-video]').addEventListener('click', () => {
        mode = 'video';
        render();
      });

      backdrop.querySelectorAll('[data-opt-idx]').forEach(optBtn => {
        optBtn.addEventListener('click', () => {
          quizAnswers[quizQuestionIdx] = Number(optBtn.getAttribute('data-opt-idx'));
          render();
        });
      });

      backdrop.querySelector('[data-quiz-next]').addEventListener('click', () => {
        if (quizAnswers[quizQuestionIdx] === null) return;
        if (isLast) {
          const correct = mod.questions.reduce(
            (acc, q, i) => acc + (quizAnswers[i] === q.answer ? 1 : 0),
            0
          );
          const scorePct = Math.round((correct / mod.questions.length) * 100);
          const passed = scorePct >= 70;

          if (passed) {
            mod.quizPassed = true;
            mod.bestScore = mod.bestScore !== null ? Math.max(mod.bestScore, scorePct) : scorePct;
            syncCourseProgress();
          } else {
            // Must re-watch the video completely before retaking the quiz
            mod.videoCompleted = false;
            savePersistedCourses();
          }

          lastQuizResult = { correct, total: mod.questions.length, scorePct, passed };
          mode = 'result';
          render();
        } else {
          quizQuestionIdx += 1;
          render();
        }
      });
    } else if (mode === 'result') {
      const { correct, total, scorePct, passed } = lastQuizResult;
      const hasNext = activeModuleIdx < course.modules.length - 1;

      backdrop.innerHTML = `
        <div class="student-modal wide" role="dialog" aria-modal="true" aria-label="Quiz Result">
          <div class="student-modal-header">
            <div>
              <span class="video-stage-badge">${course.code} · Quiz Result</span>
              <h3 class="student-modal-title">${mod.title}</h3>
            </div>
            <button type="button" class="student-modal-close" aria-label="Close modal">&times;</button>
          </div>
          <div class="student-modal-body">
            <div class="quiz-result-box">
              <div class="quiz-result-score">${scorePct}%</div>
              <p class="quiz-result-label">
                ${passed
                  ? `Passed! You answered ${correct} of ${total} questions correctly.${hasNext ? ' The next video is now unlocked.' : ' You have completed all modules in this course!'}`
                  : `You scored ${correct} of ${total} (${scorePct}%). You need at least 70% to unlock the next video. Please watch the video again completely.`}
              </p>
            </div>
          </div>
          <div class="student-modal-footer">
            <button type="button" class="btn-minimal-action" data-course-close>Close</button>
            ${passed && hasNext
              ? '<button type="button" class="btn-minimal-action primary" data-next-module>Continue to Next Video &rarr;</button>'
              : !passed
                ? '<button type="button" class="btn-minimal-action primary" data-rewatch-video>Re-watch Video</button>'
                : '<button type="button" class="btn-minimal-action primary" data-course-close>Done</button>'}
          </div>
        </div>
      `;

      const nextBtn = backdrop.querySelector('[data-next-module]');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          activeModuleIdx += 1;
          mode = 'video';
          render();
        });
      }

      const rewatchBtn = backdrop.querySelector('[data-rewatch-video]');
      if (rewatchBtn) {
        rewatchBtn.addEventListener('click', () => {
          mode = 'video';
          render();
        });
      }
    }

    backdrop.querySelectorAll('.student-modal-close, [data-course-close]').forEach(el => {
      el.addEventListener('click', closeModal);
    });

    backdrop.querySelectorAll('[data-module-idx]').forEach(stepBtn => {
      stepBtn.addEventListener('click', () => {
        const idx = Number(stepBtn.getAttribute('data-module-idx'));
        if (!isModuleUnlocked(idx)) return;
        activeModuleIdx = idx;
        mode = 'video';
        render();
      });
    });
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.body.appendChild(backdrop);
  render();
}

/**
 * Opens an interactive minimal quiz modal for the selected quiz
 */
function openQuizModal(quizId) {
  const quiz = STUDENT_DATA.quizzes.find(q => q.id === quizId);
  if (!quiz) return;

  let currentIdx = 0;
  const answers = new Array(quiz.questions.length).fill(null);

  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  function closeModal() {
    backdrop.remove();
  }

  function renderQuestion() {
    const qObj = quiz.questions[currentIdx];
    const isLast = currentIdx === quiz.questions.length - 1;
    const selected = answers[currentIdx];

    backdrop.innerHTML = `
      <div class="student-modal" role="dialog" aria-modal="true" aria-label="${quiz.title}">
        <div class="student-modal-header">
          <h3 class="student-modal-title">${quiz.title}</h3>
          <button type="button" class="student-modal-close" aria-label="Close quiz">&times;</button>
        </div>
        <div class="student-modal-body">
          <span class="quiz-q-progress">Question ${currentIdx + 1} of ${quiz.questions.length}</span>
          <p class="quiz-q-text">${qObj.q}</p>
          <div class="quiz-options-list">
            ${qObj.options.map((opt, idx) => `
              <button type="button" class="quiz-option-btn ${selected === idx ? 'selected' : ''}" data-opt-idx="${idx}">
                ${opt}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="student-modal-footer">
          <button type="button" class="btn-minimal-action" data-quiz-cancel>Cancel</button>
          <button type="button" class="btn-minimal-action primary" data-quiz-next ${selected === null ? 'disabled' : ''}>
            ${isLast ? 'Submit Quiz' : 'Next Question'}
          </button>
        </div>
      </div>
    `;

    backdrop.querySelector('.student-modal-close').addEventListener('click', closeModal);
    backdrop.querySelector('[data-quiz-cancel]').addEventListener('click', closeModal);

    backdrop.querySelectorAll('[data-opt-idx]').forEach(optBtn => {
      optBtn.addEventListener('click', () => {
        answers[currentIdx] = Number(optBtn.getAttribute('data-opt-idx'));
        renderQuestion();
      });
    });

    backdrop.querySelector('[data-quiz-next]').addEventListener('click', () => {
      if (answers[currentIdx] === null) return;
      if (isLast) {
        const correct = quiz.questions.reduce(
          (acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0),
          0
        );
        const pct = Math.round((correct / quiz.questions.length) * 100);
        quiz.score = pct;
        renderResult(correct, quiz.questions.length, pct);
      } else {
        currentIdx += 1;
        renderQuestion();
      }
    });
  }

  function renderResult(correct, total, pct) {
    backdrop.innerHTML = `
      <div class="student-modal" role="dialog" aria-modal="true" aria-label="Quiz Result">
        <div class="student-modal-header">
          <h3 class="student-modal-title">${quiz.title}</h3>
          <button type="button" class="student-modal-close" aria-label="Close result">&times;</button>
        </div>
        <div class="student-modal-body">
          <div class="quiz-result-box">
            <div class="quiz-result-score">${pct}%</div>
            <p class="quiz-result-label">You answered ${correct} of ${total} questions correctly.</p>
          </div>
        </div>
        <div class="student-modal-footer">
          <button type="button" class="btn-minimal-action primary" data-quiz-done>Done</button>
        </div>
      </div>
    `;

    const finish = () => {
      closeModal();
      renderStudentDashboard();
    };

    backdrop.querySelector('.student-modal-close').addEventListener('click', finish);
    backdrop.querySelector('[data-quiz-done]').addEventListener('click', finish);
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.body.appendChild(backdrop);
  renderQuestion();
}

/**
 * Opens a real HTML5 video lesson player modal
 */
function openVideoModal(videoId) {
  const video = STUDENT_DATA.videos.find(v => v.id === videoId);
  if (!video) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  backdrop.innerHTML = `
    <div class="student-modal wide" role="dialog" aria-modal="true" aria-label="${video.title}">
      <div class="student-modal-header">
        <div>
          <span class="video-stage-badge">${video.course} · ${video.duration}</span>
          <h3 class="student-modal-title">${video.title}</h3>
        </div>
        <button type="button" class="student-modal-close" aria-label="Close video">&times;</button>
      </div>
      <div class="student-modal-body">
        <div class="video-player-stage">
          ${video.youtubeEmbedUrl ? `
            <iframe
              class="video-player-el"
              src="${video.youtubeEmbedUrl}"
              title="${video.title}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          ` : `
            <video class="video-player-el" controls autoplay playsinline preload="metadata">
              <source src="${video.videoUrl}" type="video/mp4">
              Your browser does not support HTML5 video playback.
            </video>
          `}
        </div>
        <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;">${video.summary}</p>
        <div>
          <span class="quiz-q-progress">Key Takeaways</span>
          <ul class="video-takeaways" style="margin-top: 8px;">
            ${video.takeaways.map(t => `<li>${t}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="student-modal-footer">
        <button type="button" class="btn-minimal-action" data-video-close>Close</button>
        <button type="button" class="btn-minimal-action primary" data-video-complete>
          ${video.watched ? 'Watched ✓' : 'Mark as Watched'}
        </button>
      </div>
    </div>
  `;

  const videoEl = backdrop.querySelector('.video-player-el');
  const completeBtn = backdrop.querySelector('[data-video-complete]');

  function closeModal() {
    if (videoEl) {
      if (videoEl.tagName === 'VIDEO') {
        videoEl.pause();
        videoEl.removeAttribute('src');
      } else if (videoEl.tagName === 'IFRAME') {
        videoEl.setAttribute('src', '');
      }
    }
    document.removeEventListener('keydown', onKeyDown);
    backdrop.remove();
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') closeModal();
  }

  document.addEventListener('keydown', onKeyDown);

  if (videoEl) {
    videoEl.addEventListener('ended', () => {
      if (!video.watched) {
        video.watched = true;
        completeBtn.textContent = 'Watched ✓';
        renderStudentDashboard();
      }
    });
  }

  backdrop.querySelector('.student-modal-close').addEventListener('click', closeModal);
  backdrop.querySelector('[data-video-close]').addEventListener('click', closeModal);
  completeBtn.addEventListener('click', () => {
    video.watched = true;
    closeModal();
    renderStudentDashboard();
  });
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.body.appendChild(backdrop);
}

/* ==========================================================================
   COLLEGE INSTITUTIONAL DASHBOARD DATA & CONTROLLERS
   ========================================================================== */

const COLLEGE_DATA = {
  institution: 'Edunova Partner Institution',
  term: 'SPRING 2026 · ABET & TIER-1 ACCREDITED',
  accreditation: 'Active',
  totalCohort: 0,
  corporateMoUs: 0,
  activeFilter: 'all',
  searchQuery: '',
  departments: [],
  drives: [],
  verifications: [],
  students: [],
  activityFeed: []
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renders the interactive College Institutional Dashboard
 */
function renderCollegeDashboard() {
  const container = document.getElementById('college-portal-view');
  if (!container) return;

  const {
    term,
    accreditation,
    totalCohort,
    corporateMoUs,
    departments,
    drives,
    verifications,
    students,
    activityFeed,
    activeFilter,
    searchQuery
  } = COLLEGE_DATA;

  const query = searchQuery.trim().toLowerCase();

  const liveStudentCourses = STUDENT_DATA.courses;
  const liveCompletedCourses = liveStudentCourses.filter(c => c.completedModules >= c.totalModules).length;
  const liveCoursePct = liveStudentCourses.length
    ? Math.round(liveStudentCourses.reduce((sum, c) => sum + (c.completedModules / c.totalModules) * 100, 0) / liveStudentCourses.length)
    : 0;
  const liveCompletedQuizzes = STUDENT_DATA.quizzes.filter(q => q.score !== null);
  const liveQuizAvg = liveCompletedQuizzes.length
    ? Math.round(liveCompletedQuizzes.reduce((sum, q) => sum + q.score, 0) / liveCompletedQuizzes.length)
    : 0;

  const syncedStudents = students.map(stu => {
    if (stu.id !== 'stu-alex') return stu;
    const verRecord = verifications.find(v => v.sealId === stu.sealId);
    return {
      ...stu,
      completedCourses: liveCompletedCourses,
      totalCourses: liveStudentCourses.length,
      coursePct: liveCoursePct,
      quizAvg: liveQuizAvg,
      verified: verRecord ? verRecord.verified : stu.verified
    };
  });

  const filteredCourses = liveStudentCourses.filter(c => {
    if (!query) return true;
    return `${c.code} ${c.title} ${c.dept} ${c.instructor} ${c.format}`.toLowerCase().includes(query);
  });

  const filteredStudents = syncedStudents.filter(stu => {
    if (!query) return true;
    return `${stu.name} ${stu.email} ${stu.sealId} ${stu.department} ${stu.capstone} ${stu.status}`.toLowerCase().includes(query);
  });

  const avgReadiness = departments.length
    ? (departments.reduce((sum, d) => sum + d.readiness, 0) / departments.length).toFixed(1)
    : '0.0';
  const avgCurriculum = departments.length
    ? (departments.reduce((sum, d) => sum + d.curriculumSync, 0) / departments.length).toFixed(1)
    : '0.0';

  const dueAudits = departments.filter(d => d.status === 'due').length;
  const syncedDepts = departments.filter(d => d.status === 'synced').length;
  const pendingVerifications = verifications.filter(v => !v.verified).length;
  const activeDrivesCount = drives.filter(d => d.stage !== 'Completed').length;

  const filteredDepts = departments.filter(d => {
    if (activeFilter === 'due' && d.status !== 'due') return false;
    if (activeFilter === 'synced' && d.status !== 'synced') return false;
    if (query) {
      const hay = `${d.code} ${d.name} ${d.head}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const filteredDrives = drives.filter(d => {
    if (!query) return true;
    return `${d.company} ${d.role} ${d.stage}`.toLowerCase().includes(query);
  });

  const filteredCompanyProjects = (COMPANY_DATA.opportunities || []).filter(opp => {
    if (!query) return true;
    return `${opp.title} ${opp.type} ${opp.college || ''} ${opp.student || ''} ${opp.stage || ''}`.toLowerCase().includes(query);
  });

  const filteredVerifications = verifications.filter(v => {
    if (!query) return true;
    return `${v.name} ${v.dept} ${v.capstone}`.toLowerCase().includes(query);
  });

  container.innerHTML = `
    <!-- 1. INSTITUTIONAL SPOTLIGHT BANNER & 4-CARD KPI TRAY -->
    <section class="student-status-section" aria-label="Institutional Overview">
      <div class="status-spotlight-wrap">
        <div class="status-spotlight-banner">
          <div class="status-banner-left">
            <span class="status-banner-pill">${term}</span>
            <div>
              <h1 class="status-banner-headline">Institutional Placement Readiness: ${avgReadiness}%</h1>
              <p class="status-banner-sub">${totalCohort.toLocaleString()} enrolled seniors · ${corporateMoUs} corporate MoUs · ${pendingVerifications} credential sign-offs &amp; ${dueAudits} syllabus audits pending.</p>
            </div>
          </div>
          <button type="button" class="status-banner-cta" id="btn-schedule-drive">
            + Schedule Placement Drive
          </button>
        </div>

        <div class="status-overview-tray">
          <div class="status-strip">
            <div class="status-card">
              <div class="status-card-top">
                <span class="status-card-title">Accreditation ›</span>
                <span class="status-card-icon green">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                </span>
              </div>
              <div class="status-card-value">${accreditation}</div>
              <div class="status-card-sub"><span class="status-dot"></span> ABET &amp; Tier-1 Prime</div>
            </div>

            <div class="status-card">
              <div class="status-card-top">
                <span class="status-card-title">Student Cohort ›</span>
                <span class="status-card-icon slate">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </span>
              </div>
              <div class="status-card-value">${totalCohort.toLocaleString()}</div>
              <div class="status-card-sub">${pendingVerifications} awaiting Dean sign-off</div>
            </div>

            <div class="status-card">
              <div class="status-card-top">
                <span class="status-card-title">Placement Drives ›</span>
                <span class="status-card-icon amber">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                </span>
              </div>
              <div class="status-card-value">${activeDrivesCount} Active</div>
              <div class="status-card-sub">${drives.length} total drives · ${corporateMoUs} MoUs</div>
            </div>

            <div class="status-card">
              <div class="status-card-top">
                <span class="status-card-title">Curriculum Sync ›</span>
                <span class="status-card-icon forest">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                </span>
              </div>
              <div class="status-card-value">${avgCurriculum}%</div>
              <div class="status-card-sub">${syncedDepts} of ${departments.length} depts synchronized</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. DEPARTMENTAL PERFORMANCE & CURRICULUM MATRIX -->
    <section class="student-courses-section" aria-label="Departmental Matrix">
      <div class="student-toolbar">
        <div class="student-filter-tabs" role="tablist" aria-label="Filter departments">
          <button type="button" class="filter-tab-btn ${activeFilter === 'all' ? 'active' : ''}" data-college-filter="all">All Departments (${departments.length})</button>
          <button type="button" class="filter-tab-btn ${activeFilter === 'due' ? 'active' : ''}" data-college-filter="due">Audit Due (${dueAudits})</button>
          <button type="button" class="filter-tab-btn ${activeFilter === 'synced' ? 'active' : ''}" data-college-filter="synced">Synchronized (${syncedDepts})</button>
        </div>
        <div class="student-search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="search" id="college-search-input" class="student-search-input" placeholder="Search departments, drives, or students..." value="${escapeHtml(searchQuery)}" aria-label="Search college portal">
        </div>
      </div>

      <div class="student-section-header">
        <h2 class="student-section-title">Departmental Readiness &amp; Curriculum Alignment</h2>
        <span class="student-section-meta">${filteredDepts.length} Departments</span>
      </div>

      <div class="dept-grid">
        ${filteredDepts.length ? filteredDepts.map(dept => `
          <article class="dept-card">
            <div class="dept-card-header">
              <div>
                <span class="dept-code-tag">${dept.code}</span>
                <h3 class="dept-title">${dept.name}</h3>
                <p class="dept-head-meta">${dept.head} · ${dept.seniors.toLocaleString()} Seniors</p>
              </div>
              <span class="dept-status-pill ${dept.status === 'synced' ? 'synced' : 'due'}">
                ${dept.status === 'synced' ? 'Synchronized' : 'Audit Due'}
              </span>
            </div>

            <div class="dept-stats-row">
              <div class="dept-stat-item">
                <span class="dept-stat-label">Readiness</span>
                <span class="dept-stat-value">${dept.readiness}%</span>
              </div>
              <div class="dept-stat-item">
                <span class="dept-stat-label">Syllabus Match</span>
                <span class="dept-stat-value">${dept.curriculumSync}%</span>
              </div>
              <div class="dept-stat-item">
                <span class="dept-stat-label">Industry MoUs</span>
                <span class="dept-stat-value">${dept.partners}</span>
              </div>
            </div>

            <div class="dept-card-footer">
              <span class="course-next-lesson">${dept.lastAudit}</span>
              <button type="button" class="btn-minimal-action ${dept.status === 'due' ? 'primary' : ''}" data-audit-dept="${dept.id}">
                ${dept.status === 'due' ? 'Run Syllabus Audit' : 'View Audit'}
              </button>
            </div>
          </article>
        `).join('') : '<p class="course-meta">No departments match your filter.</p>'}
      </div>
    </section>

    <!-- 2B. COURSE CATALOG & CURRICULUM MANAGEMENT -->
    <section class="student-courses-section" aria-label="Course Catalog Management">
      <div class="student-section-header">
        <div>
          <h2 class="student-section-title">Course Catalog &amp; Curriculum</h2>
          <span class="student-section-meta">${filteredCourses.length} Active Courses · Synced with Student Portal</span>
        </div>
        <button type="button" class="btn-minimal-action primary" id="btn-add-course">+ Add New Course</button>
      </div>

      <div class="dept-grid">
        ${filteredCourses.length ? filteredCourses.map(course => `
          <article class="dept-card">
            <div class="dept-card-header">
              <div>
                <span class="dept-code-tag">${escapeHtml(course.code)} · ${escapeHtml(course.dept)}</span>
                <h3 class="dept-title">${escapeHtml(course.title)}</h3>
                <p class="dept-head-meta">${escapeHtml(course.instructor)} · ${course.totalModules} Modules</p>
              </div>
              <span class="dept-status-pill synced">${escapeHtml(course.format)}</span>
            </div>

            <div class="dept-card-footer">
              <span class="course-next-lesson">Next: ${escapeHtml(course.nextLesson)}</span>
              <button type="button" class="btn-minimal-action" data-edit-course="${escapeHtml(course.id)}">
                Edit Course
              </button>
            </div>
          </article>
        `).join('') : '<p class="course-meta">No courses match your search.</p>'}
      </div>
    </section>

    <!-- 2C. STUDENT COHORT DATA & ACADEMIC PROGRESS -->
    <section class="student-courses-section" aria-label="Student Cohort Data">
      <div class="student-section-header">
        <h2 class="student-section-title">Student Cohort Data</h2>
        <span class="student-section-meta">${filteredStudents.length} Students</span>
      </div>

      <div class="college-table-wrap">
        <table class="college-student-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Department</th>
              <th>CGPA</th>
              <th>Course Progress</th>
              <th>Quiz Avg</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${filteredStudents.length ? filteredStudents.map(stu => `
              <tr>
                <td>
                  <div class="student-cell-primary">${escapeHtml(stu.name)}</div>
                  <div class="student-cell-sub">${escapeHtml(stu.email)} · ${escapeHtml(stu.sealId)}</div>
                </td>
                <td>
                  <div class="student-cell-primary">${escapeHtml(stu.department)}</div>
                  <div class="student-cell-sub">${escapeHtml(stu.semester)}</div>
                </td>
                <td><strong>${escapeHtml(stu.cgpa)}</strong></td>
                <td>${stu.completedCourses}/${stu.totalCourses} (${stu.coursePct}%)</td>
                <td>${stu.quizAvg}%</td>
                <td>
                  <span class="quiz-status-pill ${stu.verified ? 'completed' : 'pending'}">
                    ${escapeHtml(stu.status)}
                  </span>
                </td>
                <td>
                  <button type="button" class="btn-minimal-action" data-view-student="${escapeHtml(stu.id)}">
                    View Data
                  </button>
                </td>
              </tr>
            `).join('') : '<tr><td colspan="7" class="course-meta">No student records match your search.</td></tr>'}
          </tbody>
        </table>
      </div>
    </section>

    <!-- 3. ACTIVE CAMPUS PLACEMENT DRIVES -->
    <section aria-label="Campus Placement Drives">
      <div class="student-section-header">
        <h2 class="student-section-title">Campus Placement Drives &amp; Interview Slots</h2>
        <span class="student-section-meta">${filteredDrives.length} Drives</span>
      </div>

      <div class="drives-grid">
        ${filteredDrives.length ? filteredDrives.map(drv => {
          const pct = Math.min(100, Math.round((drv.slotsFilled / drv.slotsTotal) * 100));
          const stageClass = drv.stage === 'Completed' ? 'completed' : (drv.stage === 'Offers Pending' ? 'pending' : '');
          return `
            <article class="drive-card">
              <div class="drive-card-top">
                <div>
                  <span class="drive-company-name">${escapeHtml(drv.company)}</span>
                  <h3 class="drive-role-title">${escapeHtml(drv.role)}</h3>
                </div>
                <span class="drive-stage-pill ${stageClass}">${escapeHtml(drv.stage)}</span>
              </div>
              <div class="drive-meta-row">
                <span><strong>${drv.shortlisted}</strong> Shortlisted</span>
                <span><strong>${drv.slotsFilled}/${drv.slotsTotal}</strong> Slots Filled</span>
                <span>${escapeHtml(drv.compensation)}</span>
                <span>${escapeHtml(drv.date)}</span>
              </div>
              <div class="course-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                <div class="course-progress-fill" style="width: ${pct}%"></div>
              </div>
              <div class="drive-card-footer">
                <span class="course-next-lesson">${pct}% slot capacity booked</span>
                <button type="button" class="btn-minimal-action primary" data-drive-id="${drv.id}">
                  Manage Slots
                </button>
              </div>
            </article>
          `;
        }).join('') : '<p class="course-meta">No placement drives match your search.</p>'}
      </div>
    </section>

    <!-- 3B. COMPANY PROJECTS & INTERNSHIPS ASSIGNED TO COLLEGE -->
    <section class="college-drives-section" aria-label="Company Projects Assigned to College">
      <div class="student-section-header">
        <h2 class="student-section-title">Company Projects &amp; Internships for Students</h2>
        <span class="student-section-meta">${filteredCompanyProjects.filter(o => !o.student).length} Awaiting Student Assignment · ${filteredCompanyProjects.length} Total</span>
      </div>
      <div class="company-opps-grid">
        ${filteredCompanyProjects.length ? filteredCompanyProjects.map(opp => {
          const isAssigned = Boolean(opp.student);
          return `
            <article class="company-opp-card">
              <div class="company-opp-top">
                <span class="company-type-pill ${opp.type === 'Internship' ? 'type-internship' : 'type-project'}">${escapeHtml(opp.type)}</span>
                <span class="company-status-pill ${opp.status === 'Completed' ? 'status-done' : 'status-active'}">${escapeHtml(opp.stage || (isAssigned ? 'Assigned to Student' : 'Pending Assignment'))}</span>
              </div>
              <h3 class="company-opp-title">${escapeHtml(opp.title)}</h3>
              <p class="company-opp-desc">${escapeHtml(opp.description)}</p>
              <div class="company-opp-meta">
                <span><strong>College:</strong> ${escapeHtml(opp.college || 'Edunova Partner Institution')}</span>
                <span><strong>Assigned Student:</strong> ${isAssigned ? escapeHtml(opp.student) : 'Unassigned'}</span>
                <span><strong>Duration:</strong> ${escapeHtml(opp.duration)}</span>
              </div>
              <div class="company-opp-progress">
                <div class="company-progress-label">
                  <span>Student Progress</span>
                  <span>${opp.progress || 0}%</span>
                </div>
                <div class="company-progress-track">
                  <div class="company-progress-fill" style="width: ${opp.progress || 0}%"></div>
                </div>
              </div>
              <div class="company-opp-actions">
                <button type="button" class="btn-minimal-action ${isAssigned ? '' : 'primary'}" data-college-assign-opp="${escapeHtml(opp.id)}">
                  ${isAssigned ? 'Reassign Student' : 'Assign to Student'}
                </button>
                <button type="button" class="btn-minimal-action" data-college-view-opp="${escapeHtml(opp.id)}">
                  View Activity
                </button>
              </div>
            </article>
          `;
        }).join('') : `
          <div class="company-empty-state">
            <p>No company projects or internships have been sent to the college yet. Companies can send projects from the <strong>Company Portal</strong>.</p>
          </div>
        `}
      </div>
    </section>

    <!-- 4. COHORT CREDENTIAL VERIFICATION & INSTITUTIONAL GOVERNANCE -->
    <section class="college-bottom-grid" aria-label="Student Verification and Governance">
      <div>
        <div class="student-section-header" style="margin-bottom: 14px;">
          <h2 class="student-section-title">Student Credential &amp; Capstone Sign-Off</h2>
          <span class="student-section-meta">${pendingVerifications} Pending</span>
        </div>
        <div class="verification-list">
          ${filteredVerifications.length ? filteredVerifications.map(item => `
            <div class="verification-row">
              <div class="verification-info">
                <span class="verification-name">${item.name}</span>
                <span class="verification-meta">${item.dept} · ${item.sealId}</span>
                <span class="verification-capstone">Capstone: ${item.capstone}</span>
              </div>
              <div class="verification-actions">
                <span class="quiz-status-pill ${item.verified ? 'completed' : 'pending'}">
                  ${item.verified ? 'Verified' : 'Pending'}
                </span>
                <button type="button" class="btn-minimal-action ${item.verified ? '' : 'primary'}" data-verify-id="${item.id}" ${item.verified ? 'disabled' : ''}>
                  ${item.verified ? 'Signed Off' : 'Verify Credential'}
                </button>
              </div>
            </div>
          `).join('') : '<p class="course-meta">No student records match your search.</p>'}
        </div>
      </div>

      <aside class="dashboard-sidebar-col" aria-label="Campus activity">
        <div class="dashboard-panel">
          <div class="dashboard-panel-header">
            <h3 class="panel-title">Campus Activity Feed</h3>
            <span class="telemetry-pulse"></span>
          </div>
          <div class="dashboard-panel-body">
            <div class="timeline-list">
              ${activityFeed.map(act => `
                <div class="timeline-item">
                  <div class="timeline-dot"></div>
                  <div>
                    <div class="timeline-text">${escapeHtml(act.text)}</div>
                    <span class="timeline-time">${escapeHtml(act.time)}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </aside>
    </section>
  `;

  // Wire event listeners
  const addCourseBtn = document.getElementById('btn-add-course');
  if (addCourseBtn) {
    addCourseBtn.addEventListener('click', () => openCourseFormModal(null));
  }

  container.querySelectorAll('[data-edit-course]').forEach(btn => {
    btn.addEventListener('click', () => {
      openCourseFormModal(btn.getAttribute('data-edit-course'));
    });
  });

  container.querySelectorAll('[data-view-student]').forEach(btn => {
    btn.addEventListener('click', () => {
      openStudentDetailModal(btn.getAttribute('data-view-student'));
    });
  });

  const scheduleBtn = document.getElementById('btn-schedule-drive');
  if (scheduleBtn) {
    scheduleBtn.addEventListener('click', openScheduleDriveModal);
  }

  container.querySelectorAll('[data-college-filter]').forEach(tab => {
    tab.addEventListener('click', () => {
      COLLEGE_DATA.activeFilter = tab.getAttribute('data-college-filter');
      renderCollegeDashboard();
    });
  });

  const searchInput = document.getElementById('college-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      COLLEGE_DATA.searchQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderCollegeDashboard();
      const refreshed = document.getElementById('college-search-input');
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    });
  }

  container.querySelectorAll('[data-audit-dept]').forEach(btn => {
    btn.addEventListener('click', () => {
      openAuditModal(btn.getAttribute('data-audit-dept'));
    });
  });

  container.querySelectorAll('[data-college-assign-opp]').forEach(btn => {
    btn.addEventListener('click', () => {
      openCollegeAssignProjectModal(btn.getAttribute('data-college-assign-opp'));
    });
  });

  container.querySelectorAll('[data-college-view-opp]').forEach(btn => {
    btn.addEventListener('click', () => {
      openCompanyOpportunityActivityModal(btn.getAttribute('data-college-view-opp'));
    });
  });

  container.querySelectorAll('[data-drive-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      openDriveDetailModal(btn.getAttribute('data-drive-id'));
    });
  });

  container.querySelectorAll('[data-verify-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-verify-id');
      const record = COLLEGE_DATA.verifications.find(v => v.id === id);
      if (!record || record.verified) return;
      record.verified = true;
      COLLEGE_DATA.activityFeed.unshift({
        text: `Dean signed off verified capstone credential for ${record.name}`,
        time: 'Just now'
      });
      renderCollegeDashboard();
    });
  });
}

/**
 * Opens modal to add a new course or edit an existing course in the catalog
 */
function openCourseFormModal(courseId) {
  const existing = courseId ? STUDENT_DATA.courses.find(c => c.id === courseId) : null;
  const isEdit = Boolean(existing);

  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  function closeModal() {
    backdrop.remove();
  }

  const themes = [
    { value: 'theme-emerald', label: 'Emerald Green' },
    { value: 'theme-sand', label: 'Warm Sand' },
    { value: 'theme-forest', label: 'Deep Forest' },
    { value: 'theme-slate', label: 'Slate Blue' }
  ];

  const formats = ['CORE', 'ELECTIVE', 'LAB'];

  backdrop.innerHTML = `
    <div class="student-modal" role="dialog" aria-modal="true" aria-labelledby="course-modal-title">
      <div class="student-modal-header">
        <div>
          <span class="quiz-course-tag">CURRICULUM · ${isEdit ? 'EDIT COURSE' : 'NEW COURSE'}</span>
          <h3 class="student-modal-title" id="course-modal-title">${isEdit ? `Edit ${escapeHtml(existing.code)}` : 'Add New Course'}</h3>
        </div>
        <button type="button" class="modal-close-btn" aria-label="Close modal">✕</button>
      </div>
      <form id="college-course-form" class="student-modal-body">
        <div class="college-form-grid">
          <div class="college-form-row-2">
            <div class="college-form-field">
              <label for="crs-code">Course Code</label>
              <input type="text" id="crs-code" class="college-form-input" placeholder="e.g. CS-415" value="${isEdit ? escapeHtml(existing.code) : ''}" required>
            </div>
            <div class="college-form-field">
              <label for="crs-format">Format</label>
              <select id="crs-format" class="college-form-input">
                ${formats.map(f => `<option value="${f}" ${isEdit && existing.format === f ? 'selected' : ''}>${f}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="college-form-field">
            <label for="crs-title">Course Title</label>
            <input type="text" id="crs-title" class="college-form-input" placeholder="e.g. Cloud Native Systems" value="${isEdit ? escapeHtml(existing.title) : ''}" required>
          </div>
          <div class="college-form-row-2">
            <div class="college-form-field">
              <label for="crs-dept">Department / Track</label>
              <input type="text" id="crs-dept" class="college-form-input" placeholder="e.g. Core Systems" value="${isEdit ? escapeHtml(existing.dept) : ''}" required>
            </div>
            <div class="college-form-field">
              <label for="crs-instructor">Instructor</label>
              <input type="text" id="crs-instructor" class="college-form-input" placeholder="e.g. Prof. Elena Vance" value="${isEdit ? escapeHtml(existing.instructor) : ''}" required>
            </div>
          </div>
          <div class="college-form-row-2">
            <div class="college-form-field">
              <label for="crs-modules">Total Modules</label>
              <input type="number" id="crs-modules" class="college-form-input" min="1" max="20" value="${isEdit ? existing.totalModules : 6}" required>
            </div>
            <div class="college-form-field">
              <label for="crs-theme">Card Theme</label>
              <select id="crs-theme" class="college-form-input">
                ${themes.map(t => `<option value="${t.value}" ${isEdit && existing.theme === t.value ? 'selected' : ''}>${t.label}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="college-form-field">
            <label for="crs-next">Next Lesson / Syllabus Focus</label>
            <input type="text" id="crs-next" class="college-form-input" placeholder="e.g. Kubernetes Scheduling & Control Plane" value="${isEdit ? escapeHtml(existing.nextLesson) : ''}" required>
          </div>
        </div>
        <div class="quiz-modal-footer">
          <span class="quiz-progress-label">Syncs immediately with Student Portal</span>
          <button type="submit" class="btn-minimal-action primary">${isEdit ? 'Save Changes' : 'Add Course'}</button>
        </div>
      </form>
    </div>
  `;

  backdrop.querySelector('.modal-close-btn').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  backdrop.querySelector('#college-course-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = backdrop.querySelector('#crs-code').value.trim().toUpperCase();
    const format = backdrop.querySelector('#crs-format').value;
    const title = backdrop.querySelector('#crs-title').value.trim();
    const dept = backdrop.querySelector('#crs-dept').value.trim();
    const instructor = backdrop.querySelector('#crs-instructor').value.trim();
    const totalModules = Math.max(1, parseInt(backdrop.querySelector('#crs-modules').value, 10) || 6);
    const theme = backdrop.querySelector('#crs-theme').value;
    const nextLesson = backdrop.querySelector('#crs-next').value.trim();

    if (!code || !title || !dept || !instructor) return;

    if (isEdit) {
      existing.code = code;
      existing.format = format;
      existing.title = title;
      existing.dept = dept;
      existing.instructor = instructor;
      existing.totalModules = totalModules;
      existing.completedModules = Math.min(existing.completedModules, totalModules);
      existing.theme = theme;
      existing.nextLesson = nextLesson;

      COLLEGE_DATA.activityFeed.unshift({
        text: `Updated course ${code} · ${title} (${totalModules} modules)`,
        time: 'Just now'
      });
    } else {
      const slug = code.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      STUDENT_DATA.courses.unshift({
        id: `${slug || 'course'}-${Date.now()}`,
        code,
        dept,
        format,
        theme,
        title,
        instructor,
        completedModules: 0,
        totalModules,
        nextLesson
      });

      COLLEGE_DATA.activityFeed.unshift({
        text: `Added new course ${code} · ${title} to curriculum`,
        time: 'Just now'
      });
    }

    savePersistedCourses();
    closeModal();
    renderCollegeDashboard();
  });

  document.body.appendChild(backdrop);
}

/**
 * Opens modal displaying detailed student academic & verification data
 */
function openStudentDetailModal(studentId) {
  const baseStu = COLLEGE_DATA.students.find(s => s.id === studentId);
  if (!baseStu) return;

  const isLiveStudent = baseStu.id === 'stu-alex';
  const liveCourses = STUDENT_DATA.courses;
  const liveCompletedCourses = liveCourses.filter(c => c.completedModules >= c.totalModules).length;
  const liveCoursePct = liveCourses.length
    ? Math.round(liveCourses.reduce((sum, c) => sum + (c.completedModules / c.totalModules) * 100, 0) / liveCourses.length)
    : 0;
  const liveCompletedQuizzes = STUDENT_DATA.quizzes.filter(q => q.score !== null);
  const liveQuizAvg = liveCompletedQuizzes.length
    ? Math.round(liveCompletedQuizzes.reduce((sum, q) => sum + q.score, 0) / liveCompletedQuizzes.length)
    : 0;

  const verRecord = COLLEGE_DATA.verifications.find(v => v.sealId === baseStu.sealId);
  const stu = isLiveStudent ? {
    ...baseStu,
    completedCourses: liveCompletedCourses,
    totalCourses: liveCourses.length,
    coursePct: liveCoursePct,
    quizAvg: liveQuizAvg,
    verified: verRecord ? verRecord.verified : baseStu.verified
  } : baseStu;

  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  function closeModal() {
    backdrop.remove();
  }

  const courseBreakdownHtml = isLiveStudent
    ? `<div class="audit-checklist" style="margin-top: 8px;">
        ${liveCourses.map(c => {
          const pct = Math.round((c.completedModules / c.totalModules) * 100);
          return `
            <div class="audit-check-item">
              <span><strong>${escapeHtml(c.code)}</strong> · ${escapeHtml(c.title)}</span>
              <span class="quiz-status-pill ${pct >= 100 ? 'completed' : 'pending'}">${c.completedModules}/${c.totalModules} (${pct}%)</span>
            </div>
          `;
        }).join('')}
      </div>`
    : `<p class="course-meta" style="margin-top: 8px;">Enrolled in ${stu.totalCourses} core &amp; elective courses (${stu.completedCourses} completed · ${stu.coursePct}% overall progress).</p>`;

  backdrop.innerHTML = `
    <div class="student-modal" role="dialog" aria-modal="true" aria-labelledby="stu-detail-title">
      <div class="student-modal-header">
        <div>
          <span class="quiz-course-tag">${escapeHtml(stu.sealId)} · ${escapeHtml(stu.semester)}</span>
          <h3 class="student-modal-title" id="stu-detail-title">${escapeHtml(stu.name)}</h3>
        </div>
        <button type="button" class="modal-close-btn" aria-label="Close modal">✕</button>
      </div>
      <div class="student-modal-body">
        <div class="dept-stats-row">
          <div class="dept-stat-item">
            <span class="dept-stat-label">CGPA</span>
            <span class="dept-stat-value">${escapeHtml(stu.cgpa)}</span>
          </div>
          <div class="dept-stat-item">
            <span class="dept-stat-label">Course Progress</span>
            <span class="dept-stat-value">${stu.coursePct}%</span>
          </div>
          <div class="dept-stat-item">
            <span class="dept-stat-label">Quiz Average</span>
            <span class="dept-stat-value">${stu.quizAvg}%</span>
          </div>
        </div>
        <div>
          <strong style="font-size: 0.85rem; color: var(--forest-950);">Department &amp; Capstone</strong>
          <p class="course-meta" style="margin-top: 4px;">${escapeHtml(stu.department)} · ${escapeHtml(stu.email)}</p>
          <p class="course-meta" style="margin-top: 2px;">Capstone: ${escapeHtml(stu.capstone)}</p>
        </div>
        <div>
          <strong style="font-size: 0.85rem; color: var(--forest-950);">Course Enrollment Breakdown</strong>
          ${courseBreakdownHtml}
        </div>
        <div class="quiz-modal-footer">
          <span class="quiz-progress-label">Credential Status: ${stu.verified ? 'Dean Verified' : 'Pending Sign-Off'}</span>
          <button type="button" class="btn-minimal-action" id="btn-close-stu-modal">Close</button>
        </div>
      </div>
    </div>
  `;

  backdrop.querySelector('.modal-close-btn').addEventListener('click', closeModal);
  backdrop.querySelector('#btn-close-stu-modal').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.body.appendChild(backdrop);
}

/**
 * Opens modal to schedule a new Campus Placement Drive
 */
function openScheduleDriveModal() {
  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  function closeModal() {
    backdrop.remove();
  }

  backdrop.innerHTML = `
    <div class="student-modal" role="dialog" aria-modal="true" aria-labelledby="drive-modal-title">
      <div class="student-modal-header">
        <div>
          <span class="quiz-course-tag">PLACEMENT OFFICE · NEW DRIVE</span>
          <h3 class="student-modal-title" id="drive-modal-title">Schedule Campus Placement Drive</h3>
        </div>
        <button type="button" class="modal-close-btn" aria-label="Close modal">✕</button>
      </div>
      <form id="schedule-drive-form" class="student-modal-body">
        <div class="college-form-grid">
          <div class="college-form-field">
            <label for="drv-company">Corporate Partner</label>
            <input type="text" id="drv-company" class="college-form-input" placeholder="e.g. Stripe University Recruiting" required>
          </div>
          <div class="college-form-field">
            <label for="drv-role">Role / Track</label>
            <input type="text" id="drv-role" class="college-form-input" placeholder="e.g. Distributed Backend Engineer" required>
          </div>
          <div class="college-form-row-2">
            <div class="college-form-field">
              <label for="drv-comp">Compensation Band</label>
              <input type="text" id="drv-comp" class="college-form-input" value="$140k – $165k" required>
            </div>
            <div class="college-form-field">
              <label for="drv-slots">Interview Slots</label>
              <input type="number" id="drv-slots" class="college-form-input" min="4" max="50" value="16" required>
            </div>
          </div>
          <div class="college-form-field">
            <label for="drv-date">Drive Date</label>
            <input type="text" id="drv-date" class="college-form-input" value="Dec 22, 2026" required>
          </div>
        </div>
        <div class="quiz-modal-footer">
          <span class="quiz-progress-label">Publishes immediately to student &amp; company portals</span>
          <button type="submit" class="btn-minimal-action primary">Publish Drive</button>
        </div>
      </form>
    </div>
  `;

  backdrop.querySelector('.modal-close-btn').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  backdrop.querySelector('#schedule-drive-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const company = backdrop.querySelector('#drv-company').value.trim();
    const role = backdrop.querySelector('#drv-role').value.trim();
    const compensation = backdrop.querySelector('#drv-comp').value.trim();
    const slotsTotal = parseInt(backdrop.querySelector('#drv-slots').value, 10) || 12;
    const date = backdrop.querySelector('#drv-date').value.trim();

    if (!company || !role) return;

    COLLEGE_DATA.drives.unshift({
      id: `drv-${Date.now()}`,
      company,
      role,
      compensation,
      shortlisted: Math.max(8, slotsTotal * 2),
      slotsTotal,
      slotsFilled: 0,
      date,
      stage: 'Active',
      candidates: ['Roster open for shortlisting']
    });

    COLLEGE_DATA.activityFeed.unshift({
      text: `Scheduled new placement drive with ${company} (${slotsTotal} slots)`,
      time: 'Just now'
    });

    closeModal();
    renderCollegeDashboard();
  });

  document.body.appendChild(backdrop);
}

/**
 * Opens interactive Departmental Syllabus Audit modal
 */
function openAuditModal(deptId) {
  const dept = COLLEGE_DATA.departments.find(d => d.id === deptId);
  if (!dept) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  function closeModal() {
    backdrop.remove();
  }

  backdrop.innerHTML = `
    <div class="student-modal" role="dialog" aria-modal="true" aria-labelledby="audit-modal-title">
      <div class="student-modal-header">
        <div>
          <span class="quiz-course-tag">${dept.code} · ${dept.head}</span>
          <h3 class="student-modal-title" id="audit-modal-title">${dept.name} — Syllabus Audit</h3>
        </div>
        <button type="button" class="modal-close-btn" aria-label="Close modal">✕</button>
      </div>
      <div class="student-modal-body">
        <div class="audit-checklist">
          <div class="audit-check-item">
            <span>Industry Advisory Board Competency Mapping</span>
            <span class="quiz-status-pill completed">Passed</span>
          </div>
          <div class="audit-check-item">
            <span>Capstone Rubric &amp; Cryptographic Sign-Off</span>
            <span class="quiz-status-pill completed">Passed</span>
          </div>
          <div class="audit-check-item">
            <span>ABET Outcome &amp; Lab Infrastructure Verification</span>
            <span class="quiz-status-pill ${dept.status === 'synced' ? 'completed' : 'pending'}">
              ${dept.status === 'synced' ? 'Verified' : 'Ready for Sign-Off'}
            </span>
          </div>
        </div>
        <div class="quiz-modal-footer">
          <span class="quiz-progress-label">Current Sync: ${dept.curriculumSync}%</span>
          ${dept.status === 'due'
            ? '<button type="button" class="btn-minimal-action primary" id="btn-approve-audit">Approve &amp; Synchronize</button>'
            : '<button type="button" class="btn-minimal-action" id="btn-close-audit">Close Report</button>'}
        </div>
      </div>
    </div>
  `;

  backdrop.querySelector('.modal-close-btn').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  const approveBtn = backdrop.querySelector('#btn-approve-audit');
  if (approveBtn) {
    approveBtn.addEventListener('click', () => {
      dept.status = 'synced';
      dept.curriculumSync = Math.min(100, dept.curriculumSync + 3);
      dept.readiness = Math.min(100, dept.readiness + 2);
      dept.lastAudit = 'Audited just now';
      COLLEGE_DATA.activityFeed.unshift({
        text: `Completed syllabus audit for ${dept.name} (${dept.curriculumSync}% match)`,
        time: 'Just now'
      });
      closeModal();
      renderCollegeDashboard();
    });
  }

  const closeBtn = backdrop.querySelector('#btn-close-audit');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  document.body.appendChild(backdrop);
}

/**
 * Opens Placement Drive Slot Management modal
 */
function openDriveDetailModal(driveId) {
  const drv = COLLEGE_DATA.drives.find(d => d.id === driveId);
  if (!drv) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  function closeModal() {
    backdrop.remove();
  }

  function renderBody() {
    const canBook = drv.slotsFilled < drv.slotsTotal;
    backdrop.innerHTML = `
      <div class="student-modal" role="dialog" aria-modal="true" aria-labelledby="drv-detail-title">
        <div class="student-modal-header">
          <div>
            <span class="quiz-course-tag">${escapeHtml(drv.company)} · ${escapeHtml(drv.date)}</span>
            <h3 class="student-modal-title" id="drv-detail-title">${escapeHtml(drv.role)}</h3>
          </div>
          <button type="button" class="modal-close-btn" aria-label="Close modal">✕</button>
        </div>
        <div class="student-modal-body">
          <div class="dept-stats-row">
            <div class="dept-stat-item">
              <span class="dept-stat-label">Shortlisted</span>
              <span class="dept-stat-value">${drv.shortlisted}</span>
            </div>
            <div class="dept-stat-item">
              <span class="dept-stat-label">Slots Booked</span>
              <span class="dept-stat-value">${drv.slotsFilled} / ${drv.slotsTotal}</span>
            </div>
            <div class="dept-stat-item">
              <span class="dept-stat-label">Stage</span>
              <span class="dept-stat-value">${escapeHtml(drv.stage)}</span>
            </div>
          </div>
          <div>
            <strong style="font-size: 0.85rem; color: var(--forest-950);">Top Shortlisted Candidates</strong>
            <ul class="video-takeaways" style="margin-top: 8px;">
              ${drv.candidates.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
            </ul>
          </div>
          <div class="quiz-modal-footer">
            <span class="quiz-progress-label">${escapeHtml(drv.compensation)}</span>
            <div style="display: flex; gap: 8px;">
              ${canBook ? '<button type="button" class="btn-minimal-action primary" id="btn-book-slot">+ Assign Interview Slot</button>' : ''}
              ${drv.stage !== 'Completed' ? '<button type="button" class="btn-minimal-action" id="btn-complete-drive">Mark Completed</button>' : ''}
            </div>
          </div>
        </div>
      </div>
    `;

    backdrop.querySelector('.modal-close-btn').addEventListener('click', closeModal);

    const bookBtn = backdrop.querySelector('#btn-book-slot');
    if (bookBtn) {
      bookBtn.addEventListener('click', () => {
        if (drv.slotsFilled < drv.slotsTotal) {
          drv.slotsFilled += 1;
          if (drv.slotsFilled === drv.slotsTotal) {
            drv.stage = 'Offers Pending';
          }
          renderCollegeDashboard();
          renderBody();
        }
      });
    }

    const completeBtn = backdrop.querySelector('#btn-complete-drive');
    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        drv.stage = 'Completed';
        drv.slotsFilled = drv.slotsTotal;
        COLLEGE_DATA.activityFeed.unshift({
          text: `Marked ${drv.company} campus drive as Completed`,
          time: 'Just now'
        });
        closeModal();
        renderCollegeDashboard();
      });
    }
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.body.appendChild(backdrop);
  renderBody();
}

/**
 * Opens modal in College Portal to assign a Company project/internship to a Student
 */
function openCollegeAssignProjectModal(oppId) {
  const opp = (COMPANY_DATA.opportunities || []).find(o => o.id === oppId);
  if (!opp) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  function closeModal() {
    backdrop.remove();
  }

  const studentSuggestions = (COLLEGE_DATA.students || [])
    .map(s => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.email || s.department || '')}</option>`)
    .join('');

  backdrop.innerHTML = `
    <div class="student-modal" role="dialog" aria-modal="true" aria-labelledby="college-assign-opp-title">
      <div class="student-modal-header">
        <div>
          <span class="quiz-course-tag">COLLEGE PORTAL · ASSIGN TO STUDENT</span>
          <h3 class="student-modal-title" id="college-assign-opp-title">${escapeHtml(opp.title)}</h3>
        </div>
        <button type="button" class="modal-close-btn" aria-label="Close modal">✕</button>
      </div>
      <form id="college-assign-opp-form" class="student-modal-body">
        <div class="college-form-grid">
          <div class="college-form-field">
            <label for="college-assign-student">Select or Enter Student Name</label>
            <input type="text" id="college-assign-student" class="college-form-input" list="college-student-datalist" value="${escapeHtml(opp.student || '')}" placeholder="e.g. Student or registered student name" required>
            <datalist id="college-student-datalist">
              ${studentSuggestions}
              <option value="Student">Demo Student Portal</option>
            </datalist>
          </div>
          <div class="college-form-field">
            <label for="college-assign-note">College Faculty Instructions (optional)</label>
            <textarea id="college-assign-note" class="college-form-input" rows="2" placeholder="Add milestone guidance or faculty mentor notes..."></textarea>
          </div>
        </div>
        <div class="quiz-modal-footer">
          <span class="quiz-progress-label">Syncs immediately with Student &amp; Company Portals</span>
          <button type="submit" class="btn-minimal-action primary">Assign to Student</button>
        </div>
      </form>
    </div>
  `;

  backdrop.querySelector('.modal-close-btn').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  backdrop.querySelector('#college-assign-opp-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const studentName = backdrop.querySelector('#college-assign-student').value.trim();
    const note = backdrop.querySelector('#college-assign-note').value.trim();
    if (!studentName) return;

    const matched = (COLLEGE_DATA.students || []).find(
      s => s.name && s.name.toLowerCase() === studentName.toLowerCase()
    );

    opp.student = studentName;
    opp.studentEmail = matched && matched.email ? matched.email : '';
    opp.assignedByCollege = true;
    opp.stage = opp.progress >= 100 ? 'Completed' : (opp.progress > 0 ? 'In Progress' : 'Assigned to Student');

    COMPANY_DATA.activities.unshift({
      id: `act-${Date.now()}`,
      opportunityId: opp.id,
      student: studentName,
      type: opp.type,
      title: opp.title,
      action: `College (${opp.college || COLLEGE_DATA.institution}) assigned ${opp.type.toLowerCase()} to ${studentName}`,
      progress: opp.progress || 0,
      time: 'Just now',
      details: note || opp.description
    });

    COLLEGE_DATA.activityFeed.unshift({
      text: `Assigned "${opp.title}" to ${studentName}`,
      time: 'Just now'
    });

    savePersistedCompanyData();
    closeModal();
    renderCollegeDashboard();
  });

  document.body.appendChild(backdrop);
}

/**
 * Opens modal in Student Portal to submit milestone progress on a College-assigned project/internship
 */
function openStudentProjectUpdateModal(oppId) {
  const opp = (COMPANY_DATA.opportunities || []).find(o => o.id === oppId);
  if (!opp) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'student-modal-backdrop';

  function closeModal() {
    backdrop.remove();
  }

  backdrop.innerHTML = `
    <div class="student-modal" role="dialog" aria-modal="true" aria-labelledby="student-update-opp-title">
      <div class="student-modal-header">
        <div>
          <span class="quiz-course-tag">STUDENT PORTAL · MILESTONE UPDATE</span>
          <h3 class="student-modal-title" id="student-update-opp-title">${escapeHtml(opp.title)}</h3>
        </div>
        <button type="button" class="modal-close-btn" aria-label="Close modal">✕</button>
      </div>
      <form id="student-update-opp-form" class="student-modal-body">
        <div class="college-form-grid">
          <div class="college-form-field">
            <label for="student-opp-progress">Completion Progress (%)</label>
            <input type="number" id="student-opp-progress" class="college-form-input" min="0" max="100" step="5" value="${Number(opp.progress || 0)}" required>
          </div>
          <div class="college-form-field">
            <label for="student-opp-note">Milestone / Deliverable Summary</label>
            <textarea id="student-opp-note" class="college-form-input" rows="3" placeholder="Describe what you completed or share your repo/demo link..." required></textarea>
          </div>
        </div>
        <div class="quiz-modal-footer">
          <span class="quiz-progress-label">Syncs live with College &amp; Company Portals</span>
          <button type="submit" class="btn-minimal-action primary">Submit Update</button>
        </div>
      </form>
    </div>
  `;

  backdrop.querySelector('.modal-close-btn').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  backdrop.querySelector('#student-update-opp-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const rawPct = Number(backdrop.querySelector('#student-opp-progress').value);
    const pct = Math.max(0, Math.min(100, Number.isFinite(rawPct) ? rawPct : 0));
    const note = backdrop.querySelector('#student-opp-note').value.trim();
    if (!note) return;

    opp.progress = pct;
    if (pct >= 100) {
      opp.status = 'Completed';
      opp.stage = 'Completed';
    } else if (pct > 0) {
      opp.status = 'Active';
      opp.stage = 'In Progress';
    } else {
      opp.status = 'Active';
      opp.stage = 'Assigned to Student';
    }

    COMPANY_DATA.activities.unshift({
      id: `act-${Date.now()}`,
      opportunityId: opp.id,
      student: opp.student || 'Student',
      type: opp.type,
      title: opp.title,
      action: `${opp.student || 'Student'} updated progress to ${pct}%`,
      progress: pct,
      time: 'Just now',
      details: note
    });

    COLLEGE_DATA.activityFeed.unshift({
      text: `${opp.student || 'Student'} updated "${opp.title}" to ${pct}%`,
      time: 'Just now'
    });

    savePersistedCompanyData();
    closeModal();
    renderStudentDashboard();
  });

  document.body.appendChild(backdrop);
}

/**
 * Handles Sign Out action
 */
function initSignOut() {
  const signoutBtn = document.getElementById('btn-signout');
  if (!signoutBtn) return;

  signoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    sessionStorage.removeItem('edunova_role');
    sessionStorage.removeItem('edunova_email');
    sessionStorage.removeItem('edunova_authenticated');
    window.location.href = 'login.html';
  });
}
