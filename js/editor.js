// editor.js — Code editor with syntax highlighting, autocomplete, bracket pairing

const Editor = {
  _counter: 0,

  COMPLETIONS: {
    lua: ['print(','tostring(','tonumber(','type(','pairs(','ipairs(','table.insert(','table.remove(','table.concat(','string.len(','string.sub(','string.upper(','string.lower(','math.floor(','math.ceil(','math.abs(','math.max(','math.min(','math.random(','math.sqrt(','function','local','return','if','then','else','elseif','end','for','while','do','repeat','until','break','and','or','not','true','false','nil','playerScore','playerName','playerHealth','inventory'],
    javascript: ['console.log(','console.error(','console.warn(','document.getElementById(','document.querySelector(','addEventListener(','setTimeout(','setInterval(','Math.floor(','Math.ceil(','Math.round(','Math.random(','Math.max(','Math.min(','Math.abs(','Math.pow(','Array.from(','Object.keys(','Object.values(','JSON.stringify(','JSON.parse(','parseInt(','parseFloat(','Promise.resolve(','fetch(','const','let','var','function','return','if','else','for','while','switch','case','break','continue','class','new','this','async','await','try','catch','finally','throw','true','false','null','undefined','typeof','.map(','.filter(','.reduce(','.forEach(','.find(','.push(','.pop(','.slice(','.join(','.split(','.trim(','.includes(','.length','.toString(','.toUpperCase(','.toLowerCase('],
    python: ['print(','input(','len(','range(','type(','int(','str(','float(','list(','dict(','set(','abs(','max(','min(','sum(','sorted(','enumerate(','zip(','map(','filter(','def','return','if','elif','else','for','while','in','class','import','from','as','with','try','except','finally','raise','pass','break','continue','lambda','True','False','None','and','or','not','.append(','.extend(','.insert(','.remove(','.pop(','.sort(','.split(','.join(','.strip(','.upper(','.lower(','.format(','.items(','.keys(','.values(','.get('],
    html: ['<!DOCTYPE html>','<html>','</html>','<head>','</head>','<body>','</body>','<title>','</title>','<h1>','<h2>','<h3>','<p>','</p>','<div>','</div>','<span>','</span>','<a href="">','</a>','<img src="" alt="">','<ul>','</ul>','<ol>','</ol>','<li>','</li>','<form>','</form>','<input type="">','<button>','</button>','<label>','</label>','<table>','</table>','<tr>','</tr>','<td>','</td>','<th>','<header>','</header>','<nav>','</nav>','<main>','</main>','<footer>','</footer>','<section>','</section>','<style>','</style>','<script>','</script>'],
    css: ['color:','background-color:','background:','font-size:','font-weight:','font-family:','text-align:','line-height:','margin:','margin-top:','margin-bottom:','padding:','padding-top:','padding-bottom:','border:','border-radius:','width:','height:','max-width:','display:','flex','grid','block','inline','none','flex-direction:','justify-content:','align-items:','flex-wrap:','gap:','grid-template-columns:','position:','top:','bottom:','left:','right:','z-index:','overflow:','opacity:','transition:','animation:','transform:','box-shadow:','@media','@keyframes',':hover',':focus'],
  },

  PAIRS: { '(':')', '[':']', '{':'}', '"':'"', "'":"'", '`':'`' },

  // ── Syntax highlighting ────────────────────────────────────────────────────
  highlight(code, lang) {
    const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

    if (lang === 'lua') {
      return esc(code)
        // Comments first (gray)
        .replace(/(--\[\[[\s\S]*?\]\])/g, '<span style="color:#6b7280;font-style:italic;">$1</span>')
        .replace(/(--[^\n]*)/g, '<span style="color:#6b7280;font-style:italic;">$1</span>')
        // Strings
        .replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;)/g, '<span style="color:#a3e635;">$1</span>')
        // Numbers
        .replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#fb923c;">$1</span>')
        // Keywords
        .replace(/\b(function|local|return|if|then|else|elseif|end|for|while|do|repeat|until|break|and|or|not|in)\b/g, '<span style="color:#c084fc;">$1</span>')
        // Booleans/nil
        .replace(/\b(true|false|nil)\b/g, '<span style="color:#f472b6;">$1</span>')
        // Built-ins
        .replace(/\b(print|tostring|tonumber|type|pairs|ipairs|table|string|math|io|os|coroutine)\b/g, '<span style="color:#38bdf8;">$1</span>');
    }

    if (lang === 'javascript' || lang === 'js') {
      return esc(code)
        // Comments
        .replace(/(\/\/[^\n]*)/g, '<span style="color:#6b7280;font-style:italic;">$1</span>')
        .replace(/(\/\*[\s\S]*?\*\/)/g, '<span style="color:#6b7280;font-style:italic;">$1</span>')
        // Template literals
        .replace(/(`[^`]*`)/g, '<span style="color:#a3e635;">$1</span>')
        // Strings
        .replace(/(&quot;[^&\n]*?&quot;|&#39;[^&\n]*?&#39;)/g, '<span style="color:#a3e635;">$1</span>')
        // Numbers
        .replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#fb923c;">$1</span>')
        // Keywords
        .replace(/\b(const|let|var|function|return|if|else|for|while|switch|case|break|continue|class|new|this|super|extends|import|export|async|await|try|catch|finally|throw|typeof|instanceof|in|of|delete|void)\b/g, '<span style="color:#c084fc;">$1</span>')
        // Booleans/null
        .replace(/\b(true|false|null|undefined|NaN|Infinity)\b/g, '<span style="color:#f472b6;">$1</span>')
        // Built-ins
        .replace(/\b(console|Math|JSON|Array|Object|String|Number|Boolean|Date|Promise|Map|Set|parseInt|parseFloat|setTimeout|setInterval|fetch|document|window)\b/g, '<span style="color:#38bdf8;">$1</span>');
    }

    if (lang === 'python') {
      return esc(code)
        // Comments
        .replace(/(#[^\n]*)/g, '<span style="color:#6b7280;font-style:italic;">$1</span>')
        // Strings
        .replace(/("""[\s\S]*?"""|&#39;&#39;&#39;[\s\S]*?&#39;&#39;&#39;|&quot;[^&\n]*?&quot;|&#39;[^&\n]*?&#39;)/g, '<span style="color:#a3e635;">$1</span>')
        // Numbers
        .replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#fb923c;">$1</span>')
        // Keywords
        .replace(/\b(def|return|if|elif|else|for|while|in|class|import|from|as|with|try|except|finally|raise|pass|break|continue|lambda|yield|global|nonlocal|del|assert)\b/g, '<span style="color:#c084fc;">$1</span>')
        // Booleans/None
        .replace(/\b(True|False|None|and|or|not|is)\b/g, '<span style="color:#f472b6;">$1</span>')
        // Built-ins
        .replace(/\b(print|input|len|range|type|int|str|float|list|dict|set|tuple|bool|abs|max|min|sum|sorted|enumerate|zip|map|filter|open|isinstance)\b/g, '<span style="color:#38bdf8;">$1</span>');
    }

    if (lang === 'html') {
      return esc(code)
        .replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span style="color:#6b7280;font-style:italic;">$1</span>')
        .replace(/(&lt;\/?[\w-]+)/g, '<span style="color:#f472b6;">$1</span>')
        .replace(/(&gt;)/g, '<span style="color:#f472b6;">$1</span>')
        .replace(/([\w-]+=)(&quot;[^&]*?&quot;)/g, '<span style="color:#38bdf8;">$1</span><span style="color:#a3e635;">$2</span>');
    }

    if (lang === 'css') {
      return esc(code)
        .replace(/(\/\*[\s\S]*?\*\/)/g, '<span style="color:#6b7280;font-style:italic;">$1</span>')
        .replace(/([.#]?[\w-]+\s*\{)/g, '<span style="color:#f472b6;">$1</span>')
        .replace(/([\w-]+)(\s*:)/g, '<span style="color:#38bdf8;">$1</span>$2')
        .replace(/(:[\s]*)([\w#%.,\s()\/"-]+)(;)/g, '$1<span style="color:#a3e635;">$2</span>$3');
    }

    return esc(code);
  },

  create(container, options = {}) {
    const { language = 'javascript', value = '', onChange = null, onRun = null, readOnly = false } = options;
    const completions = this.COMPLETIONS[language] || this.COMPLETIONS.javascript;
    const fontSize = (typeof Storage !== 'undefined' && Storage.getSettings) ? (Storage.getSettings().fontSize || 14) : 14;

    // ── Wrapper ──────────────────────────────────────────────────────────
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'border:1px solid var(--border-color);border-radius:var(--radius-md);overflow:visible;position:relative;';

    // Toolbar
    const toolbar = document.createElement('div');
    toolbar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:0.35rem 0.75rem;background:var(--bg-tertiary);border-bottom:1px solid var(--border-color);border-radius:var(--radius-md) var(--radius-md) 0 0;';
    const langBadge = document.createElement('span');
    langBadge.style.cssText = 'font-size:0.7rem;font-weight:700;color:var(--accent-primary);font-family:monospace;letter-spacing:0.05em;';
    langBadge.textContent = language.toUpperCase();
    toolbar.appendChild(langBadge);
    const btnGroup = document.createElement('div');
    btnGroup.style.cssText = 'display:flex;gap:0.4rem;align-items:center;';
    const hint = document.createElement('span');
    hint.style.cssText = 'font-size:0.65rem;color:var(--text-tertiary);';
    hint.textContent = '⌘/Ctrl+Enter';
    btnGroup.appendChild(hint);
    const runBtn = document.createElement('button');
    runBtn.className = 'btn btn-primary';
    runBtn.style.cssText = 'font-size:0.78rem;padding:0.25rem 0.75rem;';
    runBtn.innerHTML = '▶ Run';
    runBtn.disabled = readOnly || !onRun;
    btnGroup.appendChild(runBtn);
    const resetBtn = document.createElement('button');
    resetBtn.className = 'btn btn-secondary';
    resetBtn.style.cssText = 'font-size:0.78rem;padding:0.25rem 0.5rem;';
    resetBtn.title = 'Reset';
    resetBtn.innerHTML = '↺';
    resetBtn.disabled = readOnly;
    btnGroup.appendChild(resetBtn);
    toolbar.appendChild(btnGroup);
    wrapper.appendChild(toolbar);

    // ── Editor area (highlight layer + textarea) ──────────────────────────
    const editorArea = document.createElement('div');
    editorArea.style.cssText = 'position:relative;background:var(--bg-secondary);border-radius:0 0 var(--radius-md) var(--radius-md);overflow:hidden;';

    const highlightPre = document.createElement('pre');
    highlightPre.setAttribute('aria-hidden','true');
    highlightPre.style.cssText = `position:absolute;top:0;left:0;right:0;bottom:0;margin:0;padding:1rem;font-family:'Monaco','Menlo','Consolas','Ubuntu Mono',monospace;font-size:${fontSize}px;line-height:1.6;white-space:pre-wrap;word-break:break-all;pointer-events:none;overflow:hidden;tab-size:2;`;

    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.readOnly = readOnly;
    textarea.spellcheck = false;
    textarea.autocomplete = 'off';
    textarea.autocorrect = 'off';
    textarea.autocapitalize = 'off';
    textarea.style.cssText = `position:relative;z-index:1;display:block;width:100%;min-height:220px;padding:1rem;font-family:'Monaco','Menlo','Consolas','Ubuntu Mono',monospace;font-size:${fontSize}px;line-height:1.6;background:transparent;color:transparent;caret-color:var(--text-primary);border:none;outline:none;resize:vertical;tab-size:2;box-sizing:border-box;`;

    editorArea.appendChild(highlightPre);
    editorArea.appendChild(textarea);
    wrapper.appendChild(editorArea);

    // Autocomplete dropdown
    const dropdown = document.createElement('div');
    dropdown.style.cssText = `position:absolute;z-index:9999;background:var(--bg-tertiary);border:1px solid var(--border-color);border-radius:var(--radius-md);box-shadow:0 8px 24px rgba(0,0,0,0.4);max-height:180px;overflow-y:auto;display:none;min-width:180px;font-family:monospace;font-size:${fontSize}px;`;
    wrapper.appendChild(dropdown);

    // Append to container FIRST so DOM is ready
    container.appendChild(wrapper);

    // ── Sync highlight ────────────────────────────────────────────────────
    const syncHighlight = () => {
      highlightPre.innerHTML = this.highlight(textarea.value, language) + '\n';
      highlightPre.scrollTop = textarea.scrollTop;
    };
    syncHighlight();

    textarea.addEventListener('scroll', () => { highlightPre.scrollTop = textarea.scrollTop; });

    // ── Autocomplete ──────────────────────────────────────────────────────
    let selectedIdx = -1, suggestions = [];

    const hide = () => { dropdown.style.display = 'none'; selectedIdx = -1; suggestions = []; };

    const getCurrentWord = (text, pos) => {
      let s = pos - 1;
      while (s >= 0 && /[\w.]/.test(text[s])) s--;
      return text.slice(s + 1, pos);
    };

    const apply = (sug) => {
      const pos = textarea.selectionStart;
      const word = getCurrentWord(textarea.value, pos);
      const before = textarea.value.slice(0, pos - word.length);
      const after = textarea.value.slice(pos);
      let insert = sug, cursor = sug.length;
      if (insert.endsWith('(')) { insert += ')'; cursor = insert.length - 1; }
      textarea.value = before + insert + after;
      textarea.selectionStart = textarea.selectionEnd = before.length + cursor;
      hide(); textarea.focus();
      syncHighlight();
      if (onChange) onChange(textarea.value);
    };

    const showDropdown = (items) => {
      if (!items.length) { hide(); return; }
      suggestions = items; selectedIdx = 0;
      dropdown.innerHTML = '';
      items.forEach((item, i) => {
        const el = document.createElement('div');
        el.style.cssText = `padding:0.35rem 0.75rem;cursor:pointer;${i===0?'background:var(--accent-primary)22;':''}`;
        const word = getCurrentWord(textarea.value, textarea.selectionStart);
        const mi = item.toLowerCase().indexOf(word.toLowerCase());
        if (mi >= 0 && word) {
          const e = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
          el.innerHTML = e(item.slice(0,mi)) + `<strong style="color:var(--accent-primary);">${e(item.slice(mi,mi+word.length))}</strong>` + e(item.slice(mi+word.length));
        } else { el.textContent = item; }
        el.onmouseenter = () => { dropdown.querySelectorAll('div').forEach((d,j)=>d.style.background=j===i?'var(--accent-primary)22':''); selectedIdx=i; };
        el.onmousedown = (ev) => { ev.preventDefault(); apply(item); };
        dropdown.appendChild(el);
      });
      // Position
      const lines = textarea.value.substring(0, textarea.selectionStart).split('\n');
      const lh = fontSize * 1.6;
      const top = editorArea.offsetTop + lines.length * lh + 4;
      const left = Math.min(editorArea.offsetLeft + 16 + lines[lines.length-1].length * fontSize * 0.6, wrapper.offsetWidth - 200);
      dropdown.style.top = top + 'px';
      dropdown.style.left = left + 'px';
      dropdown.style.display = 'block';
    };

    const updateSuggestions = () => {
      const word = getCurrentWord(textarea.value, textarea.selectionStart);
      if (word.length < 2) { hide(); return; }
      showDropdown(completions.filter(c => c.toLowerCase().startsWith(word.toLowerCase()) && c !== word).slice(0, 8));
    };

    // ── Key events ────────────────────────────────────────────────────────
    textarea.addEventListener('keydown', (e) => {
      // Dropdown navigation
      if (dropdown.style.display !== 'none' && suggestions.length) {
        if (e.key === 'ArrowDown') { e.preventDefault(); selectedIdx = Math.min(selectedIdx+1, suggestions.length-1); dropdown.querySelectorAll('div').forEach((d,i)=>d.style.background=i===selectedIdx?'var(--accent-primary)22':''); return; }
        if (e.key === 'ArrowUp')   { e.preventDefault(); selectedIdx = Math.max(selectedIdx-1, 0); dropdown.querySelectorAll('div').forEach((d,i)=>d.style.background=i===selectedIdx?'var(--accent-primary)22':''); return; }
        if (e.key === 'Tab' || e.key === 'Enter') { if (selectedIdx >= 0) { e.preventDefault(); apply(suggestions[selectedIdx]); return; } }
        if (e.key === 'Escape') { hide(); return; }
      }

      // Tab → 2 spaces
      if (e.key === 'Tab') {
        e.preventDefault();
        const s = textarea.selectionStart, end = textarea.selectionEnd;
        textarea.value = textarea.value.substring(0,s) + '  ' + textarea.value.substring(end);
        textarea.selectionStart = textarea.selectionEnd = s + 2;
        syncHighlight(); if (onChange) onChange(textarea.value); return;
      }

      // Auto-pair
      if (this.PAIRS[e.key] && !readOnly) {
        const s = textarea.selectionStart, end = textarea.selectionEnd;
        const sel = textarea.value.slice(s, end);
        const close = this.PAIRS[e.key];
        e.preventDefault();
        if (sel.length > 0) {
          textarea.value = textarea.value.slice(0,s) + e.key + sel + close + textarea.value.slice(end);
          textarea.selectionStart = s+1; textarea.selectionEnd = end+1;
        } else {
          textarea.value = textarea.value.slice(0,s) + e.key + close + textarea.value.slice(s);
          textarea.selectionStart = textarea.selectionEnd = s+1;
        }
        syncHighlight(); if (onChange) onChange(textarea.value); return;
      }

      // Skip over closing char
      if ([')',']}', "'", '"', '`'].includes(e.key)) {
        const s = textarea.selectionStart;
        if (textarea.value[s] === e.key) { e.preventDefault(); textarea.selectionStart = textarea.selectionEnd = s+1; return; }
      }

      // Smart backspace
      if (e.key === 'Backspace' && !readOnly) {
        const s = textarea.selectionStart;
        if (this.PAIRS[textarea.value[s-1]] === textarea.value[s]) {
          e.preventDefault();
          textarea.value = textarea.value.slice(0,s-1) + textarea.value.slice(s+1);
          textarea.selectionStart = textarea.selectionEnd = s-1;
          syncHighlight(); if (onChange) onChange(textarea.value); return;
        }
      }

      // Ctrl/Cmd+Enter → run (check BEFORE smart enter)
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (onRun && !readOnly) onRun(textarea.value);
        return;
      }

      // Smart Enter (auto-indent) — only plain Enter, not Ctrl/Cmd+Enter
      if (e.key === 'Enter' && !readOnly && !e.ctrlKey && !e.metaKey) {
        const s = textarea.selectionStart;
        const lineStart = textarea.value.lastIndexOf('\n', s-1) + 1;
        const indent = textarea.value.slice(lineStart, s).match(/^(\s*)/)[1];
        const cb = textarea.value[s-1], ca = textarea.value[s];
        e.preventDefault();
        let ins;
        if (['{','(','['].includes(cb) && [')',']','}'].includes(ca)) {
          ins = '\n' + indent + '  \n' + indent;
          textarea.value = textarea.value.slice(0,s) + ins + textarea.value.slice(s);
          textarea.selectionStart = textarea.selectionEnd = s + indent.length + 3;
        } else {
          ins = '\n' + indent + (['{','('].includes(cb) ? '  ' : '');
          textarea.value = textarea.value.slice(0,s) + ins + textarea.value.slice(s);
          textarea.selectionStart = textarea.selectionEnd = s + ins.length;
        }
        syncHighlight(); if (onChange) onChange(textarea.value); return;
      }

    });

    textarea.addEventListener('input', () => {
      syncHighlight();
      if (onChange) onChange(textarea.value);
      updateSuggestions();
    });

    textarea.addEventListener('click', hide);
    textarea.addEventListener('blur', () => setTimeout(hide, 150));

    runBtn.addEventListener('click', () => { if (onRun && !readOnly) onRun(textarea.value); });
    resetBtn.addEventListener('click', () => { textarea.value = value; syncHighlight(); hide(); textarea.focus(); if (onChange) onChange(value); });

    return {
      getValue: () => textarea.value,
      setValue: (val) => { textarea.value = val; syncHighlight(); hide(); },
      focus: () => textarea.focus(),
      destroy: () => wrapper.remove()
    };
  }
};

function escHTML(s) {
  if (!s) return '';
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
