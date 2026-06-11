/* ============================================================
   Hunar Ka Safar — Results Engine
   Reads ?code=IAS&name=...&r=..&i=.. (scores), renders result
   ============================================================ */
(function () {
  'use strict';

  /* ---- Type meta ---- */
  const TYPE = {
    R: { name: 'Realistic', label: 'The Builder' },
    I: { name: 'Investigative', label: 'The Thinker' },
    A: { name: 'Artistic', label: 'The Creator' },
    S: { name: 'Social', label: 'The Helper' },
    E: { name: 'Enterprising', label: 'The Leader' },
    C: { name: 'Conventional', label: 'The Organizer' }
  };

  /* ---- Personality descriptions per top type ---- */
  const DESC = {
    R: {
      strengths: ['Practical aur haath se kaam karne wale', 'Mushkil cheezein theek karne mein mahir', 'Reliable aur down-to-earth', 'Physical stamina aur focus'],
      env: ['Workshops, labs ya field sites', 'Tools aur machines ke saath', 'Outdoor ya hands-on settings', 'Clear, tangible results wala kaam'],
      learn: ['Karke seekhna (learning by doing)', 'Demos aur practical examples', 'Real-world projects', 'Step-by-step physical practice']
    },
    I: {
      strengths: ['Gehri soch aur analysis', 'Curiosity aur research ka shauq', 'Logical problem-solving', 'Independent kaam karne ki salahiyat'],
      env: ['Research labs ya quiet spaces', 'Data aur ideas ke saath', 'Kam supervision, zyada azaadi', 'Intellectually challenging kaam'],
      learn: ['Concepts ko deeply samajhna', 'Reading aur self-study', 'Sawal pooch kar seekhna', 'Theory ko logic se jodna']
    },
    A: {
      strengths: ['Creativity aur original soch', 'Strong aesthetic sense', 'Self-expression aur imagination', 'Naye ideas generate karna'],
      env: ['Open, flexible creative spaces', 'Kam rules, zyada freedom', 'Studios, media ya design houses', 'Variety aur novelty wala kaam'],
      learn: ['Visual aur hands-on creating', 'Experiment aur exploration', 'Personal projects', 'Inspiration se seekhna']
    },
    S: {
      strengths: ['Doosron ko samajhna aur empathy', 'Behtareen communication', 'Teaching aur mentoring', 'Logon ko support dena'],
      env: ['Schools, hospitals, NGOs', 'Team-based, people-facing roles', 'Collaborative culture', 'Meaningful, helpful kaam'],
      learn: ['Discussion aur group work', 'Doosron ko sikha kar seekhna', 'Real-life human examples', 'Mentorship ke zariye']
    },
    E: {
      strengths: ['Leadership aur initiative', 'Persuasion aur confidence', 'Goal-driven aur ambitious', 'Risk lene ki himmat'],
      env: ['Business, sales ya startups', 'Fast-paced, competitive spaces', 'Leadership positions', 'Targets aur rewards wala kaam'],
      learn: ['Challenges aur competition se', 'Real stakes wale projects', 'Networking aur doing', 'Goal-oriented practice']
    },
    C: {
      strengths: ['Organization aur accuracy', 'Detail aur consistency', 'Reliable aur disciplined', 'Systems aur processes mein mahir'],
      env: ['Offices, banks, firms', 'Structured, clear-rules culture', 'Data aur records ke saath', 'Stable, predictable settings'],
      learn: ['Step-by-step structured learning', 'Clear instructions aur checklists', 'Repetition aur practice', 'Organized notes se']
    }
  };

  /* ---- Career matching: 12+ codes ---- */
  const CAREERS = {
    IAS: [
      { name: 'Clinical Psychologist', fit: 95, edu: 'BS/MS Psychology · GCU / NUST', sal: 'PKR 80k–300k/mo' },
      { name: 'UX Researcher', fit: 90, edu: 'BS HCI / Psychology · FAST', sal: 'PKR 120k–400k/mo' },
      { name: 'Content Strategist', fit: 86, edu: 'BS Media / Mass Comm · BNU', sal: 'PKR 70k–250k/mo' },
      { name: 'Academic Researcher', fit: 84, edu: 'MPhil / PhD · QAU', sal: 'PKR 90k–350k/mo' },
      { name: 'Counsellor / Therapist', fit: 88, edu: 'MS Clinical Psych · PU', sal: 'PKR 75k–280k/mo' },
      { name: 'Data Storyteller', fit: 82, edu: 'BS Data Science · ITU', sal: 'PKR 100k–420k/mo' }
    ],
    RIC: [
      { name: 'Software Engineer', fit: 96, edu: 'BS CS · FAST / NUST', sal: 'PKR 120k–600k/mo' },
      { name: 'DevOps Engineer', fit: 90, edu: 'BS CS / SE · GIKI', sal: 'PKR 150k–650k/mo' },
      { name: 'Network Engineer', fit: 86, edu: 'BS Computer Eng · UET', sal: 'PKR 90k–350k/mo' },
      { name: 'Cybersecurity Analyst', fit: 88, edu: 'BS Cybersecurity · Air Uni', sal: 'PKR 130k–500k/mo' },
      { name: 'Embedded Systems Engineer', fit: 84, edu: 'BE Electrical · NUST', sal: 'PKR 100k–380k/mo' },
      { name: 'Database Administrator', fit: 80, edu: 'BS IT · PUCIT', sal: 'PKR 90k–340k/mo' }
    ],
    ASI: [
      { name: 'Architect', fit: 95, edu: 'B.Arch · NCA / UET', sal: 'PKR 90k–400k/mo' },
      { name: 'Interior Designer', fit: 90, edu: 'BS Interior Design · NCA', sal: 'PKR 70k–300k/mo' },
      { name: 'Urban Planner', fit: 84, edu: 'BS City Planning · UET', sal: 'PKR 90k–320k/mo' },
      { name: 'Landscape Designer', fit: 82, edu: 'B.Arch · NCA', sal: 'PKR 80k–280k/mo' },
      { name: 'Product Designer', fit: 86, edu: 'BS Design · IVS', sal: 'PKR 100k–400k/mo' },
      { name: 'Set / Exhibition Designer', fit: 80, edu: 'BFA · NCA', sal: 'PKR 60k–250k/mo' }
    ],
    ESC: [
      { name: 'Lawyer / Advocate', fit: 95, edu: 'LLB · LUMS / Punjab Uni', sal: 'PKR 70k–500k/mo' },
      { name: 'Corporate Legal Advisor', fit: 90, edu: 'LLB / LLM · LUMS', sal: 'PKR 120k–600k/mo' },
      { name: 'Public Policy Officer', fit: 84, edu: 'BS Public Policy · IBA', sal: 'PKR 90k–350k/mo' },
      { name: 'HR Manager', fit: 82, edu: 'BBA / MBA HR · IBA', sal: 'PKR 100k–400k/mo' },
      { name: 'Civil Servant (CSS)', fit: 88, edu: 'Any Bachelor + CSS · FPSC', sal: 'PKR 100k–500k/mo' },
      { name: 'Compliance Officer', fit: 80, edu: 'BBA / ACCA · ICAP', sal: 'PKR 110k–450k/mo' }
    ],
    AIR: [
      { name: 'Graphic Designer', fit: 95, edu: 'BFA / BS Design · NCA', sal: 'PKR 60k–250k/mo' },
      { name: 'Motion Designer', fit: 90, edu: 'BS Multimedia · SZABIST', sal: 'PKR 80k–320k/mo' },
      { name: 'Illustrator', fit: 86, edu: 'BFA · NCA / IVS', sal: 'PKR 55k–230k/mo' },
      { name: 'Brand Designer', fit: 84, edu: 'BS Comm Design · IVS', sal: 'PKR 90k–360k/mo' },
      { name: 'Game Artist', fit: 82, edu: 'BS Game Design · FAST', sal: 'PKR 100k–400k/mo' },
      { name: '3D / VFX Artist', fit: 80, edu: 'BS Animation · Arena', sal: 'PKR 90k–380k/mo' }
    ],
    IRC: [
      { name: 'Data Analyst', fit: 96, edu: 'BS Data Science · FAST', sal: 'PKR 100k–450k/mo' },
      { name: 'Data Scientist', fit: 92, edu: 'BS DS / Stats · ITU', sal: 'PKR 150k–700k/mo' },
      { name: 'Business Intelligence Analyst', fit: 88, edu: 'BS CS · NUST', sal: 'PKR 120k–500k/mo' },
      { name: 'Actuary', fit: 84, edu: 'BS Actuarial Sci · IBA', sal: 'PKR 150k–800k/mo' },
      { name: 'Financial Analyst', fit: 82, edu: 'BBA Finance · LUMS', sal: 'PKR 110k–480k/mo' },
      { name: 'Statistician', fit: 80, edu: 'BS Statistics · QAU', sal: 'PKR 90k–360k/mo' }
    ],
    EAI: [
      { name: 'Entrepreneur / Founder', fit: 95, edu: 'BBA · LUMS / IBA', sal: 'PKR variable–unlimited' },
      { name: 'Product Manager', fit: 90, edu: 'BBA / BS CS · LUMS', sal: 'PKR 200k–900k/mo' },
      { name: 'Marketing Strategist', fit: 86, edu: 'BBA Marketing · IBA', sal: 'PKR 100k–450k/mo' },
      { name: 'Growth / Sales Lead', fit: 84, edu: 'BBA · SZABIST', sal: 'PKR 120k–600k/mo' },
      { name: 'Brand Manager', fit: 82, edu: 'BBA / MBA · LUMS', sal: 'PKR 150k–550k/mo' },
      { name: 'Startup Consultant', fit: 80, edu: 'BBA / MBA · IBA', sal: 'PKR 130k–600k/mo' }
    ],
    SIA: [
      { name: 'Doctor (MBBS)', fit: 95, edu: 'MBBS · KEMU / AKU', sal: 'PKR 100k–800k/mo' },
      { name: 'Psychiatrist', fit: 90, edu: 'MBBS + FCPS Psych · CPSP', sal: 'PKR 200k–900k/mo' },
      { name: 'Physiotherapist', fit: 86, edu: 'DPT · Riphah / DUHS', sal: 'PKR 70k–300k/mo' },
      { name: 'Nutritionist / Dietitian', fit: 82, edu: 'BS Human Nutrition · UVAS', sal: 'PKR 60k–260k/mo' },
      { name: 'Special-Needs Educator', fit: 84, edu: 'BS Special Education · PU', sal: 'PKR 55k–220k/mo' },
      { name: 'Public Health Specialist', fit: 80, edu: 'MBBS + MPH · AKU', sal: 'PKR 120k–500k/mo' }
    ],
    RCI: [
      { name: 'Civil Engineer', fit: 95, edu: 'BE Civil · UET / NUST', sal: 'PKR 80k–350k/mo' },
      { name: 'Structural Engineer', fit: 90, edu: 'BE Civil · NED', sal: 'PKR 100k–420k/mo' },
      { name: 'Mechanical Engineer', fit: 86, edu: 'BE Mechanical · GIKI', sal: 'PKR 90k–380k/mo' },
      { name: 'Project Engineer', fit: 84, edu: 'BE + PMP · NUST', sal: 'PKR 120k–500k/mo' },
      { name: 'Quantity Surveyor', fit: 82, edu: 'BS QS · NUST', sal: 'PKR 90k–340k/mo' },
      { name: 'Site / Construction Manager', fit: 80, edu: 'BE Civil · UET', sal: 'PKR 110k–450k/mo' }
    ],
    CSE: [
      { name: 'Chartered Accountant (CA)', fit: 96, edu: 'CA · ICAP', sal: 'PKR 90k–700k/mo' },
      { name: 'ACCA Finance Professional', fit: 92, edu: 'ACCA · SKANS', sal: 'PKR 100k–600k/mo' },
      { name: 'Auditor', fit: 88, edu: 'BBA / CA · ICAP', sal: 'PKR 90k–420k/mo' },
      { name: 'Tax Consultant', fit: 84, edu: 'ACCA / CA · ICAP', sal: 'PKR 100k–500k/mo' },
      { name: 'Bank Manager', fit: 82, edu: 'BBA Finance · IBA', sal: 'PKR 120k–550k/mo' },
      { name: 'Financial Controller', fit: 86, edu: 'CA / ACCA · ICAP', sal: 'PKR 200k–800k/mo' }
    ],
    SEC: [
      { name: 'HR Business Partner', fit: 94, edu: 'BBA / MBA HR · IBA', sal: 'PKR 100k–450k/mo' },
      { name: 'Teacher / Educator', fit: 90, edu: 'B.Ed / BS · AIOU', sal: 'PKR 55k–230k/mo' },
      { name: 'Corporate Trainer', fit: 86, edu: 'BBA · SZABIST', sal: 'PKR 90k–380k/mo' },
      { name: 'Social Worker', fit: 82, edu: 'BS Social Work · PU', sal: 'PKR 50k–200k/mo' },
      { name: 'Public Relations Manager', fit: 84, edu: 'BS Mass Comm · BNU', sal: 'PKR 100k–400k/mo' },
      { name: 'NGO Program Manager', fit: 80, edu: 'BS Dev Studies · LUMS', sal: 'PKR 110k–450k/mo' }
    ],
    ICR: [
      { name: 'Research Scientist', fit: 94, edu: 'BS + MPhil · QAU / NUST', sal: 'PKR 100k–400k/mo' },
      { name: 'Biomedical Engineer', fit: 90, edu: 'BE Biomedical · NUST', sal: 'PKR 110k–420k/mo' },
      { name: 'Lab Analyst', fit: 84, edu: 'BS Chemistry · PU', sal: 'PKR 70k–280k/mo' },
      { name: 'Quality Assurance Engineer', fit: 82, edu: 'BS SE · FAST', sal: 'PKR 100k–400k/mo' },
      { name: 'Pharmacist', fit: 86, edu: 'Pharm-D · UVAS / PU', sal: 'PKR 80k–320k/mo' },
      { name: 'Environmental Scientist', fit: 80, edu: 'BS Env Sci · COMSATS', sal: 'PKR 75k–300k/mo' }
    ]
  };

  /* ---- Fallback if exact code missing: use first-letter pool ---- */
  function getCareers(code) {
    if (CAREERS[code]) return CAREERS[code];
    // try any code starting with same first letter
    const firstLetter = code[0];
    const key = Object.keys(CAREERS).find((k) => k[0] === firstLetter);
    return CAREERS[key] || CAREERS.IAS;
  }

  /* ---- Parse params / localStorage ---- */
  const params = new URLSearchParams(window.location.search);
  let code = (params.get('code') || '').toUpperCase();
  let name = params.get('name') || '';
  let scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  ['r', 'i', 'a', 's', 'e', 'c'].forEach((k) => {
    if (params.get(k) !== null) scores[k.toUpperCase()] = parseInt(params.get(k), 10) || 0;
  });

  // fallback to localStorage
  if (!code) {
    try {
      const saved = JSON.parse(localStorage.getItem('hks_result'));
      if (saved) { code = saved.code; name = saved.user && saved.user.name; scores = saved.scores || scores; }
    } catch (e) { /* ignore */ }
  }
  if (!code) { window.location.href = 'assessment.html'; return; }

  const topType = code[0];

  /* ---- Render hero ---- */
  document.getElementById('resCode').textContent = code;
  if (name) document.getElementById('resName').textContent = name + ', tumhara code hai —';
  const tNames = code.split('').map((c) => TYPE[c] && TYPE[c].name).filter(Boolean).join(' · ');
  document.getElementById('resTitle').textContent = tNames + '  —  ' + (TYPE[topType] ? TYPE[topType].label : '');

  /* ---- Score bars (animate from 0) ---- */
  const MAX = 40; // 8 questions x max 5
  const grid = document.getElementById('scoreGrid');
  const order = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
  order.forEach((k) => {
    const pct = Math.round((scores[k] / MAX) * 100);
    const row = document.createElement('div');
    row.className = 'score-row';
    row.innerHTML =
      '<div class="sr-top"><span class="sr-name">' + TYPE[k].name + ' <small>(' + k + ')</small></span>' +
      '<span class="sr-pct">' + pct + '%</span></div>' +
      '<div class="score-track"><div class="score-fill" data-pct="' + pct + '"></div></div>';
    grid.appendChild(row);
  });

  // animate after paint
  requestAnimationFrame(() => {
    setTimeout(() => {
      document.querySelectorAll('.score-fill').forEach((el) => {
        el.style.width = el.getAttribute('data-pct') + '%';
      });
    }, 200);
  });

  /* ---- Description lists ---- */
  const d = DESC[topType] || DESC.I;
  document.getElementById('descHead').textContent = 'Tumhari fitrat: ' + TYPE[topType].name;
  const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>';
  const fill = (id, arr) => {
    document.getElementById(id).innerHTML = arr.map((x) => '<li>' + check + '<span>' + x + '</span></li>').join('');
  };
  fill('strengthsList', d.strengths);
  fill('envList', d.env);
  fill('learnList', d.learn);

  /* ---- Career matches ---- */
  const matchGrid = document.getElementById('matchGrid');
  getCareers(code).forEach((c) => {
    const card = document.createElement('div');
    card.className = 'match-card reveal';
    card.innerHTML =
      '<div class="mc-top"><h3>' + c.name + '</h3>' +
      '<div class="mc-fit"><b>' + c.fit + '%</b><span>fit</span></div></div>' +
      '<p class="mc-edu">' + c.edu + '</p>' +
      '<p class="mc-sal">' + c.sal + '</p>';
    matchGrid.appendChild(card);
  });

  // re-observe newly added reveals
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    matchGrid.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  }

  /* ---- Download placeholder ---- */
  const dl = document.getElementById('downloadBtn');
  if (dl) dl.addEventListener('click', () => {
    alert('Tumhari detailed report jald hi email par bheji jaayegi! 📩\n\n(Yeh ek placeholder hai — PDF export coming soon.)');
  });
})();
