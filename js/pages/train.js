// train.js - Training based on actual lesson history and wrong answers
class TrainPage {
  render(container, params) {
    if (params && params.mode) { this.runSession(container, params.mode); }
    else { this.renderMenu(container); }
  }
  renderMenu(container) {
    const wrongAnswers = Storage.get('wrong_answers', []);
    const completedLessons = this._getCompletedLessons();
    container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.style.cssText = 'max-width:800px;margin:0 auto;padding:1.5rem;';
    wrap.innerHTML =
      '<header style="margin-bottom:1.5rem;display:flex;align-items:center;gap:1rem;">' +
      '<button class="btn btn-secondary" id="train-back">← Back</button>' +
      '<div><h1 style="font-size:1.75rem;margin-bottom:0.25rem;">🏋️ Train</h1>' +
      '<p style="color:var(--text-secondary);font-size:0.9rem;">Practice based on what you\'ve learned and where you struggled</p></div>' +
      '</header>' +
      '<div class="glass-panel" style="padding:1.25rem;margin-bottom:1.5rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;text-align:center;">' +
      '<div><div style="font-size:1.75rem;font-weight:700;color:var(--accent-primary);">' + completedLessons.length + '</div><div style="font-size:0.8rem;color:var(--text-secondary);">Lessons completed</div></div>' +
      '<div><div style="font-size:1.75rem;font-weight:700;color:#ef4444;">' + wrongAnswers.length + '</div><div style="font-size:0.8rem;color:var(--text-secondary);">Wrong answers saved</div></div>' +
      '<div><div style="font-size:1.75rem;font-weight:700;color:#10b981;">' + Storage.getXP() + '</div><div style="font-size:0.8rem;color:var(--text-secondary);">Total XP</div></div>' +
      '</div>';
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1rem;margin-bottom:1.5rem;';
    const modes = [
      { id:'review-wrong', icon:'❌', title:'Fix Your Mistakes', desc:'Practice the exact questions you got wrong in lessons', ok: wrongAnswers.length > 0, no:'Complete some lessons first to record wrong answers' },
      { id:'review-lessons', icon:'📖', title:'Review Lessons', desc:'Re-test yourself on lessons you\'ve completed', ok: completedLessons.length > 0, no:'Complete some lessons first' },
      { id:'mixed', icon:'🎲', title:'Mixed Practice', desc:'Random mix from your completed courses + wrong answers', ok: completedLessons.length > 0, no:'Complete some lessons first' },
      { id:'debug', icon:'🐛', title:'Debug Mode', desc:'Find the bug in broken code — based on languages you\'ve studied', ok: true, no:'' },
    ];
    modes.forEach(m => {
      const card = document.createElement('div');
      card.className = 'glass-panel';
      card.style.cssText = 'padding:1.25rem;cursor:' + (m.ok?'pointer':'default') + ';opacity:' + (m.ok?'1':'0.5') + ';transition:transform 0.15s;';
      if (m.ok) {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX-r.left)/r.width-0.5, y = (e.clientY-r.top)/r.height-0.5;
          card.style.transform = 'perspective(600px) rotateY('+(x*10)+'deg) rotateX('+(-y*10)+'deg) scale(1.02)';
        });
        card.addEventListener('mouseleave', () => { card.style.transform=''; });
        card.addEventListener('click', () => App.navigate('train', {mode:m.id}));
      }
      card.innerHTML = '<div style="font-size:2.5rem;margin-bottom:0.5rem;">'+m.icon+'</div>' +
        '<div style="font-weight:700;margin-bottom:0.25rem;">'+m.title+'</div>' +
        '<div style="font-size:0.8rem;color:var(--text-secondary);">'+(m.ok?m.desc:m.no)+'</div>';
      grid.appendChild(card);
    });
    wrap.appendChild(grid);
    if (completedLessons.length === 0) {
      const tip = document.createElement('div');
      tip.style.cssText = 'padding:1rem;background:var(--accent-primary)11;border:1px solid var(--accent-primary)33;border-radius:var(--radius-md);font-size:0.875rem;color:var(--text-secondary);';
      tip.innerHTML = '💡 <strong>Tip:</strong> Complete some lessons first! Train uses your actual lesson history and wrong answers to create personalized practice sessions.';
      wrap.appendChild(tip);
    }
    container.appendChild(wrap);
    document.getElementById('train-back')?.addEventListener('click', () => App.navigate('home'));
  }
  _getCompletedLessons() {
    const result = [];
    ContentRegistry.courses.forEach(course => {
      const progress = Storage.getCourseProgress(course.id);
      progress.completedLessons.forEach(lessonIdx => {
        let gi = 0;
        for (const mod of course.modules) {
          for (const lesson of mod.lessons) {
            if (gi === lessonIdx) result.push({courseId:course.id, lessonIdx, lesson, courseName:course.name});
            gi++;
          }
        }
      });
    });
    return result;
  }
  _buildQuestions(mode) {
    const wrongAnswers = Storage.get('wrong_answers', []);
    const completedLessons = this._getCompletedLessons();
    let questions = [];
    if (mode === 'review-wrong') {
      wrongAnswers.slice(-20).forEach(wa => questions.push({source:'wrong',courseId:wa.courseId,lessonTitle:wa.lessonTitle,exercise:wa.exercise,label:'❌ Retry: '+wa.lessonTitle}));
    } else if (mode === 'review-lessons') {
      [...completedLessons].sort(()=>Math.random()-0.5).slice(0,8).forEach(cl => {
        const exs = (cl.lesson.exercises||[]).filter(e=>e.type==='multiple-choice'||e.type==='fill-blank');
        if (exs.length) { const ex=exs[Math.floor(Math.random()*exs.length)]; questions.push({source:'review',courseId:cl.courseId,lessonTitle:cl.lesson.title,exercise:ex,label:'📖 '+cl.courseName+' — '+cl.lesson.title}); }
      });
    } else if (mode === 'mixed') {
      wrongAnswers.slice(-5).forEach(wa => questions.push({source:'wrong',courseId:wa.courseId,lessonTitle:wa.lessonTitle,exercise:wa.exercise,label:'❌ Retry: '+wa.lessonTitle}));
      [...completedLessons].sort(()=>Math.random()-0.5).slice(0,5).forEach(cl => {
        const exs = (cl.lesson.exercises||[]).filter(e=>e.type==='multiple-choice'||e.type==='fill-blank');
        if (exs.length) { const ex=exs[Math.floor(Math.random()*exs.length)]; questions.push({source:'review',courseId:cl.courseId,lessonTitle:cl.lesson.title,exercise:ex,label:'📖 '+cl.courseName+' — '+cl.lesson.title}); }
      });
    } else if (mode === 'debug') {
      const studiedLangs = new Set(completedLessons.map(cl=>cl.courseId));
      const langMap = {javascript:'javascript',lua:'lua',python:'python',html:'javascript',css:'javascript'};
      const avail = [...studiedLangs].map(id=>langMap[id]).filter(Boolean);
      const lang = avail.length>0 ? avail[Math.floor(Math.random()*avail.length)] : 'javascript';
      return this._debugQuestions(lang);
    }
    return questions.sort(()=>Math.random()-0.5).slice(0,8);
  }
  _debugQuestions(lang) {
    const banks = {
      javascript: [
        {exercise:{type:'multiple-choice',question:'Is this code correct?\n\nconst x = 5;\nx = 10;\nconsole.log(x);',options:['Yes, works fine','No — cannot reassign const','No — syntax error','No — x is not defined'],correctAnswer:1,hint:'const cannot be reassigned. Use let.'},label:'🐛 Debug: JS'},
        {exercise:{type:'multiple-choice',question:'What does this output?\n\nconsole.log(2 + "3");',options:['5','23','Error','undefined'],correctAnswer:1,hint:'JS coerces 2 to string.'},label:'🔮 Predict: JS'},
        {exercise:{type:'multiple-choice',question:'Is this code correct?\n\nconst arr = [1,2,3];\nconsole.log(arr[3]);',options:['Yes, prints 3','No — arr[3] is undefined','No — syntax error','Yes, prints 4'],correctAnswer:1,hint:'Arrays are 0-indexed.'},label:'🐛 Debug: JS'},
        {exercise:{type:'multiple-choice',question:'What does this output?\n\nlet x = 10;\nx += 5;\nconsole.log(x);',options:['10','5','15','Error'],correctAnswer:2,hint:'10 + 5 = 15'},label:'🔮 Predict: JS'},
        {exercise:{type:'multiple-choice',question:'Is this code correct?\n\nfunction greet() {\n  console.log("Hi")\ngreet();',options:['Yes','No — missing closing }','No — syntax error in console.log','No — greet is not defined'],correctAnswer:1,hint:'Missing closing } for the function.'},label:'🐛 Debug: JS'},
      ],
      lua: [
        {exercise:{type:'multiple-choice',question:'Is this code correct?\n\nfor i = 1, 5\n  print(i)\nend',options:['Yes','No — missing "do" after the range','No — wrong loop syntax','No — print is wrong'],correctAnswer:1,hint:'Lua for loops need "do" after the range.'},label:'🐛 Debug: Lua'},
        {exercise:{type:'multiple-choice',question:'What does this output?\n\nprint(2^10)',options:['20','1024','210','Error'],correctAnswer:1,hint:'^ is power in Lua.'},label:'🔮 Predict: Lua'},
        {exercise:{type:'multiple-choice',question:'Is this code correct?\n\nlocal t = {1,2,3}\nprint(t[0])',options:['Yes, prints 1','No — Lua tables start at index 1','No — syntax error','Yes, prints 0'],correctAnswer:1,hint:'Lua tables are 1-indexed.'},label:'🐛 Debug: Lua'},
        {exercise:{type:'multiple-choice',question:'What does this output?\n\nprint(#"hello")',options:['4','5','6','Error'],correctAnswer:1,hint:'# returns string length.'},label:'🔮 Predict: Lua'},
      ],
      python: [
        {exercise:{type:'multiple-choice',question:'Is this code correct?\n\ndef add(a, b)\n    return a + b',options:['Yes','No — missing colon after def','No — wrong indentation','No — return is wrong'],correctAnswer:1,hint:'Python functions need a colon.'},label:'🐛 Debug: Python'},
        {exercise:{type:'multiple-choice',question:'What does this output?\n\nprint(10 // 3)',options:['3.33','3','4','Error'],correctAnswer:1,hint:'// is integer division.'},label:'🔮 Predict: Python'},
        {exercise:{type:'multiple-choice',question:'Is this code correct?\n\nnums = [1,2,3]\nprint(nums[3])',options:['Yes, prints 3','No — IndexError, valid indices are 0-2','No — syntax error','Yes, prints 4'],correctAnswer:1,hint:'List index out of range.'},label:'🐛 Debug: Python'},
      ],
    };
    const pool = banks[lang] || banks.javascript;
    return pool.sort(()=>Math.random()-0.5).map(q=>({...q,source:'debug'}));
  }
  runSession(container, mode) {
    const questions = this._buildQuestions(mode);
    if (!questions.length) {
      container.innerHTML = '<div class="glass-panel" style="padding:2rem;text-align:center;margin:2rem;"><div style="font-size:3rem;margin-bottom:1rem;">😕</div><h2>Not enough data yet</h2><p style="color:var(--text-secondary);margin:1rem 0;">Complete more lessons to unlock this training mode.</p><button class="btn btn-primary" id="train-back2">← Back</button></div>';
      document.getElementById('train-back2')?.addEventListener('click', () => App.navigate('train'));
      return;
    }
    this._questions = questions; this._qIdx = 0; this._score = 0; this._mode = mode;
    this._renderQ(container);
  }
  _renderQ(container) {
    if (this._qIdx >= this._questions.length) { this._showResults(container); return; }
    const q = this._questions[this._qIdx];
    const ex = q.exercise;
    const total = this._questions.length;
    const pct = Math.round((this._qIdx/total)*100);
    container.innerHTML =
      '<div style="max-width:700px;margin:0 auto;padding:1.5rem;">' +
      '<div style="display:flex;align-items:center;gap:1rem;margin-bottom:1rem;">' +
      '<button class="btn btn-secondary" id="train-quit">✕ Quit</button>' +
      '<div style="flex:1;"><div style="font-size:0.75rem;color:var(--text-tertiary);margin-bottom:0.25rem;">'+q.label+' · '+(this._qIdx+1)+'/'+total+'</div>' +
      '<div class="progress-bar"><div class="progress-fill" style="width:'+pct+'%;"></div></div></div>' +
      '<div style="font-weight:700;color:var(--accent-primary);">'+this._score+' pts</div></div>' +
      '<div class="glass-panel" style="padding:1.5rem;">' +
      '<div style="font-weight:600;font-size:1.05rem;margin-bottom:1rem;white-space:pre-wrap;line-height:1.5;">'+this._esc(ex.question)+'</div>' +
      '<div id="train-answer-area"></div>' +
      '<div id="train-feedback" style="margin-top:0.75rem;"></div>' +
      '</div></div>';
    document.getElementById('train-quit')?.addEventListener('click', () => App.navigate('train'));
    const area = document.getElementById('train-answer-area');
    const feedback = document.getElementById('train-feedback');
    if (ex.type === 'multiple-choice') {
      const opts = document.createElement('div');
      opts.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';
      let answered = false;
      ex.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.style.cssText = 'text-align:left;padding:0.75rem 1rem;background:var(--bg-secondary);border:2px solid transparent;border-radius:var(--radius-md);cursor:pointer;font-size:0.95rem;color:var(--text-primary);width:100%;';
        btn.innerHTML = '<span style="font-weight:700;margin-right:0.5rem;color:var(--accent-primary);">'+String.fromCharCode(65+i)+'.</span>'+this._esc(opt);
        btn.addEventListener('click', () => {
          if (answered) return;
          const correct = i === ex.correctAnswer;
          if (correct) {
            answered = true;
            btn.style.borderColor='#10b981'; btn.style.background='#10b98122';
            this._score += 10;
            feedback.innerHTML = '<div style="padding:0.75rem;background:#10b98122;border:1px solid #10b981;border-radius:var(--radius-md);color:#10b981;font-weight:600;">✅ Correct! +10 pts</div>';
            opts.querySelectorAll('button').forEach(b=>b.style.cursor='default');
            setTimeout(() => { this._qIdx++; this._renderQ(container); }, 900);
          } else {
            btn.style.borderColor='#ef4444'; btn.style.background='#ef444422'; btn.disabled=true;
            opts.querySelectorAll('button')[ex.correctAnswer].style.borderColor='#f59e0b';
            feedback.innerHTML = '<div style="padding:0.6rem 0.75rem;background:#ef444422;border:1px solid #ef4444;border-radius:var(--radius-md);color:#ef4444;font-size:0.875rem;">❌ Not quite — try again!</div>';
            this._recordWrong(q);
          }
        });
        opts.appendChild(btn);
      });
      area.appendChild(opts);
    } else if (ex.type === 'fill-blank') {
      const form = document.createElement('form');
      form.style.cssText = 'display:flex;gap:0.75rem;flex-wrap:wrap;';
      const input = document.createElement('input');
      input.type='text'; input.placeholder='Type your answer...';
      input.style.cssText='flex:1;min-width:200px;padding:0.75rem;font-family:monospace;border:2px solid var(--border-color);border-radius:var(--radius-md);background:var(--bg-secondary);color:var(--text-primary);';
      const sb = document.createElement('button'); sb.type='submit'; sb.className='btn btn-primary'; sb.textContent='Check ✓';
      form.appendChild(input); form.appendChild(sb);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const ans = input.value.trim();
        const correct = (ex.acceptedAnswers||[]).some(a=>a.toLowerCase()===ans.toLowerCase());
        if (correct) {
          this._score+=10;
          feedback.innerHTML='<div style="padding:0.75rem;background:#10b98122;border:1px solid #10b981;border-radius:var(--radius-md);color:#10b981;font-weight:600;">✅ Correct! +10 pts</div>';
          setTimeout(()=>{this._qIdx++;this._renderQ(container);},900);
        } else {
          feedback.innerHTML='<div style="padding:0.6rem 0.75rem;background:#ef444422;border:1px solid #ef4444;border-radius:var(--radius-md);color:#ef4444;font-size:0.875rem;">❌ Not quite. Try again!</div>';
          input.focus(); input.select(); this._recordWrong(q);
        }
      });
      area.appendChild(form);
      setTimeout(()=>input.focus(),100);
    } else { this._qIdx++; this._renderQ(container); }
  }
  _recordWrong(q) {
    const wrongs = Storage.get('wrong_answers', []);
    const key = (q.courseId||'')+'_'+(q.exercise.question||'').slice(0,40);
    if (!wrongs.some(w=>((w.courseId||'')+'_'+(w.exercise.question||'').slice(0,40))===key)) {
      wrongs.push({courseId:q.courseId||'unknown',lessonTitle:q.lessonTitle||'Unknown',exercise:q.exercise,recordedAt:Date.now()});
      if (wrongs.length>50) wrongs.splice(0,wrongs.length-50);
      Storage.set('wrong_answers',wrongs);
    }
  }
  _showResults(container) {
    const total = this._questions.length;
    const pct = Math.round((this._score/(total*10))*100);
    const xpGain = Math.floor(this._score/2);
    Storage.addXP(xpGain); App.updateUI();
    container.innerHTML =
      '<div style="max-width:600px;margin:0 auto;padding:1.5rem;text-align:center;">' +
      '<div class="glass-panel" style="padding:2.5rem;">' +
      '<div style="font-size:4rem;margin-bottom:1rem;">'+(pct>=80?'🏆':pct>=50?'👍':'💪')+'</div>' +
      '<h2 style="font-size:1.75rem;margin-bottom:0.5rem;">Training Complete!</h2>' +
      '<div style="font-size:2rem;font-weight:700;color:var(--accent-primary);margin-bottom:0.25rem;">'+this._score+' / '+(total*10)+' pts</div>' +
      '<div style="color:var(--text-secondary);margin-bottom:0.5rem;">'+pct+'% correct</div>' +
      '<div style="font-size:0.9rem;color:var(--accent-primary);margin-bottom:2rem;">+'+xpGain+' XP earned</div>' +
      '<div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">' +
      '<button class="btn btn-primary" id="train-again">🔄 Train Again</button>' +
      '<button class="btn btn-secondary" id="train-menu">← Menu</button>' +
      '</div></div></div>';
    document.getElementById('train-again')?.addEventListener('click',()=>this.runSession(container,this._mode));
    document.getElementById('train-menu')?.addEventListener('click',()=>App.navigate('train'));
    setTimeout(()=>VFX.confetti(window.innerWidth/2,window.innerHeight/2,40),300);
  }
  _esc(s) { if(!s)return''; return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
}