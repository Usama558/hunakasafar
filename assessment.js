/* ============================================================
   Hunar Ka Safar — Assessment Engine
   48 questions · 8 per RIASEC type · Roman Urdu / English mix
   ============================================================ */
(function () {
  'use strict';

  /* ---- 48 Questions: { t: type, q: text } ---- */
  const QUESTIONS = [
    // ---- R: Realistic (hands-on, tools, machines, outdoors) ----
    { t: 'R', q: 'Mujhe apne haathon se cheezein banana ya theek karna pasand hai.' },
    { t: 'R', q: 'Machines, engines ya tools ke saath kaam karna mujhe maza deta hai.' },
    { t: 'R', q: 'Main andar baithne ke bajaye bahar, field mein kaam karna pasand karta hoon.' },
    { t: 'R', q: 'Koi cheez kharab ho jaye to main usse khud kholna aur theek karna chahta hoon.' },
    { t: 'R', q: 'Physical kaam — building, construction ya wiring — mujhe interesting lagta hai.' },
    { t: 'R', q: 'Mujhe sports, hiking ya physical activities mein hissa lena acha lagta hai.' },
    { t: 'R', q: 'Theory se zyada practical, haath se karne wala kaam mujhe samajh aata hai.' },
    { t: 'R', q: 'Electronics, cars ya gadgets ka andruni system jaanna mujhe pasand hai.' },

    // ---- I: Investigative (think, research, analyze) ----
    { t: 'I', q: 'Mujhe mushkil sawalon aur paheliyon ko hal karna acha lagta hai.' },
    { t: 'I', q: '"Yeh aisa kyun hota hai?" — yeh sawal mujhe hamesha pareshan karta hai.' },
    { t: 'I', q: 'Science aur research ke topics mujhe ghanton tak engaged rakhte hain.' },
    { t: 'I', q: 'Main kisi cheez ko maanne se pehle data aur logic dekhna chahta hoon.' },
    { t: 'I', q: 'Numbers, patterns aur analysis mein mujhe sukoon milta hai.' },
    { t: 'I', q: 'Mujhe naye ideas par research karna aur unhe samajhna pasand hai.' },
    { t: 'I', q: 'Experiment karna aur natije nikaalna mujhe excite karta hai.' },
    { t: 'I', q: 'Main akele baith kar kisi complex problem par sochna enjoy karta hoon.' },

    // ---- A: Artistic (create, design, express) ----
    { t: 'A', q: 'Mujhe drawing, design ya kuch naya create karna pasand hai.' },
    { t: 'A', q: 'Main apne ideas ko creative tareeqe se express karna chahta hoon.' },
    { t: 'A', q: 'Music, art, likhai ya film meri rooh ko chhoote hain.' },
    { t: 'A', q: 'Rules aur structure se zyada mujhe azaadi se kaam karna acha lagta hai.' },
    { t: 'A', q: 'Mujhe colors, shapes aur aesthetics par dhyan dena pasand hai.' },
    { t: 'A', q: 'Main aisi cheezein banana chahta hoon jo log dekh kar "wow" kahein.' },
    { t: 'A', q: 'Kahaniyan, poetry ya content likhna mujhe enjoyable lagta hai.' },
    { t: 'A', q: 'Mujhe naye, original ideas sochne mein maza aata hai.' },

    // ---- S: Social (help, teach, care) ----
    { t: 'S', q: 'Doosron ki madad karna mujhe andar se khushi deta hai.' },
    { t: 'S', q: 'Mujhe logon ko sikhana ya samjhana acha lagta hai.' },
    { t: 'S', q: 'Jab koi pareshan ho to log aksar mujhse mashwara lete hain.' },
    { t: 'S', q: 'Team mein logon ke saath mil kar kaam karna mujhe pasand hai.' },
    { t: 'S', q: 'Main kisi ki zindagi mein positive farq laana chahta hoon.' },
    { t: 'S', q: 'Logon ke jazbaat samajhna mere liye asaan hai.' },
    { t: 'S', q: 'Community ya volunteer kaam mujhe ma‘nakhez lagta hai.' },
    { t: 'S', q: 'Mujhe logon se baat-cheet aur unke maslay sunna acha lagta hai.' },

    // ---- E: Enterprising (lead, persuade, business) ----
    { t: 'E', q: 'Mujhe kisi team ya project ko lead karna pasand hai.' },
    { t: 'E', q: 'Main logon ko apne ideas par convince kar leta hoon.' },
    { t: 'E', q: 'Business shuru karna ya paisa kamaana mujhe excite karta hai.' },
    { t: 'E', q: 'Mujhe bade goals set karna aur unhe achieve karna acha lagta hai.' },
    { t: 'E', q: 'Risk lena aur naye mauqe dhoondna mujhe daraata nahi.' },
    { t: 'E', q: 'Main competition mein aage rehna pasand karta hoon.' },
    { t: 'E', q: 'Logon ko motivate karna aur direction dena mujhe natural lagta hai.' },
    { t: 'E', q: 'Mujhe deals, negotiation aur convincing mein maza aata hai.' },

    // ---- C: Conventional (organize, data, structure) ----
    { t: 'C', q: 'Mujhe cheezon ko organize aur tarteeb mein rakhna pasand hai.' },
    { t: 'C', q: 'Clear rules aur structure mein kaam karna mujhe comfortable lagta hai.' },
    { t: 'C', q: 'Numbers, records aur details ke saath kaam karna mujhe acha lagta hai.' },
    { t: 'C', q: 'Main plan bana kar, step by step kaam karna pasand karta hoon.' },
    { t: 'C', q: 'Spreadsheets, budgets ya accounts sambhalna mujhe asaan lagta hai.' },
    { t: 'C', q: 'Mujhe accuracy aur har cheez perfect rakhna important lagta hai.' },
    { t: 'C', q: 'Routine aur predictable kaam mujhe stress nahi deta.' },
    { t: 'C', q: 'Main deadlines aur responsibilities ko seriously poora karta hoon.' }
  ];

  const TYPE_LABEL = {
    R: 'REALISTIC', I: 'INVESTIGATIVE', A: 'ARTISTIC',
    S: 'SOCIAL', E: 'ENTERPRISING', C: 'CONVENTIONAL'
  };

  const ANSWERS = [
    { v: 1, label: 'Bilkul nahi' },
    { v: 2, label: 'Nahi' },
    { v: 3, label: 'Theek hai' },
    { v: 4, label: 'Haan' },
    { v: 5, label: 'Bilkul haan' }
  ];

  const STORE_KEY = 'hks_assessment';

  /* ---- State ---- */
  let state = {
    user: { name: '', email: '', age: '' },
    answers: new Array(QUESTIONS.length).fill(null),
    current: 0
  };

  /* ---- Restore saved progress ---- */
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && Array.isArray(saved.answers)) state = Object.assign(state, saved);
  } catch (e) { /* ignore */ }

  const save = () => localStorage.setItem(STORE_KEY, JSON.stringify(state));

  /* ---- Pre-fill from URL params ---- */
  const params = new URLSearchParams(window.location.search);
  ['name', 'email'].forEach((k) => {
    if (params.get(k)) state.user[k] = params.get(k);
  });

  /* ---- Elements ---- */
  const gate = document.getElementById('gate');
  const gateForm = document.getElementById('gateForm');
  const qCard = document.getElementById('qCard');
  const qType = document.getElementById('qType');
  const qText = document.getElementById('qText');
  const optsEl = document.getElementById('opts');
  const qBack = document.getElementById('qBack');
  const pfFill = document.getElementById('pfFill');
  const atCount = document.getElementById('atCount');
  const qCur = document.getElementById('qCur');

  if (state.user.name) document.getElementById('gName').value = state.user.name;
  if (state.user.email) document.getElementById('gEmail').value = state.user.email;

  /* ---- Gate submit -> begin test ---- */
  gateForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.user.name = document.getElementById('gName').value.trim();
    state.user.email = document.getElementById('gEmail').value.trim();
    state.user.age = document.getElementById('gAge').value.trim();
    save();
    gate.style.display = 'none';
    qCard.style.display = 'block';
    atCount.style.display = 'block';
    // resume at first unanswered
    const firstUnanswered = state.answers.findIndex((a) => a === null);
    state.current = firstUnanswered === -1 ? 0 : firstUnanswered;
    renderQuestion();
  });

  /* ---- Render a question ---- */
  function renderQuestion() {
    const i = state.current;
    const item = QUESTIONS[i];
    qType.textContent = TYPE_LABEL[item.t];
    qText.textContent = item.q;
    qCur.textContent = i + 1;
    pfFill.style.width = ((i) / QUESTIONS.length) * 100 + '%';

    optsEl.innerHTML = '';
    ANSWERS.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt-card' + (state.answers[i] === opt.v ? ' sel' : '');
      btn.innerHTML = '<span class="dot"></span><span>' + opt.label + '</span>';
      btn.addEventListener('click', () => selectAnswer(opt.v));
      optsEl.appendChild(btn);
    });

    qBack.disabled = i === 0;
  }

  /* ---- Select answer + auto-advance ---- */
  function selectAnswer(value) {
    const i = state.current;
    state.answers[i] = value;
    save();
    // visual feedback
    [...optsEl.children].forEach((c) => c.classList.remove('sel'));
    const idx = ANSWERS.findIndex((a) => a.v === value);
    if (optsEl.children[idx]) optsEl.children[idx].classList.add('sel');

    setTimeout(() => {
      if (i < QUESTIONS.length - 1) {
        state.current = i + 1;
        renderQuestion();
      } else {
        finish();
      }
    }, 300);
  }

  /* ---- Back ---- */
  qBack.addEventListener('click', () => {
    if (state.current > 0) {
      state.current -= 1;
      save();
      renderQuestion();
    }
  });

  /* ---- Finish: score + redirect ---- */
  function finish() {
    pfFill.style.width = '100%';
    const scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    QUESTIONS.forEach((item, idx) => {
      scores[item.t] += state.answers[idx] || 0;
    });

    // 3-letter code = top 3 types
    const code = Object.keys(scores)
      .sort((a, b) => scores[b] - scores[a])
      .slice(0, 3)
      .join('');

    // persist full result
    const result = {
      code: code,
      scores: scores,
      user: state.user,
      completedAt: Date.now()
    };
    localStorage.setItem('hks_result', JSON.stringify(result));

    const out = new URLSearchParams();
    out.set('code', code);
    if (state.user.name) out.set('name', state.user.name);
    Object.keys(scores).forEach((k) => out.set(k.toLowerCase(), scores[k]));

    setTimeout(() => {
      window.location.href = 'results.html?' + out.toString();
    }, 350);
  }
})();
