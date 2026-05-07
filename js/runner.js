// runner.js — Code execution engine

const Runner = {
  pyodideLoading: false,

  async run(code, language) {
    language = (language || 'javascript').toLowerCase();
    try {
      switch (language) {
        case 'javascript': case 'js': return this.runJavaScript(code);
        case 'html':   return this.runHTML(code);
        case 'css':    return this.runCSS(code);
        case 'python': case 'py': return await this.runPython(code);
        case 'lua':    return await this.runLua(code);
        case 'sql':    return await this.runSQL(code);
        default:       return await this.runPiston(code, language);
      }
    } catch (err) {
      return { success: false, output: '', error: err.message };
    }
  },

  // ── JavaScript — run directly in a sandboxed Function, no iframe ──────────
  runJavaScript(code) {
    const output = [];
    const fakeConsole = {
      log:   (...a) => output.push(a.map(v => this._fmt(v)).join(' ')),
      error: (...a) => output.push('Error: ' + a.map(v => this._fmt(v)).join(' ')),
      warn:  (...a) => output.push('Warn: '  + a.map(v => this._fmt(v)).join(' ')),
      info:  (...a) => output.push(a.map(v => this._fmt(v)).join(' ')),
    };
    try {
      // Use Function constructor to get a clean scope with our console
      const fn = new Function('console', 'Math', 'JSON', 'parseInt', 'parseFloat',
        'isNaN', 'isFinite', 'Array', 'Object', 'String', 'Number', 'Boolean',
        'Date', 'RegExp', 'Error', 'Map', 'Set', 'Promise', 'setTimeout',
        code
      );
      fn(fakeConsole, Math, JSON, parseInt, parseFloat,
         isNaN, isFinite, Array, Object, String, Number, Boolean,
         Date, RegExp, Error, Map, Set, Promise, setTimeout);
      return { success: true, output: output.join('\n') || '(no output)' };
    } catch (err) {
      return { success: false, output: output.join('\n'), error: err.message };
    }
  },

  _fmt(v) {
    if (v === null) return 'null';
    if (v === undefined) return 'undefined';
    if (typeof v === 'object') {
      try { return JSON.stringify(v); } catch { return String(v); }
    }
    return String(v);
  },

  // ── HTML — render in a visible iframe ─────────────────────────────────────
  runHTML(code) {
    // Find or create the preview iframe
    let iframe = document.getElementById('html-preview-iframe');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'html-preview-iframe';
      iframe.style.cssText = 'width:100%;height:300px;border:1px solid var(--border-color);border-radius:var(--radius-md);margin-top:0.5rem;background:white;display:block;';
      iframe.sandbox = 'allow-scripts allow-same-origin';
      // Try to insert after the output container, or after exercise container
      const targets = ['output-container', 'exercise-container', 'step-code-area'];
      let inserted = false;
      for (const id of targets) {
        const el = document.getElementById(id);
        if (el) {
          el.parentNode?.insertBefore(iframe, el.nextSibling);
          inserted = true;
          break;
        }
      }
      if (!inserted) document.body.appendChild(iframe);
    }
    iframe.style.display = 'block';
    // Use blob URL instead of srcdoc to avoid file:// CORS issues
    const blob = new Blob([code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    // Revoke previous blob URL if any
    if (iframe._blobUrl) URL.revokeObjectURL(iframe._blobUrl);
    iframe._blobUrl = url;
    iframe.src = url;
    return { success: true, output: '(HTML rendered in preview below ↓)' };
  },

  // ── CSS — render with sample HTML ─────────────────────────────────────────
  runCSS(code) {
    const html = `<!DOCTYPE html><html><head><style>
      body{font-family:sans-serif;margin:1.5rem;background:#fff;color:#111;}
      ${code}
    </style></head><body>
      <h1>Heading 1</h1><h2>Heading 2</h2>
      <p>A paragraph with <a href="#">a link</a> and <strong>bold</strong> text.</p>
      <button class="btn">Button</button>
      <div class="box" style="margin-top:1rem;">Box (.box)</div>
      <div class="card" style="margin-top:1rem;">Card (.card)</div>
      <div class="container" style="margin-top:1rem;"><div class="item">Item 1</div><div class="item">Item 2</div></div>
    </body></html>`;
    return this.runHTML(html);
  },

  // ── Python via Pyodide ─────────────────────────────────────────────────────
  async runPython(code) {
    if (!window.pyodide) {
      if (this.pyodideLoading) {
        // Wait for it
        await new Promise(r => { const t = setInterval(() => { if (window.pyodide) { clearInterval(t); r(); } }, 200); });
      } else {
        this.pyodideLoading = true;
        if (!document.querySelector('script[src*="pyodide"]')) {
          await new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js';
            s.onload = resolve; s.onerror = reject;
            document.head.appendChild(s);
          });
        }
        window.pyodide = await loadPyodide();
        this.pyodideLoading = false;
      }
    }
    try {
      await window.pyodide.runPythonAsync('import sys\nfrom io import StringIO\nsys.stdout = StringIO()\nsys.stderr = StringIO()');
      await window.pyodide.runPythonAsync(code);
      const out = await window.pyodide.runPythonAsync('sys.stdout.getvalue()');
      const err = await window.pyodide.runPythonAsync('sys.stderr.getvalue()');
      return { success: !err, output: out || '(no output)', error: err || '' };
    } catch (err) {
      return { success: false, output: '', error: err.message };
    }
  },

  // ── Lua via Fengari ────────────────────────────────────────────────────────
  async runLua(code) {
    if (!window.fengari) {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/fengari-web@0.1.4/dist/fengari-web.js';
        s.onload = resolve; s.onerror = reject;
        document.head.appendChild(s);
      });
      await new Promise(r => setTimeout(r, 100));
    }
    try {
      const output = [];
      const L = fengari.lauxlib.luaL_newstate();
      fengari.lualib.luaL_openlibs(L);

      // Case-insensitive print: normalize Print/PRINT/print → print
      const normalizedCode = code.replace(/\bPrint\b|\bPRINT\b/g, 'print');

      // Override print — also clean up float formatting (1024.0 → 1024)
      fengari.lua.lua_pushjsfunction(L, (LS) => {
        const n = fengari.lua.lua_gettop(LS);
        const parts = [];
        for (let i = 1; i <= n; i++) {
          fengari.lua.lua_getglobal(LS, fengari.to_luastring('tostring'));
          fengari.lua.lua_pushvalue(LS, i);
          fengari.lua.lua_call(LS, 1, 1);
          let val = fengari.lua.lua_tojsstring(LS, -1);
          // Fix: strip trailing .0 from integer-valued floats
          if (/^-?\d+\.0$/.test(val)) val = val.slice(0, -2);
          parts.push(val);
          fengari.lua.lua_pop(LS, 1);
        }
        output.push(parts.join('\t'));
        return 0;
      });
      fengari.lua.lua_setglobal(L, fengari.to_luastring('print'));

      const result = fengari.lauxlib.luaL_dostring(L, fengari.to_luastring(normalizedCode));
      if (result !== fengari.lua.LUA_OK) {
        const errMsg = fengari.lua.lua_tojsstring(L, -1);
        return { success: false, output: output.join('\n'), error: errMsg };
      }
      return { success: true, output: output.join('\n') || '(no output)' };
    } catch (err) {
      return { success: false, output: '', error: err.message };
    }
  },

  // ── SQL via sql.js ─────────────────────────────────────────────────────────
  async runSQL(code) {
    if (!window.SQL) {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/sql-wasm.js';
        s.onload = async () => {
          window.SQL = await initSqlJs({ locateFile: f => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${f}` });
          window._sqldb = new window.SQL.Database();
          resolve();
        };
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    try {
      const results = [];
      for (const stmt of code.split(';').map(s => s.trim()).filter(Boolean)) {
        const res = window._sqldb.exec(stmt);
        if (res.length) {
          const { columns, values } = res[0];
          results.push(columns.join(' | '));
          results.push(columns.map(() => '---').join(' | '));
          values.forEach(row => results.push(row.join(' | ')));
        } else {
          results.push('OK');
        }
      }
      return { success: true, output: results.join('\n') || '(no output)' };
    } catch (err) {
      return { success: false, output: '', error: err.message };
    }
  },

  // ── Piston API ─────────────────────────────────────────────────────────────
  async runPiston(code, language) {
    const map = { cpp:'c++', ts:'typescript', py:'python', js:'javascript' };
    const lang = map[language] || language;
    try {
      const res = await fetch('https://emkc.org/api/v2/piston/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: lang, version: '*', files: [{ content: code }] })
      });
      const data = await res.json();
      if (data.run) {
        return { success: !data.run.stderr, output: data.run.stdout || data.run.stderr || '(no output)', error: data.run.stderr };
      }
      return { success: false, output: '', error: 'Execution failed' };
    } catch (err) {
      return { success: false, output: '', error: 'Network error: ' + err.message };
    }
  }
};
