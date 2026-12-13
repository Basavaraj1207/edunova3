/**
 * EDUNOVA — Landing Page Specific JavaScript
 * Nexus Triad interactivity, Three Pillars tab controller, and process stepper.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNexusInteractivity();
  initPillarTabs();
  initProcessStepper();
});

/**
 * Interactive Ecosystem Nexus in Hero Section
 */
function initNexusInteractivity() {
  const nodes = document.querySelectorAll('.nexus-node, .nexus-node-card');
  const readingEl = document.getElementById('telemetry-reading');
  const statusEl = document.getElementById('telemetry-status-text');

  if (!nodes.length || !readingEl || !statusEl) return;

  const nodeData = {
    students: {
      status: 'STUDENT NODE ACTIVE',
      reading: 'Skill Ledger: 14,200 verified credentials / sec'
    },
    colleges: {
      status: 'COLLEGE NODE ACTIVE',
      reading: 'Institutional Sync: 480+ curricula aligned'
    },
    companies: {
      status: 'COMPANY NODE ACTIVE',
      reading: 'Industry Discovery: 3,400+ hiring pipelines open'
    },
    default: {
      status: 'TRI-PILLAR NEXUS ONLINE',
      reading: 'System Latency: 12ms · Integrity: 100%'
    }
  };

  nodes.forEach(node => {
    const role = node.getAttribute('data-nexus-role');

    node.addEventListener('mouseenter', () => {
      nodes.forEach(n => n.classList.remove('nexus-node-active'));
      node.classList.add('nexus-node-active');

      if (nodeData[role]) {
        statusEl.textContent = nodeData[role].status;
        readingEl.textContent = nodeData[role].reading;
      }
    });

    node.addEventListener('mouseleave', () => {
      node.classList.remove('nexus-node-active');
      statusEl.textContent = nodeData.default.status;
      readingEl.textContent = nodeData.default.reading;
    });

    const triggerPillarScroll = () => {
      const targetPillar = document.getElementById(`pillar-${role}`);
      const tabBtn = document.querySelector(`.pillar-tab-btn[data-target="${role}"]`);

      if (tabBtn) tabBtn.click();
      if (targetPillar) {
        const offset = 90;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elemRect = targetPillar.getBoundingClientRect().top;
        const elemPosition = elemRect - bodyRect - offset;
        window.scrollTo({ top: elemPosition, behavior: 'smooth' });
      }
    };

    node.addEventListener('click', triggerPillarScroll);
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerPillarScroll();
      }
    });
  });
}

/**
 * Three Pillars Tabs Switching
 */
function initPillarTabs() {
  const tabButtons = document.querySelectorAll('.pillar-tab-btn');
  const showcases = document.querySelectorAll('.pillar-showcase');

  if (!tabButtons.length || !showcases.length) return;

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');

      // Update button active state
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update showcase visibility
      showcases.forEach(sc => {
        if (sc.id === `pillar-${targetId}`) {
          sc.classList.add('active');
        } else {
          sc.classList.remove('active');
        }
      });
    });
  });
}

/**
 * How It Works Process Step Interaction
 */
function initProcessStepper() {
  const steps = document.querySelectorAll('.process-step-card');
  if (!steps.length) return;

  steps.forEach((step, index) => {
    step.addEventListener('mouseenter', () => {
      steps.forEach(s => s.style.borderColor = '');
      step.style.borderColor = 'var(--emerald-500)';
    });

    step.addEventListener('mouseleave', () => {
      step.style.borderColor = '';
    });
  });
}
