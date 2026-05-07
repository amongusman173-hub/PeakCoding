// exercises.js — Exercise renderers

const Exercises = {
  render(exercise, container, callbacks = {}) {
    const { onSubmit, onHint, onSkip } = callbacks;
    container.innerHTML = '';

    const wrapper = document.createElement('div');
    wrapper.className = 'exercise-wrapper';

    // Instruction / question header
    const qDiv = document.createElement('div');
    qDiv.className = 'exercise-question';
    qDiv.style.cssText = 'margin-bottom:1.25rem;';

    // Render type badge
    const typeBadge = {
      'code-writing':    { label: '✏️ Write Code',       color: '#6366f1' },
      'read-and-run':    { label: '▶️ Read & Run',        color: '#10b981' },
      'multiple-choice': { label: '🔘 Multiple Choice',   color: '#f59e0b' },
      'fill-blank':      { label: '⌨️ Fill in the Blank', color: '#3b82f6' },
      'output-prediction':{ label:'🔮 Predict Output',    color: '#8b5cf6' },
      'circuit-builder': { label: '🔌 Build a Circuit',   color: '#ec4899' },
      'truth-table':     { label: '📋 Truth Table',       color: '#14b8a6' },
    }[exercise.type] || { label: exercise.type, color: '#64748b' };

    const badge = document.createElement('span');
    badge.style.cssText = `display:inline-block;padding:0.2em 0.7em;border-radius:999px;font-size:0.75rem;font-weight:700;background:${typeBadge.color}22;color:${typeBadge.color};margin-bottom:0.75rem;`;
    badge.textContent = typeBadge.label;
    qDiv.appendChild(badge);

    // Question text — safe render with newlines and backtick code
    const qText = document.createElement('div');
    qText.style.cssText = 'font-size:1.15rem;font-weight:600;line-height:1.5;';
    const safe = (s) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    qText.innerHTML = safe(exercise.question || '')
      .replace(/\n/g,'<br>')
      .replace(/`([^`]+)`/g,'<code style="background:var(--bg-secondary);padding:0.1em 0.4em;border-radius:4px;font-family:monospace;font-size:0.9em;">$1</code>');
    qDiv.appendChild(qText);

    if (exercise.description) {
      const desc = document.createElement('p');
      desc.style.cssText = 'color:var(--text-secondary);margin-top:0.5rem;font-size:0.95rem;';
      desc.textContent = exercise.description;
      qDiv.appendChild(desc);
    }

    wrapper.appendChild(qDiv);

    // Content area
    const content = document.createElement('div');
    content.className = 'exercise-content';

    switch (exercise.type) {
      case 'code-writing':    this.renderCodeWriting(exercise, content, onSubmit); break;
      case 'read-and-run':    this.renderReadAndRun(exercise, content, onSubmit); break;
      case 'multiple-choice': this.renderMultipleChoice(exercise, content, onSubmit); break;
      case 'fill-blank':      this.renderFillBlank(exercise, content, onSubmit); break;
      case 'output-prediction': this.renderOutputPrediction(exercise, content, onSubmit); break;
      case 'circuit-builder': this.renderCircuitBuilder(exercise, content, onSubmit); break;
      case 'truth-table':     this.renderTruthTable(exercise, content, onSubmit); break;
      default: content.innerHTML = `<p style="color:#ef4444;">Unknown exercise type: ${exercise.type}</p>`;
    }

    wrapper.appendChild(content);

    // Bottom actions (hint + skip) — with abuse prevention
    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:0.75rem;margin-top:1.5rem;flex-wrap:wrap;';
    if (onHint) {
      const hb = document.createElement('button');
      hb.className = 'btn btn-secondary';
      hb.innerHTML = '💡 Hint';
      hb.style.fontSize = '0.875rem';
      let hintStage = 0; // 0=unused, 1=guidance shown, 2=answer shown
      hb.onclick = () => {
        if (hintStage === 0) {
          // Stage 1: show guidance (what to think about, not the answer)
          hintStage = 1;
          hb.innerHTML = '💡 Show Answer';
          hb.style.borderColor = '#f59e0b44';
          onHint(1); // pass stage
        } else if (hintStage === 1) {
          // Stage 2: show the actual answer
          hintStage = 2;
          hb.innerHTML = '✓ Hint used';
          hb.style.opacity = '0.5';
          hb.disabled = true;
          onHint(2);
        }
      };
      actions.appendChild(hb);
    }
    if (onSkip) {
      const sb = document.createElement('button');
      sb.className = 'btn btn-secondary';
      sb.innerHTML = '⏭️ Skip';
      sb.style.cssText = 'font-size:0.875rem;color:var(--text-tertiary);';
      sb.title = 'Skip this exercise (no XP awarded)';
      sb.onclick = () => {
        // Confirm skip to prevent accidental XP loss
        if (confirm('Skip this exercise? You won\'t earn XP for it.')) {
          onSkip();
        }
      };
      actions.appendChild(sb);
    }
    wrapper.appendChild(actions);
    container.appendChild(wrapper);
  },

  // ── Read & Run ─────────────────────────────────────────────────────────────
  // Shows explanation text + pre-filled code. User reads, hits Run, sees output,
  // then clicks "Got it!" to continue. No wrong answer possible.
  renderReadAndRun(exercise, container, onSubmit) {
    // Explanation box
    if (exercise.explanation) {
      const exp = document.createElement('div');
      exp.style.cssText = 'background:var(--bg-secondary);border-left:4px solid var(--accent-primary);padding:1rem 1.25rem;border-radius:0 var(--radius-md) var(--radius-md) 0;margin-bottom:1rem;line-height:1.6;';
      exp.innerHTML = exercise.explanation.replace(/\n/g,'<br>').replace(/`([^`]+)`/g,'<code style="background:var(--bg-tertiary);padding:0.1em 0.4em;border-radius:4px;font-family:monospace;">$1</code>');
      container.appendChild(exp);
    }

    const editorWrap = document.createElement('div');
    container.appendChild(editorWrap);

    const outputDiv = document.createElement('div');
    outputDiv.style.cssText = 'margin-top:0.75rem;';
    container.appendChild(outputDiv);

    let hasRun = false;

    Editor.create(editorWrap, {
      language: exercise.language || 'javascript',
      value: exercise.starterCode || '',
      onRun: async (code) => {
        const result = await Runner.run(code, exercise.language || 'javascript');
        outputDiv.innerHTML = this.buildOutputHTML(result);
        hasRun = true;
        gotItBtn.disabled = false;
        gotItBtn.style.opacity = '1';
      }
    });

    const gotItBtn = document.createElement('button');
    gotItBtn.className = 'btn btn-primary';
    gotItBtn.textContent = '✅ Got it! Continue';
    gotItBtn.style.cssText = 'margin-top:1rem;opacity:0.4;';
    gotItBtn.disabled = true;
    gotItBtn.onclick = () => onSubmit(true);
    container.appendChild(gotItBtn);

    const hint = document.createElement('p');
    hint.style.cssText = 'font-size:0.8rem;color:var(--text-tertiary);margin-top:0.5rem;';
    hint.textContent = 'Press ▶️ Run (or Ctrl+Enter) to see the output, then click "Got it!"';
    container.appendChild(hint);
  },

  // ── Code Writing ───────────────────────────────────────────────────────────
  renderCodeWriting(exercise, container, onSubmit) {
    const editorWrap = document.createElement('div');
    container.appendChild(editorWrap);

    const outputDiv = document.createElement('div');
    outputDiv.style.cssText = 'margin-top:0.75rem;';
    container.appendChild(outputDiv);

    let attempts = 0;

    Editor.create(editorWrap, {
      language: exercise.language || 'javascript',
      value: exercise.starterCode || '',
      onRun: async (code) => {
        attempts++;
        const result = await Runner.run(code, exercise.language || 'javascript');
        outputDiv.innerHTML = this.buildOutputHTML(result);

        const correct = exercise.checkFunction
          ? exercise.checkFunction(code, result)
          : (exercise.expectedOutput && result.output.trim() === exercise.expectedOutput.trim());

        if (correct) {
          outputDiv.innerHTML += `<div style="margin-top:0.5rem;padding:0.75rem;background:#10b98122;border:1px solid #10b981;border-radius:var(--radius-md);color:#10b981;font-weight:600;">✅ Correct!</div>`;
          setTimeout(() => onSubmit(true), 800);
        } else if (attempts >= 3 && exercise.hint) {
          outputDiv.innerHTML += `<div style="margin-top:0.5rem;padding:0.75rem;background:#f59e0b22;border:1px solid #f59e0b;border-radius:var(--radius-md);color:#f59e0b;font-size:0.875rem;">💡 Hint: ${exercise.hint}</div>`;
        }
      }
    });

    if (exercise.expectedOutput) {
      const exp = document.createElement('div');
      exp.style.cssText = 'margin-top:0.75rem;padding:0.75rem;background:var(--bg-secondary);border-radius:var(--radius-md);font-size:0.875rem;';
      exp.innerHTML = `<span style="color:var(--text-tertiary);">Expected output: </span><code style="font-family:monospace;">${this.escapeHTML(exercise.expectedOutput)}</code>`;
      container.appendChild(exp);
    }
  },

  buildOutputHTML(result) {
    const hasError = result.error && result.error.trim();
    const errorExplain = hasError ? this.explainError(result.error) : '';
    return `
      <div style="background:var(--bg-secondary);border-radius:var(--radius-md);overflow:hidden;border:1px solid var(--border-color);">
        <div style="padding:0.4rem 0.75rem;background:var(--bg-tertiary);font-size:0.75rem;color:var(--text-tertiary);font-weight:600;">OUTPUT</div>
        <pre style="padding:0.75rem;margin:0;font-family:monospace;font-size:0.9rem;white-space:pre-wrap;word-break:break-all;min-height:2rem;">${this.escapeHTML(result.output || '')}</pre>
        ${hasError ? `
          <div style="padding:0.75rem;border-top:1px solid var(--border-color);">
            <pre style="margin:0;color:#ef4444;font-family:monospace;font-size:0.85rem;">⚠ ${this.escapeHTML(result.error)}</pre>
            <button class="explain-error-btn" style="margin-top:0.5rem;padding:0.3rem 0.75rem;background:#ef444422;border:1px solid #ef4444;border-radius:var(--radius-md);color:#ef4444;cursor:pointer;font-size:0.8rem;" onclick="this.nextElementSibling.style.display=this.nextElementSibling.style.display==='none'?'block':'none';this.textContent=this.textContent.includes('Show')?'🔼 Hide Explanation':'🔍 What does this mean?'">🔍 What does this mean?</button>
            <div style="display:none;margin-top:0.5rem;padding:0.75rem;background:var(--bg-tertiary);border-radius:var(--radius-md);font-size:0.875rem;line-height:1.5;">${errorExplain}</div>
          </div>
        ` : ''}
      </div>`;
  },

  explainError(error) {
    if (!error) return '';
    const e = error.toLowerCase();

    // Try to extract line number
    const lineMatch = error.match(/line[:\s]+(\d+)/i) || error.match(/:(\d+):/);
    const lineHint = lineMatch ? `<br><span style="color:#f59e0b;">📍 Check line ${lineMatch[1]}</span>` : '';

    const explanations = [
      // JavaScript
      [/is not defined/,          '🔍 <strong>Variable/function not found</strong><br>You\'re using a name that hasn\'t been declared yet. Check spelling, or make sure you declared it before using it.'],
      [/is not a function/,       '🔍 <strong>Not a function</strong><br>You\'re calling something as a function but it isn\'t one. Check the name spelling and that you defined it correctly.'],
      [/cannot read prop.*null/i, '🔍 <strong>Null access</strong><br>You\'re accessing a property on <code>null</code>. The variable exists but has no value yet.'],
      [/cannot read prop/,        '🔍 <strong>Undefined access</strong><br>You\'re accessing a property on <code>undefined</code>. The variable doesn\'t have a value yet.'],
      [/unexpected token/,        '🔍 <strong>Syntax error — unexpected character</strong><br>Something in your code isn\'t valid. Common causes: missing closing bracket <code>)</code> or <code>}</code>, missing comma, or mismatched quotes.'],
      [/unexpected end/,          '🔍 <strong>Incomplete code</strong><br>Your code ends unexpectedly. You probably have an unclosed bracket <code>{</code>, <code>(</code>, or <code>[</code> somewhere.'],
      [/invalid or unexpected/,   '🔍 <strong>Syntax error</strong><br>Something in your code isn\'t valid syntax. Check for missing semicolons, brackets, or keywords.'],
      [/assignment to constant/,  '🔍 <strong>Can\'t reassign const</strong><br>You declared a variable with <code>const</code> and tried to change it. Use <code>let</code> instead if you need to reassign.'],
      [/stack overflow|maximum call/i, '🔍 <strong>Infinite recursion</strong><br>A function is calling itself forever. Make sure your recursive function has a base case that stops it.'],
      [/range error/i,            '🔍 <strong>Range error</strong><br>A value is outside the allowed range. Common cause: infinite recursion or creating an array with a negative size.'],
      [/type error/i,             '🔍 <strong>Type error</strong><br>You\'re using the wrong type of value. For example, trying to do math on a string, or calling something that isn\'t a function.'],
      // Lua
      [/attempt to index.*nil/i,  '🔍 <strong>Lua: indexing nil</strong><br>You\'re trying to access a field on a nil value. The variable might not be set, or you have a typo in the variable name.'],
      [/attempt to call.*nil/i,   '🔍 <strong>Lua: calling nil</strong><br>You\'re trying to call something that isn\'t a function. Check the function name spelling.'],
      [/attempt to perform/,      '🔍 <strong>Lua: wrong type for operation</strong><br>You\'re doing math or comparison on the wrong type. Make sure you\'re using numbers for math.'],
      [/attempt to concatenate/,  '🔍 <strong>Lua: concatenation error</strong><br>You\'re trying to join a nil or non-string value with <code>..</code>. Use <code>tostring()</code> to convert it first.'],
      [/\'<eof>\' expected/i,     '🔍 <strong>Lua: missing "end"</strong><br>You have an unclosed block. Make sure every <code>if</code>, <code>for</code>, <code>while</code>, and <code>function</code> has a matching <code>end</code>.'],
      [/\'then\' expected/i,      '🔍 <strong>Lua: missing "then"</strong><br>Your <code>if</code> statement is missing the <code>then</code> keyword. Write: <code>if condition then</code>'],
      [/\'do\' expected/i,        '🔍 <strong>Lua: missing "do"</strong><br>Your <code>for</code> or <code>while</code> loop is missing the <code>do</code> keyword.'],
      // Python
      [/indentationerror/i,       '🔍 <strong>Python: indentation error</strong><br>Python uses spaces to define code blocks. Make sure your indentation is consistent — use 4 spaces per level.'],
      [/syntaxerror/i,            '🔍 <strong>Python: syntax error</strong><br>There\'s a typo in your Python code. Check for missing colons <code>:</code> after <code>if</code>, <code>for</code>, <code>def</code>, etc.'],
      [/nameerror/i,              '🔍 <strong>Python: name not defined</strong><br>You\'re using a variable or function that doesn\'t exist. Check the spelling and make sure it\'s defined before use.'],
      [/typeerror/i,              '🔍 <strong>Python: type error</strong><br>You\'re using the wrong type. For example, trying to add a number and a string without converting first.'],
      [/zerodivisionerror/i,      '🔍 <strong>Python: division by zero</strong><br>You\'re dividing by zero. Add a check to make sure the divisor isn\'t zero before dividing.'],
      [/indexerror/i,             '🔍 <strong>Python: index out of range</strong><br>You\'re accessing a list index that doesn\'t exist. Remember lists start at index 0.'],
      [/keyerror/i,               '🔍 <strong>Python: key not found</strong><br>You\'re accessing a dictionary key that doesn\'t exist. Use <code>.get(key)</code> to safely access keys.'],
      [/attributeerror/i,         '🔍 <strong>Python: attribute not found</strong><br>You\'re accessing a method or property that doesn\'t exist on this object. Check the spelling.'],
    ];

    for (const [pattern, explanation] of explanations) {
      if (pattern.test(e)) return explanation + lineHint;
    }

    // Generic fallback — try to extract useful info from the error
    const firstLine = error.split('\n')[0];
    return '🔍 <strong>Error details:</strong><br>' +
      '<code style="font-size:0.85em;background:var(--bg-secondary);padding:0.2em 0.4em;border-radius:4px;">' +
      firstLine.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') + '</code>' +
      '<br><br>Tips: Check for typos, missing brackets, or undefined variables.' + lineHint;
  },

  // ── Multiple Choice ────────────────────────────────────────────────────────
  renderMultipleChoice(exercise, container, onSubmit) {
    const opts = document.createElement('div');
    opts.style.cssText = 'display:flex;flex-direction:column;gap:0.6rem;';
    let answered = false;

    exercise.options.forEach((option, index) => {
      const btn = document.createElement('button');
      btn.style.cssText = 'text-align:left;padding:0.9rem 1.1rem;background:var(--bg-secondary);border:2px solid transparent;border-radius:var(--radius-md);cursor:pointer;transition:all 0.15s;font-size:1rem;color:var(--text-primary);width:100%;';
      btn.onmouseenter = () => { if (!answered) btn.style.borderColor = 'var(--accent-primary)'; };
      btn.onmouseleave = () => { if (!answered) btn.style.borderColor = 'transparent'; };
      btn.innerHTML = `<span style="font-weight:700;margin-right:0.75rem;color:var(--accent-primary);">${String.fromCharCode(65+index)}.</span>${this.escapeHTML(option)}`;

      btn.onclick = () => {
        if (answered) return;
        const correct = index === exercise.correctAnswer;

        if (correct) {
          // Correct — green highlight and advance
          answered = true;
          opts.querySelectorAll('button').forEach(b => { b.style.cursor = 'default'; });
          btn.style.borderColor = '#10b981';
          btn.style.background = '#10b98122';
          btn.innerHTML += ' <span style="float:right;">✅</span>';
          setTimeout(() => onSubmit(true), 700);
        } else {
          // Wrong — red highlight, show correct, but DON'T advance
          // User can try again (only the wrong button is disabled)
          btn.style.borderColor = '#ef4444';
          btn.style.background = '#ef444422';
          btn.innerHTML += ' <span style="float:right;">❌</span>';
          btn.disabled = true;
          btn.style.cursor = 'not-allowed';

          // Pulse the correct answer to hint
          const correctBtn = opts.querySelectorAll('button')[exercise.correctAnswer];
          correctBtn.style.borderColor = '#f59e0b';
          correctBtn.style.background = '#f59e0b11';

          // Show a small "try again" message
          let tryAgain = container.querySelector('.try-again-msg');
          if (!tryAgain) {
            tryAgain = document.createElement('div');
            tryAgain.className = 'try-again-msg';
            tryAgain.style.cssText = 'margin-top:0.75rem;padding:0.6rem 1rem;background:#ef444422;border:1px solid #ef4444;border-radius:var(--radius-md);color:#ef4444;font-size:0.9rem;';
            container.appendChild(tryAgain);
          }
          tryAgain.textContent = '❌ Not quite — that option is eliminated. Try again!';

          // Call onSubmit(false) so hearts are deducted, but don't navigate away
          onSubmit(false);
        }
      };

      opts.appendChild(btn);
    });

    container.appendChild(opts);
  },

  // ── Fill in the Blank ──────────────────────────────────────────────────────
  renderFillBlank(exercise, container, onSubmit) {
    // Show code context with blank highlighted
    if (exercise.codeContext) {
      const pre = document.createElement('pre');
      pre.style.cssText = 'background:var(--bg-secondary);padding:1rem;border-radius:var(--radius-md);font-family:monospace;margin-bottom:1rem;font-size:0.95rem;';
      pre.innerHTML = this.escapeHTML(exercise.codeContext).replace('___', '<span style="background:#6366f133;border:2px dashed #6366f1;border-radius:4px;padding:0 0.5em;color:#6366f1;">___</span>');
      container.appendChild(pre);
    }

    const form = document.createElement('form');
    form.style.cssText = 'display:flex;gap:0.75rem;align-items:center;flex-wrap:wrap;';

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Type your answer...';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.style.cssText = 'flex:1;min-width:200px;padding:0.75rem 1rem;font-size:1rem;font-family:monospace;border:2px solid var(--border-color);border-radius:var(--radius-md);background:var(--bg-secondary);color:var(--text-primary);';
    form.appendChild(input);

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn btn-primary';
    submitBtn.textContent = 'Check ✓';
    form.appendChild(submitBtn);

    const feedback = document.createElement('div');
    feedback.style.cssText = 'width:100%;margin-top:0.5rem;font-size:0.9rem;';

    form.onsubmit = (e) => {
      e.preventDefault();
      const answer = input.value.trim();
      const correct = exercise.acceptedAnswers.some(a => a.toLowerCase() === answer.toLowerCase());
      if (correct) {
        feedback.innerHTML = `<span style="color:#10b981;font-weight:600;">✅ Correct!</span>`;
        input.style.borderColor = '#10b981';
        setTimeout(() => onSubmit(true), 700);
      } else {
        feedback.innerHTML = `<span style="color:#ef4444;">❌ Not quite. Try again!</span>`;
        input.style.borderColor = '#ef4444';
        input.focus(); input.select();
      }
    };

    form.appendChild(feedback);
    container.appendChild(form);
    setTimeout(() => input.focus(), 100);
  },

  // ── Output Prediction ──────────────────────────────────────────────────────
  renderOutputPrediction(exercise, container, onSubmit) {
    if (exercise.code) {
      const pre = document.createElement('pre');
      pre.style.cssText = 'background:var(--bg-secondary);padding:1rem;border-radius:var(--radius-md);overflow-x:auto;margin-bottom:1rem;font-size:0.9rem;border:1px solid var(--border-color);';
      pre.innerHTML = `<code>${this.escapeHTML(exercise.code)}</code>`;
      container.appendChild(pre);
    }

    const form = document.createElement('form');
    form.style.cssText = 'display:flex;flex-direction:column;gap:0.75rem;';

    const label = document.createElement('label');
    label.style.cssText = 'font-size:0.875rem;color:var(--text-secondary);';
    label.textContent = 'What will this code output?';
    form.appendChild(label);

    const textarea = document.createElement('textarea');
    textarea.rows = 3;
    textarea.placeholder = 'Type the exact output...';
    textarea.style.cssText = 'padding:0.75rem;font-family:monospace;font-size:0.95rem;border:2px solid var(--border-color);border-radius:var(--radius-md);background:var(--bg-secondary);color:var(--text-primary);resize:vertical;';
    form.appendChild(textarea);

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn btn-primary';
    submitBtn.textContent = 'Submit Answer';
    form.appendChild(submitBtn);

    const feedback = document.createElement('div');
    form.appendChild(feedback);

    form.onsubmit = (e) => {
      e.preventDefault();
      const answer = textarea.value.trim();
      const expected = (exercise.expectedOutput || '').trim();
      const correct = answer === expected;
      if (correct) {
        feedback.innerHTML = `<div style="padding:0.75rem;background:#10b98122;border:1px solid #10b981;border-radius:var(--radius-md);color:#10b981;font-weight:600;">✅ Correct!</div>`;
        setTimeout(() => onSubmit(true), 700);
      } else {
        feedback.innerHTML = `<div style="padding:0.75rem;background:#ef444422;border:1px solid #ef4444;border-radius:var(--radius-md);color:#ef4444;">❌ Not quite.<br><span style="font-size:0.85rem;">Expected: <code style="font-family:monospace;">${this.escapeHTML(expected)}</code></span></div>`;
      }
    };

    container.appendChild(form);
    setTimeout(() => textarea.focus(), 100);
  },

  // ── Circuit Builder ────────────────────────────────────────────────────────
  // Interactive logic gate sandbox with switches, button, and light bulb
  renderCircuitBuilder(exercise, container, onSubmit) {
    // Instructions
    const instructions = document.createElement('div');
    instructions.style.cssText = 'background:var(--bg-secondary);border-radius:var(--radius-md);padding:0.75rem 1rem;margin-bottom:0.75rem;font-size:0.875rem;color:var(--text-secondary);line-height:1.5;';
    instructions.innerHTML = `
      <strong style="color:var(--text-primary);">How to use:</strong>
      Click a component to add it → Click an output pin then an input pin to wire →
      <strong>Right-click</strong> to cancel a wire → <strong>Click SWITCH</strong> to toggle →
      <strong>Hold BUTTON</strong> to activate →
      💡 <strong>LIGHT</strong> accepts multiple inputs (OR logic) and has an output pin to chain into other gates →
      Use <strong>✂️ Delete</strong> mode to remove gates/wires
    `;
    container.appendChild(instructions);

    // Canvas
    const canvas = document.createElement('canvas');
    canvas.width = 760;
    canvas.height = 380;
    canvas.style.cssText = 'width:100%;border:2px solid var(--border-color);border-radius:var(--radius-md);display:block;cursor:crosshair;touch-action:none;';
    container.appendChild(canvas);

    // Palette
    const palette = document.createElement('div');
    palette.style.cssText = 'display:flex;gap:0.5rem;margin-top:0.75rem;flex-wrap:wrap;align-items:center;';

    const paletteLabel = document.createElement('span');
    paletteLabel.style.cssText = 'font-size:0.8rem;color:var(--text-tertiary);margin-right:0.25rem;';
    paletteLabel.textContent = 'Add:';
    palette.appendChild(paletteLabel);

    const gateGroups = [
      { label: '🔘 Switch', type: 'SWITCH', color: '#10b981' },
      { label: '⚡ Button', type: 'BUTTON', color: '#f59e0b' },
      { label: '💡 Light', type: 'LIGHT', color: '#fbbf24' },
      { label: 'AND', type: 'AND', color: '#6366f1' },
      { label: 'OR', type: 'OR', color: '#6366f1' },
      { label: 'NOT', type: 'NOT', color: '#6366f1' },
      { label: 'NAND', type: 'NAND', color: '#8b5cf6' },
      { label: 'NOR', type: 'NOR', color: '#8b5cf6' },
      { label: 'XOR', type: 'XOR', color: '#8b5cf6' },
    ];

    gateGroups.forEach(g => {
      const btn = document.createElement('button');
      btn.className = 'btn btn-secondary';
      btn.style.cssText = `font-size:0.8rem;padding:0.35rem 0.7rem;border-color:${g.color}44;`;
      btn.textContent = g.label;
      btn.onclick = () => Circuit.addGate(g.type, 80 + Math.random() * 500, 60 + Math.random() * 260);
      palette.appendChild(btn);
    });

    // Clear button
    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn btn-secondary';
    clearBtn.style.cssText = 'font-size:0.8rem;padding:0.35rem 0.7rem;margin-left:auto;color:#ef4444;border-color:#ef444444;';
    clearBtn.textContent = '🗑 Clear All';
    clearBtn.onclick = () => Circuit.clear();
    palette.appendChild(clearBtn);

    // Delete mode toggle
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-secondary';
    deleteBtn.style.cssText = 'font-size:0.8rem;padding:0.35rem 0.7rem;';
    deleteBtn.textContent = '✂️ Delete Mode: OFF';
    deleteBtn.onclick = () => {
      Circuit.deleteMode = !Circuit.deleteMode;
      deleteBtn.textContent = `✂️ Delete Mode: ${Circuit.deleteMode ? 'ON' : 'OFF'}`;
      deleteBtn.className = 'btn ' + (Circuit.deleteMode ? 'btn-primary' : 'btn-secondary');
      canvas.style.cursor = Circuit.deleteMode ? 'not-allowed' : 'crosshair';
      Circuit.wireStart = null;
      Circuit.draw();
    };
    palette.appendChild(deleteBtn);

    container.appendChild(palette);

    // Pre-load gates if exercise specifies them
    Circuit.init(canvas);
    if (exercise.preloadGates) {
      exercise.preloadGates.forEach(g => Circuit.addGate(g.type, g.x, g.y));
    }

    // Check + submit
    const checkRow = document.createElement('div');
    checkRow.style.cssText = 'display:flex;gap:0.75rem;margin-top:0.75rem;align-items:center;flex-wrap:wrap;';

    const checkBtn = document.createElement('button');
    checkBtn.className = 'btn btn-primary';
    checkBtn.textContent = '✓ Check Circuit';
    checkBtn.onclick = () => {
      Circuit.evaluate();
      const exported = Circuit.export();
      const correct = exercise.checkFunction
        ? exercise.checkFunction(exported, Circuit.gates, Circuit.wires)
        : this.defaultCircuitCheck(exported, exercise);

      const fb = document.getElementById('circuit-feedback');
      if (correct) {
        if (fb) fb.innerHTML = `<span style="color:#10b981;font-weight:600;">✅ Circuit is correct!</span>`;
        setTimeout(() => onSubmit(true), 800);
      } else {
        if (fb) fb.innerHTML = `<span style="color:#ef4444;">❌ Not quite — check your connections and try again.</span>`;
      }
    };
    checkRow.appendChild(checkBtn);

    // Hint button that shows a diagram
    if (exercise.hint) {
      const hintBtn = document.createElement('button');
      hintBtn.className = 'btn btn-secondary';
      hintBtn.style.cssText = 'font-size:0.8rem;';
      hintBtn.textContent = '🖼️ Show Hint Diagram';
      hintBtn.onclick = () => {
        const existing = document.getElementById('circuit-hint-diagram');
        if (existing) { existing.remove(); return; }
        const hintDiv = document.createElement('div');
        hintDiv.id = 'circuit-hint-diagram';
        hintDiv.style.cssText = 'margin-top:0.75rem;padding:1rem;background:var(--bg-secondary);border-radius:var(--radius-md);border:1px solid var(--accent-primary)44;';
        hintDiv.innerHTML = '<div style="font-size:0.8rem;color:var(--accent-primary);font-weight:600;margin-bottom:0.5rem;">💡 Hint: ' + exercise.hint + '</div>';
        // Draw a small diagram canvas
        const diagramCanvas = document.createElement('canvas');
        diagramCanvas.width = 600;
        diagramCanvas.height = 160;
        diagramCanvas.style.cssText = 'width:100%;border-radius:var(--radius-md);background:var(--bg-tertiary);display:block;';
        hintDiv.appendChild(diagramCanvas);
        checkRow.parentNode.insertBefore(hintDiv, checkRow.nextSibling);
        // Draw the hint diagram
        this.drawHintDiagram(diagramCanvas, exercise);
      };
      checkRow.appendChild(hintBtn);
    }

    const feedback = document.createElement('div');
    feedback.id = 'circuit-feedback';
    feedback.style.cssText = 'font-size:0.9rem;';
    checkRow.appendChild(feedback);

    container.appendChild(checkRow);
  },

  drawHintDiagram(canvas, exercise) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Dark background
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, W, H);

    // Parse the hint to figure out what to draw
    const hint = (exercise.hint || '').toLowerCase();
    const q = (exercise.question || '').toLowerCase();

    // Determine gate type from question/hint
    let gateType = 'AND';
    if (q.includes('or gate') || hint.includes('or gate')) gateType = 'OR';
    else if (q.includes('not gate') || hint.includes('not gate') || q.includes('inverter')) gateType = 'NOT';
    else if (q.includes('nand')) gateType = 'NAND';
    else if (q.includes('nor')) gateType = 'NOR';
    else if (q.includes('xnor')) gateType = 'XNOR';
    else if (q.includes('xor')) gateType = 'XOR';
    else if (q.includes('and gate') || hint.includes('and gate')) gateType = 'AND';
    else if (q.includes('half adder')) gateType = 'HALF_ADDER';

    const isNot = gateType === 'NOT';
    const isHalfAdder = gateType === 'HALF_ADDER';

    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (isHalfAdder) {
      // Draw half adder: 2 switches → XOR + AND → 2 lights
      this._drawDiagramGate(ctx, 'SWITCH', 30, 50, false);
      this._drawDiagramGate(ctx, 'SWITCH', 30, 110, false);
      this._drawDiagramGate(ctx, 'XOR', 200, 50, false);
      this._drawDiagramGate(ctx, 'AND', 200, 100, false);
      this._drawDiagramGate(ctx, 'LIGHT', 380, 50, false);
      this._drawDiagramGate(ctx, 'LIGHT', 380, 100, false);
      // Wires
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
      // SW1 → XOR in1
      ctx.beginPath(); ctx.moveTo(90, 65); ctx.lineTo(200, 65); ctx.stroke();
      // SW1 → AND in1
      ctx.beginPath(); ctx.moveTo(90, 65); ctx.lineTo(150, 65); ctx.lineTo(150, 110); ctx.lineTo(200, 110); ctx.stroke();
      // SW2 → XOR in2
      ctx.beginPath(); ctx.moveTo(90, 125); ctx.lineTo(150, 125); ctx.lineTo(150, 80); ctx.lineTo(200, 80); ctx.stroke();
      // SW2 → AND in2
      ctx.beginPath(); ctx.moveTo(90, 125); ctx.lineTo(200, 125); ctx.stroke();
      // XOR → Light1
      ctx.beginPath(); ctx.moveTo(270, 65); ctx.lineTo(380, 65); ctx.stroke();
      // AND → Light2
      ctx.beginPath(); ctx.moveTo(270, 112); ctx.lineTo(380, 112); ctx.stroke();
      // Labels
      ctx.fillStyle = '#94a3b8'; ctx.font = '9px sans-serif';
      ctx.fillText('Sum', 425, 65); ctx.fillText('Carry', 425, 112);
    } else {
      const inputs = isNot ? 1 : 2;
      const gx = 220, gy = H/2 - 25;

      // Draw switches
      if (inputs >= 1) this._drawDiagramGate(ctx, 'SWITCH', 40, isNot ? H/2 - 25 : H/2 - 45, false);
      if (inputs >= 2) this._drawDiagramGate(ctx, 'SWITCH', 40, H/2 + 20, false);

      // Draw gate
      this._drawDiagramGate(ctx, gateType, gx, gy, false);

      // Draw light
      this._drawDiagramGate(ctx, 'LIGHT', 400, H/2 - 25, false);

      // Wires
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
      if (inputs === 1) {
        ctx.beginPath(); ctx.moveTo(100, H/2); ctx.lineTo(gx, H/2); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(100, H/2 - 30); ctx.lineTo(gx, H/2 - 10); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(100, H/2 + 35); ctx.lineTo(gx, H/2 + 10); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(gx + 60, gy + 25); ctx.lineTo(400, H/2); ctx.stroke();

      // Labels
      ctx.fillStyle = '#64748b'; ctx.font = '9px sans-serif';
      ctx.fillText('Click to toggle', 60, isNot ? H/2 + 20 : H/2 + 55);
      ctx.fillText('Output', 430, H/2);
    }
  },

  _drawDiagramGate(ctx, type, x, y, active) {
    const W = 60, H = 50;
    const cx = x + W/2, cy = y + H/2;
    ctx.save();
    ctx.fillStyle = active ? 'rgba(16,185,129,0.3)' : 'rgba(51,65,85,0.9)';
    ctx.strokeStyle = active ? '#10b981' : '#64748b';
    ctx.lineWidth = 1.5;

    if (type === 'SWITCH') {
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x+4, y+4, W-8, H-8, 6);
      else ctx.rect(x+4, y+4, W-8, H-8);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = active ? '#10b981' : '#94a3b8';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('SW', cx, cy);
      // Output pin
      ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(x+W, cy, 4, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    } else if (type === 'LIGHT') {
      ctx.beginPath(); ctx.arc(cx, cy-4, 14, 0, Math.PI*2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = active ? '#fbbf24' : '#94a3b8';
      ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('💡', cx, cy-4);
      // Input pin
      ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(x, cy, 4, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    } else {
      // Logic gate shape
      ctx.beginPath();
      if (type === 'AND' || type === 'NAND') {
        ctx.moveTo(x+5, y); ctx.lineTo(x+W*0.45, y);
        ctx.bezierCurveTo(x+W+10, y, x+W+10, y+H, x+W*0.45, y+H);
        ctx.lineTo(x+5, y+H); ctx.closePath();
      } else if (type === 'NOT') {
        ctx.moveTo(x+5, y); ctx.lineTo(x+W-10, cy); ctx.lineTo(x+5, y+H); ctx.closePath();
      } else {
        ctx.moveTo(x+5, y); ctx.quadraticCurveTo(x+W*0.5, y, x+W, cy);
        ctx.quadraticCurveTo(x+W*0.5, y+H, x+5, y+H);
        ctx.quadraticCurveTo(x+W*0.25, cy, x+5, y); 
      }
      ctx.fill(); ctx.stroke();
      if (type === 'NAND' || type === 'NOR' || type === 'XNOR') {
        ctx.beginPath(); ctx.arc(x+W+5, cy, 4, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      }
      if (type === 'XOR' || type === 'XNOR') {
        ctx.beginPath(); ctx.moveTo(x-4, y); ctx.quadraticCurveTo(x+W*0.15, cy, x-4, y+H); ctx.stroke();
      }
      ctx.fillStyle = active ? '#10b981' : '#e2e8f0';
      ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(type === 'NOT' ? 'NOT' : type, cx, cy);
      // Pins
      const def = Circuit.GATE_TYPES[type];
      const inputs = def ? def.inputs : 2;
      for (let i = 0; i < inputs; i++) {
        const py = y + H/(inputs+1)*(i+1);
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(x, py, 4, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(x+W, cy, 4, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  },

  defaultCircuitCheck(exported, exercise) {
    // Default: check that there's at least one LIGHT gate that is on
    return Circuit.gates.some(g => (g.type === 'LIGHT' || g.type === 'OUTPUT') && g.value === true);
  },

  // ── Truth Table ────────────────────────────────────────────────────────────
  renderTruthTable(exercise, container, onSubmit) {
    const table = document.createElement('table');
    table.style.cssText = 'width:100%;border-collapse:collapse;font-family:monospace;';

    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    exercise.inputs.forEach(inp => {
      const th = document.createElement('th');
      th.textContent = inp;
      th.style.cssText = 'padding:0.6rem 1rem;border:1px solid var(--border-color);background:var(--bg-tertiary);font-weight:700;';
      headerRow.appendChild(th);
    });
    const outTh = document.createElement('th');
    outTh.textContent = 'Output';
    outTh.style.cssText = 'padding:0.6rem 1rem;border:1px solid var(--border-color);background:var(--accent-primary);color:white;font-weight:700;';
    headerRow.appendChild(outTh);
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    const numRows = Math.pow(2, exercise.inputs.length);
    const answers = [];

    for (let i = 0; i < numRows; i++) {
      const row = document.createElement('tr');
      const inputValues = [];

      for (let j = 0; j < exercise.inputs.length; j++) {
        const val = (i >> (exercise.inputs.length - 1 - j)) & 1;
        inputValues.push(val);
        const td = document.createElement('td');
        td.textContent = val;
        td.style.cssText = `padding:0.5rem 1rem;border:1px solid var(--border-color);text-align:center;background:${val ? '#10b98111' : 'transparent'};`;
        row.appendChild(td);
      }

      const outTd = document.createElement('td');
      outTd.style.cssText = 'padding:0.5rem 1rem;border:1px solid var(--border-color);text-align:center;';

      const btnGroup = document.createElement('div');
      btnGroup.style.cssText = 'display:flex;gap:0.4rem;justify-content:center;';

      let selected = null;
      ['0','1'].forEach(v => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = v;
        b.style.cssText = `width:2rem;height:2rem;border-radius:50%;border:2px solid var(--border-color);background:var(--bg-secondary);cursor:pointer;font-weight:700;transition:all 0.15s;`;
        b.onclick = () => {
          btnGroup.querySelectorAll('button').forEach(x => {
            x.style.background = 'var(--bg-secondary)';
            x.style.borderColor = 'var(--border-color)';
            x.style.color = 'var(--text-primary)';
          });
          b.style.background = v === '1' ? '#10b981' : '#ef4444';
          b.style.borderColor = v === '1' ? '#10b981' : '#ef4444';
          b.style.color = 'white';
          selected = v;
        };
        btnGroup.appendChild(b);
      });

      outTd.appendChild(btnGroup);
      row.appendChild(outTd);
      answers.push({ inputs: inputValues, getAnswer: () => selected });
      tbody.appendChild(row);
    }

    table.appendChild(tbody);
    container.appendChild(table);

    const submitBtn = document.createElement('button');
    submitBtn.className = 'btn btn-primary';
    submitBtn.textContent = 'Submit Table';
    submitBtn.style.marginTop = '1rem';
    submitBtn.onclick = () => {
      const allFilled = answers.every(a => a.getAnswer() !== null);
      if (!allFilled) {
        VFX.toast('Fill in all rows first!', 'info');
        return;
      }
      const correct = answers.every(({ inputs, getAnswer }) => {
        const expected = exercise.evaluateFunction(...inputs) ? '1' : '0';
        return getAnswer() === expected;
      });
      onSubmit(correct);
    };
    container.appendChild(submitBtn);
  },

  escapeHTML(str) {
    if (!str) return '';
    const d = document.createElement('div');
    d.textContent = String(str);
    return d.innerHTML;
  }
};
