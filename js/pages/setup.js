// setup.js - Onboarding page

class SetupPage {
  constructor() {
    // State persists on the class so re-renders don't lose progress
    if (!SetupPage._s) {
      SetupPage._s = { step:0, answers:{}, skill:'beginner', course:null, qi:0, qa:[] };
    }
  }
  get s() { return SetupPage._s; }

  render(container, params) {
    if (Storage.getSetting('setupCompleted')) { App.navigate('home'); return; }
    if (localStorage.getItem('skip_setup') === 'true') {
      Storage.setSetting('setupCompleted', true); App.navigate('home'); return;
    }
    const steps = [this._s0, this._s1, this._s2, this._s3, this._s4, this._s5];
    const step = Math.min(this.s.step, steps.length - 1);
    const pct = Math.round((step / (steps.length - 1)) * 100);

    container.innerHTML = '';
    const bg = document.createElement('div');
    bg.style.cssText = 'min-height:100vh;display:flex;align-items:center;justify-content:center;' +
      'background:linear-gradient(135deg,var(--accent-primary),var(--accent-secondary));padding:2rem;';
    const inner = document.createElement('div');
    inner.style.cssText = 'max-width:600px;width:100%;';

    const progWrap = document.createElement('div');
    progWrap.style.cssText = 'margin-bottom:1.5rem;text-align:center;';
    progWrap.innerHTML = '<div class="progress-bar" style="height:8px;margin-bottom:0.5rem;">' +
      '<div class="progress-fill" style="width:' + pct + '%;transition:width 0.4s;"></div></div>' +
      '<div style="color:rgba(255,255,255,0.8);font-size:0.875rem;font-weight:600;">Step ' + (step+1) + ' of ' + steps.length + '</div>';
    inner.appendChild(progWrap);

    const card = document.createElement('div');
    card.id = 'setup-card';
    card.style.cssText = 'background:var(--glass-bg);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.2);' +
      'border-radius:var(--radius-xl);padding:2.5rem;text-align:center;box-shadow:var(--shadow-lg);';
    inner.appendChild(card);
    bg.appendChild(inner);
    container.appendChild(bg);

    steps[step].call(this, card);
  }

  _go() { const mc = document.getElementById('main-content'); if (mc) this.render(mc, {}); }

  _s0(card) {
    card.innerHTML = '<div style="font-size:4rem;margin-bottom:1rem;">&#x1F680;</div>' +
      '<h1 style="font-size:2rem;font-weight:700;margin-bottom:0.75rem;">Welcome to CodeLearn!</h1>' +
      '<p style="color:var(--text-secondary);font-size:1.1rem;margin-bottom:2rem;">Let&#x27;s personalize your learning journey.</p>' +
      '<button class="btn btn-primary" id="s-next" style="font-size:1.1rem;padding:0.75rem 2.5rem;">Get Started &#x2192;</button>';
    document.getElementById('s-next').addEventListener('click', () => { this.s.step++; this._go(); });
  }

  _s1(card) {
    const opts = [
      {k:'career', t:'&#x1F4BC; Start a career in tech', d:'Learn skills for software development jobs'},
      {k:'hobby',  t:'&#x1F3A8; Code as a hobby',        d:'Build personal projects and have fun'},
      {k:'school', t:'&#x1F393; School or university',   d:'Supplement your computer science studies'},
      {k:'skills', t:'&#x26A1; Improve existing skills',  d:'Level up your programming knowledge'},
    ];
    this._choice(card, "What's your goal?", "This helps us recommend the best path for you", opts, 'goal');
  }

  _s2(card) {
    const opts = [
      {k:'python',     t:'&#x1F40D; Python',     d:'Great for beginners, data science, automation'},
      {k:'javascript', t:'&#x26A1; JavaScript',  d:'Build websites and web applications'},
      {k:'html',       t:'&#x1F310; HTML & CSS', d:'Create and style web pages'},
      {k:'lua',        t:'&#x1F319; Lua',         d:'Lightweight scripting and game development'},
    ];
    this._choice(card, 'Choose your first course', "You can always learn others later", opts, 'course');
  }

  _s3(card) {
    const course = this.s.course || 'python';
    const qs = this._qs(course);
    const qi = this.s.qi || 0;
    const q = qs[qi];
    card.innerHTML = '';

    const h = document.createElement('h1');
    h.style.cssText = 'font-size:1.5rem;font-weight:700;margin-bottom:0.25rem;';
    h.textContent = 'Quick skill check';
    card.appendChild(h);

    const sub = document.createElement('p');
    sub.style.cssText = 'color:var(--text-secondary);margin-bottom:1.25rem;';
    sub.textContent = 'Question ' + (qi+1) + ' of ' + qs.length + ' — ' + course;
    card.appendChild(sub);

    const qtext = document.createElement('p');
    qtext.style.cssText = 'font-weight:600;margin-bottom:1rem;text-align:left;';
    qtext.textContent = q.question;
    card.appendChild(qtext);

    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;gap:0.5rem;margin-bottom:1.5rem;';
    let chosen = this.s.qa[qi] !== undefined ? this.s.qa[qi] : -1;

    q.options.forEach((opt, i) => {
      const btn = document.createElement('div');
      const sel = chosen === i;
      btn.style.cssText = 'padding:0.75rem 1rem;background:' + (sel?'var(--accent-primary)':'var(--bg-secondary)') +
        ';border:2px solid ' + (sel?'var(--accent-primary)':'transparent') +
        ';border-radius:var(--radius-md);cursor:pointer;text-align:left;transition:all 0.15s;color:' + (sel?'white':'var(--text-primary)') + ';';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        this.s.qa[qi] = i;
        grid.querySelectorAll('div').forEach((b,j) => {
          b.style.background = j===i ? 'var(--accent-primary)' : 'var(--bg-secondary)';
          b.style.borderColor = j===i ? 'var(--accent-primary)' : 'transparent';
          b.style.color = j===i ? 'white' : 'var(--text-primary)';
        });
        nextBtn.disabled = false;
      });
      grid.appendChild(btn);
    });
    card.appendChild(grid);

    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;';

    const backBtn = document.createElement('button');
    backBtn.className = 'btn btn-secondary'; backBtn.textContent = '← Back';
    backBtn.addEventListener('click', () => { this.s.step--; this._go(); });

    const skipBtn = document.createElement('button');
    skipBtn.className = 'btn btn-secondary'; skipBtn.textContent = 'Skip';
    skipBtn.addEventListener('click', () => { this.s.skill='beginner'; this.s.step++; this._go(); });

    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn btn-primary';
    nextBtn.textContent = qi === qs.length-1 ? 'Finish' : 'Next →';
    nextBtn.disabled = chosen === -1;
    nextBtn.addEventListener('click', () => {
      if (qi < qs.length-1) { this.s.qi = qi+1; this._s3(card); }
      else { this._calcSkill(); this.s.step++; this._go(); }
    });

    actions.appendChild(backBtn); actions.appendChild(skipBtn); actions.appendChild(nextBtn);
    card.appendChild(actions);
  }

  _s4(card) {
    card.innerHTML = '<h1 style="font-size:1.75rem;font-weight:700;margin-bottom:0.5rem;">Personalize</h1>' +
      '<p style="color:var(--text-secondary);margin-bottom:1.5rem;">Choose your preferences</p>' +
      '<div style="text-align:left;max-width:380px;margin:0 auto 1.5rem;">' +
      '<div style="margin-bottom:1.25rem;"><label style="display:block;margin-bottom:0.4rem;font-weight:600;font-size:0.9rem;">Theme</label>' +
      '<div style="display:flex;gap:0.5rem;">' +
      '<button class="btn btn-primary theme-btn" data-theme="dark">&#x1F319; Dark</button>' +
      '<button class="btn btn-secondary theme-btn" data-theme="light">&#x2600;&#xFE0F; Light</button>' +
      '</div></div>' +
      '<div style="margin-bottom:1.25rem;"><label style="display:block;margin-bottom:0.4rem;font-weight:600;font-size:0.9rem;">Accent Color</label>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">' +
      '<button class="btn btn-primary accent-btn" data-accent="indigo">Indigo</button>' +
      '<button class="btn btn-secondary accent-btn" data-accent="emerald">Emerald</button>' +
      '<button class="btn btn-secondary accent-btn" data-accent="rose">Rose</button>' +
      '<button class="btn btn-secondary accent-btn" data-accent="amber">Amber</button>' +
      '</div></div></div>' +
      '<div style="display:flex;gap:0.75rem;justify-content:center;">' +
      '<button class="btn btn-secondary" id="s-back">← Back</button>' +
      '<button class="btn btn-primary" id="s-next">Continue →</button></div>';

    document.querySelectorAll('.theme-btn').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.theme-btn').forEach(x => x.className='btn btn-secondary theme-btn');
      b.className='btn btn-primary theme-btn';
      this.s.answers.theme=b.dataset.theme;
      document.documentElement.setAttribute('data-theme',b.dataset.theme);
    }));
    document.querySelectorAll('.accent-btn').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.accent-btn').forEach(x => x.className='btn btn-secondary accent-btn');
      b.className='btn btn-primary accent-btn';
      this.s.answers.accent=b.dataset.accent;
      document.documentElement.setAttribute('data-accent',b.dataset.accent);
    }));
    document.getElementById('s-back').addEventListener('click', () => { this.s.step--; this._go(); });
    document.getElementById('s-next').addEventListener('click', () => { this.s.step++; this._go(); });
  }

  _s5(card) {
    this._applySkill();
    card.innerHTML = '<div style="font-size:4rem;margin-bottom:1rem;">&#x1F389;</div>' +
      '<h1 style="font-size:1.75rem;font-weight:700;margin-bottom:0.5rem;">You&#x27;re all set!</h1>' +
      '<p style="color:var(--text-secondary);margin-bottom:1.5rem;">Starting as a <strong>' + this.s.skill + '</strong> learner.' +
      (this.s.course ? ' Your ' + this.s.course + ' journey begins now!' : '') + '</p>' +
      '<div style="background:var(--bg-tertiary);padding:1.25rem;border-radius:var(--radius-lg);margin-bottom:1.5rem;text-align:left;">' +
      '<h3 style="margin-bottom:0.75rem;">&#x1F3AF; Your plan:</h3>' +
      '<ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:0.4rem;">' +
      '<li>&#x2705; ' + this.s.skill + ' level lessons</li>' +
      '<li>&#x2705; Focus on ' + (this.s.course||'your chosen') + ' course</li>' +
      '<li>&#x2705; Earn XP and unlock achievements</li>' +
      '<li>&#x2705; Build real projects in the Sandbox</li>' +
      '</ul></div>' +
      '<button class="btn btn-primary" id="s-finish" style="font-size:1.1rem;padding:0.75rem 2.5rem;">&#x1F680; Start Learning!</button>';
    document.getElementById('s-finish').addEventListener('click', () => this._complete());
  }

  _choice(card, title, subtitle, opts, type) {
    card.innerHTML = '';
    const h = document.createElement('h1');
    h.style.cssText = 'font-size:1.75rem;font-weight:700;margin-bottom:0.5rem;';
    h.textContent = title;
    card.appendChild(h);
    const sub = document.createElement('p');
    sub.style.cssText = 'color:var(--text-secondary);margin-bottom:1.5rem;';
    sub.textContent = subtitle;
    card.appendChild(sub);

    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;gap:0.75rem;margin-bottom:1.5rem;';
    const prev = type==='course' ? this.s.course : this.s.answers[type];
    let nextBtn;

    opts.forEach(opt => {
      const el = document.createElement('div');
      const sel = prev === opt.k;
      el.style.cssText = 'padding:1rem 1.25rem;background:' + (sel?'var(--accent-primary)':'var(--bg-secondary)') +
        ';border:2px solid ' + (sel?'var(--accent-primary)':'transparent') +
        ';border-radius:var(--radius-lg);cursor:pointer;text-align:left;transition:all 0.15s;color:' + (sel?'white':'var(--text-primary)') + ';';
      el.innerHTML = '<span style="font-weight:600;">' + opt.t + '</span>' +
        '<div style="font-size:0.85rem;opacity:0.8;margin-top:0.2rem;">' + opt.d + '</div>';
      el.addEventListener('click', () => {
        grid.querySelectorAll('div').forEach(x => {
          x.style.background='var(--bg-secondary)'; x.style.borderColor='transparent'; x.style.color='var(--text-primary)';
        });
        el.style.background='var(--accent-primary)'; el.style.borderColor='var(--accent-primary)'; el.style.color='white';
        if (type==='course') this.s.course=opt.k;
        else this.s.answers[type]=opt.k;
        if (nextBtn) nextBtn.disabled=false;
      });
      grid.appendChild(el);
    });
    card.appendChild(grid);

    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:0.75rem;justify-content:center;';
    const backBtn = document.createElement('button');
    backBtn.className='btn btn-secondary'; backBtn.textContent='← Back';
    backBtn.addEventListener('click', () => { this.s.step--; this._go(); });
    nextBtn = document.createElement('button');
    nextBtn.className='btn btn-primary'; nextBtn.textContent='Continue →';
    nextBtn.disabled = !prev;
    nextBtn.addEventListener('click', () => { this.s.step++; this.s.qi=0; this._go(); });
    actions.appendChild(backBtn); actions.appendChild(nextBtn);
    card.appendChild(actions);
  }

  _qs(course) {
    const all = {
      python: [
        {question:'What does print("Hello" + " World") output?', options:['Hello World','HelloWorld','Error','None'], correct:0},
        {question:'How do you create a list in Python?', options:['list={1,2,3}','list=[1,2,3]','list=(1,2,3)','list=<1,2,3>'], correct:1},
        {question:'What keyword defines a function?', options:['function','def','func','define'], correct:1},
      ],
      javascript: [
        {question:'What does console.log(2 + "2") output?', options:['4','22','Error','undefined'], correct:1},
        {question:'Which declares a constant?', options:['var','let','const','fixed'], correct:2},
        {question:'What adds to end of array?', options:['add()','append()','push()','insert()'], correct:2},
      ],
      html: [
        {question:'What does HTML stand for?', options:['Hyper Text Markup Language','High Tech Modern Language','Home Tool Markup Language','Hyperlink Text Method'], correct:0},
        {question:'Which tag is the largest heading?', options:['h6','h1','heading','header'], correct:1},
        {question:'How do you create a link?', options:['link tag','a href tag','url tag','hyperlink tag'], correct:1},
      ],
      lua: [
        {question:'How do you print in Lua?', options:['console.log()','print()','echo()','puts()'], correct:1},
        {question:'How do you join strings in Lua?', options:['str1+str2','str1..str2','concat(s1,s2)','str1&str2'], correct:1},
        {question:'What is Lua main data structure?', options:['Array','Object','Table','List'], correct:2},
      ],
    };
    return all[course] || all.python;
  }

  _calcSkill() {
    const qs = this._qs(this.s.course||'python');
    const correct = (this.s.qa||[]).filter((a,i)=>a===qs[i]?.correct).length;
    const pct = correct/qs.length;
    this.s.skill = pct>=0.8?'advanced':pct>=0.5?'intermediate':'beginner';
  }

  _applySkill() {
    const course = ContentRegistry.getCourse(this.s.course);
    if (course) {
      const p = Storage.getCourseProgress(this.s.course);
      if (this.s.skill==='intermediate') p.currentLesson=5;
      else if (this.s.skill==='advanced') p.currentLesson=10;
      Storage.setCourseProgress(this.s.course, p);
    }
  }

  _complete() {
    const s = this.s;
    if (s.answers.theme) { Storage.setSetting('theme',s.answers.theme); document.documentElement.setAttribute('data-theme',s.answers.theme); }
    if (s.answers.accent) { Storage.setSetting('accent',s.answers.accent); document.documentElement.setAttribute('data-accent',s.answers.accent); }
    Storage.setSetting('setupCompleted', true);
    Storage.setSetting('skillLevel', s.skill);
    Storage.setSetting('selectedCourse', s.course);
    SetupPage._s = null;
    if (s.course) App.navigate('course-detail', {id:s.course});
    else App.navigate('home');
  }
}
