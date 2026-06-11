/* ============================================================
   Hunar Ka Safar — Career Library (search + filter + expand)
   ============================================================ */
(function () {
  'use strict';

  const CAREERS = [
    { name: 'Software Engineer', code: 'RIC', edu: 'BS CS · FAST / NUST', sal: 'PKR 120k–600k/mo', desc: 'Applications aur systems design aur build karna. Pakistan ki sabse tezi se barhti field — local aur remote, dono mein bharpoor demand. Logic aur creativity ka behtareen mix.' },
    { name: 'Data Analyst', code: 'IRC', edu: 'BS Data Science · FAST', sal: 'PKR 100k–450k/mo', desc: 'Data se patterns nikaalna aur business decisions mein madad. Har industry — banking, telecom, e-commerce — ko ab data analysts chahiye. Numbers aur insight ke shaukeen logon ke liye.' },
    { name: 'Data Scientist', code: 'IRC', edu: 'BS DS / Stats · ITU', sal: 'PKR 150k–700k/mo', desc: 'Machine learning aur statistics se predictions banana. Pakistan mein abhi rare skill — isliye salary high. Strong math aur coding chahiye.' },
    { name: 'Clinical Psychologist', code: 'IAS', edu: 'MS Psychology · GCU / PU', sal: 'PKR 80k–300k/mo', desc: 'Logon ki mental health aur behaviour samajhna aur treat karna. Pakistan mein awareness barhne ke saath demand bhi barh rahi hai. Empathy aur analysis dono chahiye.' },
    { name: 'Doctor (MBBS)', code: 'SIA', edu: 'MBBS · KEMU / AKU', sal: 'PKR 100k–800k/mo', desc: 'Bimariyon ki tashkhees aur ilaaj. Sabse respected profession, lekin mehnat aur saal bhi sabse zyada. Sabar, ilm aur logon ki khidmat ka jazba zaroori.' },
    { name: 'Civil Engineer', code: 'RCI', edu: 'BE Civil · UET / NUST', sal: 'PKR 80k–350k/mo', desc: 'Buildings, roads, bridges design aur supervise karna. CPEC aur construction boom ke saath solid demand. Field aur office dono ka kaam.' },
    { name: 'Mechanical Engineer', code: 'RIC', edu: 'BE Mechanical · GIKI / UET', sal: 'PKR 90k–380k/mo', desc: 'Machines, engines aur manufacturing systems design karna. Industry, automotive aur energy sector mein mauqe. Practical, hands-on logon ke liye.' },
    { name: 'Electrical Engineer', code: 'RIC', edu: 'BE Electrical · UET / NUST', sal: 'PKR 90k–400k/mo', desc: 'Power systems, electronics aur circuits ka kaam. Energy sector aur tech dono mein scope. Strong physics aur math base chahiye.' },
    { name: 'Architect', code: 'ASI', edu: 'B.Arch · NCA / UET', sal: 'PKR 90k–400k/mo', desc: 'Imaraton ka design jo khoobsurat bhi ho aur functional bhi. Creativity, technical knowledge aur client management ka mix. 5-saala degree.' },
    { name: 'Graphic Designer', code: 'AIR', edu: 'BFA / BS Design · NCA', sal: 'PKR 60k–250k/mo', desc: 'Visuals, branding aur digital content design karna. Freelancing aur agencies mein bharpoor mauqe. Creativity aur software skills chahiye.' },
    { name: 'UX/UI Designer', code: 'AIR', edu: 'BS Design / HCI · FAST', sal: 'PKR 100k–450k/mo', desc: 'Apps aur websites ka aisa design jo use karna asaan ho. Tech industry ki fast-growing role. Creativity + user empathy + research.' },
    { name: 'Motion / 3D Designer', code: 'AIR', edu: 'BS Multimedia · SZABIST', sal: 'PKR 80k–380k/mo', desc: 'Animation, video graphics aur 3D content banana. Media, gaming aur advertising mein demand. Patience aur strong visual sense.' },
    { name: 'Lawyer / Advocate', code: 'ESC', edu: 'LLB · LUMS / Punjab Uni', sal: 'PKR 70k–500k/mo', desc: 'Logon ki qanooni numaindgi aur mashwara. Corporate, criminal ya civil — kayi raaste. Strong communication aur logical reasoning zaroori.' },
    { name: 'Chartered Accountant (CA)', code: 'CSE', edu: 'CA · ICAP', sal: 'PKR 90k–700k/mo', desc: 'Accounts, audit aur financial reporting. Pakistan mein highly respected aur well-paid. Mushkil exams, lekin career security top-class.' },
    { name: 'ACCA Professional', code: 'CSE', edu: 'ACCA · SKANS / institutes', sal: 'PKR 100k–600k/mo', desc: 'International accounting qualification. MNCs aur Gulf mein bhi qadar. CA se thoda flexible route, global recognition ke saath.' },
    { name: 'Entrepreneur / Founder', code: 'EAI', edu: 'BBA · LUMS / IBA', sal: 'PKR variable–unlimited', desc: 'Apna business shuru karna aur barhana. Sabse zyada risk aur sabse zyada potential. Vision, hustle aur risk lene ki himmat chahiye.' },
    { name: 'Product Manager', code: 'EAI', edu: 'BBA / BS CS · LUMS', sal: 'PKR 200k–900k/mo', desc: 'Tech products ki strategy aur team coordinate karna. Business + tech + people skills ka junction. Startups aur big tech dono mein hot role.' },
    { name: 'Marketing Manager', code: 'EAS', edu: 'BBA Marketing · IBA', sal: 'PKR 100k–450k/mo', desc: 'Brands ko grow karna — campaigns, social media aur strategy. Creativity aur analytics ka mix. Har company ko chahiye.' },
    { name: 'Financial Analyst', code: 'CIE', edu: 'BBA Finance · LUMS', sal: 'PKR 110k–480k/mo', desc: 'Investments, budgets aur financial data analyze karna. Banking aur corporate sector mein strong demand. Numbers aur judgement.' },
    { name: 'Pharmacist', code: 'ICR', edu: 'Pharm-D · PU / UVAS', sal: 'PKR 80k–320k/mo', desc: 'Davaiyon ka ilm — hospitals, industry ya retail. Medical field ka stable aur respected raasta. 5-saala Pharm-D degree.' },
    { name: 'Dentist (BDS)', code: 'SIR', edu: 'BDS · de’Montmorency / AKU', sal: 'PKR 90k–500k/mo', desc: 'Daanton ki health aur treatment. MBBS jaisa respected, apni practice ka mauqa. Precision aur patient care zaroori.' },
    { name: 'Architect Engineer (Urban Planner)', code: 'ICR', edu: 'BS City Planning · UET', sal: 'PKR 90k–320k/mo', desc: 'Shehron aur communities ki planning. Government aur development sector mein scope. Analysis aur design dono.' },
    { name: 'Journalist / Content Writer', code: 'AIS', edu: 'BS Mass Comm · BNU / PU', sal: 'PKR 50k–250k/mo', desc: 'Kahaniyan, news aur content likhna. Digital media boom ke saath freelancing ke bharpoor mauqe. Strong language aur curiosity.' },
    { name: 'Teacher / Educator', code: 'SEC', edu: 'B.Ed / BS · AIOU / PU', sal: 'PKR 55k–230k/mo', desc: 'Agli nasl ko sikhana aur banana. Stable, meaningful aur respected. Sabar aur communication ka jazba zaroori.' },
    { name: 'HR Manager', code: 'SEC', edu: 'BBA / MBA HR · IBA', sal: 'PKR 100k–450k/mo', desc: 'Logon ko hire karna, train karna aur manage karna. Har organization ki backbone. People skills + organization.' },
    { name: 'Cybersecurity Analyst', code: 'RIC', edu: 'BS Cybersecurity · Air Uni', sal: 'PKR 130k–500k/mo', desc: 'Systems ko hackers se bachana. Globally booming field, Pakistan mein abhi shortage. Curiosity aur problem-solving.' },
    { name: 'Network / Cloud Engineer', code: 'RIC', edu: 'BS IT · PUCIT / NUST', sal: 'PKR 100k–420k/mo', desc: 'Networks aur cloud infrastructure manage karna. Remote jobs aur certifications ke saath fast growth. Technical aur detail-oriented.' },
    { name: 'Biomedical Engineer', code: 'ICR', edu: 'BE Biomedical · NUST / Riphah', sal: 'PKR 110k–420k/mo', desc: 'Medical devices aur healthcare tech design. Engineering aur medicine ka pul. Innovative aur analytical logon ke liye.' },
    { name: 'Civil Servant (CSS Officer)', code: 'ESC', edu: 'Any Bachelor + CSS · FPSC', sal: 'PKR 100k–500k/mo', desc: 'Mulk ki khidmat — administration, foreign service ya police. Izzat, ikhtiyar aur impact. Mushkil exam, lekin behtareen career.' },
    { name: 'Nutritionist / Dietitian', code: 'SIA', edu: 'BS Human Nutrition · UVAS', sal: 'PKR 60k–260k/mo', desc: 'Sehatmand khanay aur lifestyle ka mashwara. Health awareness ke saath barhti field. Science + people skills.' },
    { name: 'Pilot', code: 'RIE', edu: 'CPL · PIA / private academies', sal: 'PKR 200k–1.2M/mo', desc: 'Jahaaz urana — duniya tumhare qadmon mein. Mehnga training, lekin high reward. Focus, discipline aur fitness zaroori.' },
    { name: 'Actuary', code: 'ICE', edu: 'BS Actuarial Sci · IBA / PU', sal: 'PKR 150k–800k/mo', desc: 'Risk aur insurance ki math — duniya ki sabse high-paying skill. Pakistan mein rare. Strong math aur patience.' }
  ];

  const grid = document.getElementById('libGrid');
  const search = document.getElementById('careerSearch');
  const pills = document.getElementById('filterPills');
  let activeFilter = 'all';

  const chevron = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><path d="M6 9l6 6 6-6"/></svg>';

  function render() {
    const q = search.value.trim().toLowerCase();
    const list = CAREERS.filter((c) => {
      const matchFilter = activeFilter === 'all' || c.code[0] === activeFilter;
      const matchSearch = !q ||
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.edu.toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });

    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = '<div class="no-results">Koi career nahi mila — doosra lafz try karo. 🔍</div>';
      return;
    }

    list.forEach((c) => {
      const card = document.createElement('div');
      card.className = 'lib-card';
      card.innerHTML =
        '<div class="lc-top"><h3>' + c.name + '</h3><span class="lc-code">' + c.code + '</span></div>' +
        '<p class="lc-edu">' + c.edu + '</p>' +
        '<p class="lc-sal">' + c.sal + '</p>' +
        '<span class="lc-toggle">Tafseel dekho ' + chevron + '</span>' +
        '<p class="lc-desc">' + c.desc + '</p>';
      card.addEventListener('click', () => card.classList.toggle('open'));
      grid.appendChild(card);
    });
  }

  search.addEventListener('input', render);

  pills.addEventListener('click', (e) => {
    const btn = e.target.closest('.fpill');
    if (!btn) return;
    pills.querySelectorAll('.fpill').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.getAttribute('data-filter');
    render();
  });

  render();
})();
