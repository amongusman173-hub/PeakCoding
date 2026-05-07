// challenges.js — Challenges page (fixed: no duplicate, clear UI, proper completion)
class ChallengesPage {
  constructor() {
    this.selectedLang = 'all';
    this.selectedDiff = 'all';
  }

  render(container, params) {
    if (params && params.id) {
      this.renderDetail(container, params.id);
    } else {
      this.renderList(container);
    }
  }

  renderList(container) {
    const allLangs = ['all', ...new Set(ContentRegistry.challenges.map(c => c.language))];
    container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.style.cssText = 'max-width:1000px;margin:0 auto;padding:1.5rem;';

    wrap.innerHTML =
      '<header style="margin-bottom:1.5rem;">' +
      '<h1 style="font-size:1.75rem;margin-bottom:0.25rem;">🏆 Challenges</h1>' +
      '<p style="color:var(--text-secondary);font-size:0.9rem;">Each challenge teaches a concept, then asks you to solve a similar problem yourself.</p>' +
      '</header>' +
      '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.75rem;align-items:center;" id="lang-filters"></div>' +
      '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1.5rem;align-items:center;" id="diff-filters"></div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1rem;" id="challenges-grid"></div>';
    container.appendChild(wrap);

    // Language filters
    const langFilters = document.getElementById('lang-filters');
    const ll = document.createElement('span');
    ll.style.cssText = 'font-size:0.8rem;color:var(--text-tertiary);';
    ll.textContent = 'Language:';
    langFilters.appendChild(ll);
    allLangs.forEach(lang => {
      const btn = document.createElement('button');
      btn.className = 'btn ' + (lang === this.selectedLang ? 'btn-primary' : 'btn-secondary');
      btn.style.cssText = 'font-size:0.78rem;padding:0.25rem 0.65rem;';
      btn.textContent = lang === 'all' ? 'All' : lang.toUpperCase();
      btn.addEventListener('click', () => { this.selectedLang = lang; this.renderList(container); });
      langFilters.appendChild(btn);
    });

    // Difficulty filters
    const diffFilters = document.getElementById('diff-filters');
    const dl = document.createElement('span');
    dl.style.cssText = 'font-size:0.8rem;color:var(--text-tertiary);';
    dl.textContent = 'Difficulty:';
    diffFilters.appendChild(dl);
    const diffColors = { easy:'#10b981', medium:'#f59e0b', hard:'#ef4444' };
    ['all','easy','medium','hard'].forEach(diff => {
      const btn = document.createElement('button');
      btn.className = 'btn ' + (diff === this.selectedDiff ? 'btn-primary' : 'btn-secondary');
      btn.style.cssText = 'font-size:0.78rem;padding:0.25rem 0.65rem;' + (diff !== 'all' ? 'border-color:' + diffColors[diff] + '55;' : '');
      btn.textContent = diff === 'all' ? 'All' : diff.charAt(0).toUpperCase() + diff.slice(1);
      btn.addEventListener('click', () => { this.selectedDiff = diff; this.renderList(container); });
      diffFilters.appendChild(btn);
    });

    // Challenge cards
    const grid = document.getElementById('challenges-grid');
    let challenges = ContentRegistry.challenges;
    if (this.selectedLang !== 'all') challenges = challenges.filter(c => c.language === this.selectedLang);
    if (this.selectedDiff !== 'all') challenges = challenges.filter(c => c.difficulty === this.selectedDiff);

    const progress = Storage.getCourseProgress('challenges');

    if (!challenges.length) {
      grid.innerHTML = '<p style="color:var(--text-tertiary);grid-column:1/-1;text-align:center;padding:2rem;">No challenges found.</p>';
      return;
    }

    challenges.forEach(ch => {
      const globalIdx = ContentRegistry.challenges.findIndex(c => c.id === ch.id);
      const isCompleted = progress.completedLessons.includes(globalIdx);
      const color = diffColors[ch.difficulty] || '#64748b';

      const card = document.createElement('div');
      card.className = 'glass-panel';
      card.style.cssText = 'padding:1.25rem;cursor:pointer;transition:transform 0.15s;border-left:3px solid ' + color + ';';
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX-r.left)/r.width-0.5, y = (e.clientY-r.top)/r.height-0.5;
        card.style.transform = 'perspective(600px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg) scale(1.02)';
      });
      card.addEventListener('mouseleave', () => { card.style.transform=''; });

      card.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:0.5rem;">' +
        '<div style="font-weight:700;">' + ch.title + '</div>' +
        (isCompleted ? '<span title="Completed">✅</span>' : '') +
        '</div>' +
        '<p style="color:var(--text-secondary);font-size:0.82rem;margin-bottom:0.75rem;line-height:1.4;">' + ch.description + '</p>' +
        '<div style="display:flex;gap:0.4rem;flex-wrap:wrap;">' +
        '<span style="padding:0.15rem 0.5rem;background:' + color + '22;color:' + color + ';border-radius:999px;font-size:0.7rem;font-weight:700;">' + ch.difficulty + '</span>' +
        '<span style="padding:0.15rem 0.5rem;background:var(--bg-tertiary);border-radius:999px;font-size:0.7rem;">' + ch.language.toUpperCase() + '</span>' +
        '<span style="padding:0.15rem 0.5rem;background:var(--accent-primary)22;color:var(--accent-primary);border-radius:999px;font-size:0.7rem;font-weight:700;">⭐ ' + ch.xpReward + ' XP</span>' +
        '</div>';

      card.addEventListener('click', () => App.navigate('challenges', { id: ch.id }));
      grid.appendChild(card);
    });
  }

  renderDetail(container, challengeId) {
    const challenge = ContentRegistry.challenges.find(c => c.id === challengeId);
    if (!challenge) {
      container.innerHTML = '<div class="glass-panel" style="padding:2rem;text-align:center;margin:2rem;"><h2>Challenge not found</h2><button class="btn btn-primary" id="ch-back">← Back</button></div>';
      document.getElementById('ch-back')?.addEventListener('click', () => App.navigate('challenges'));
      return;
    }

    const diffColors = { easy:'#10b981', medium:'#f59e0b', hard:'#ef4444' };
    const color = diffColors[challenge.difficulty] || '#64748b';
    const globalIdx = ContentRegistry.challenges.findIndex(c => c.id === challengeId);
    const isCompleted = Storage.getCourseProgress('challenges').completedLessons.includes(globalIdx);

    container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.style.cssText = 'max-width:900px;margin:0 auto;padding:1.5rem;';

    // Header
    const header = document.createElement('div');
    header.className = 'glass-panel';
    header.style.cssText = 'padding:1.25rem;margin-bottom:1rem;border-left:4px solid ' + color + ';';
    header.innerHTML =
      '<button class="btn btn-secondary" id="ch-back-btn" style="margin-bottom:0.75rem;">← Challenges</button>' +
      '<div style="display:flex;align-items:start;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">' +
      '<div><h1 style="font-size:1.4rem;margin-bottom:0.25rem;">' + challenge.title + '</h1>' +
      '<p style="color:var(--text-secondary);font-size:0.875rem;">' + challenge.description + '</p></div>' +
      (isCompleted ? '<div style="padding:0.5rem 1rem;background:#10b98122;border:1px solid #10b981;border-radius:var(--radius-md);color:#10b981;font-weight:600;white-space:nowrap;">✅ Completed</div>' : '') +
      '</div>' +
      '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.75rem;">' +
      '<span style="padding:0.25rem 0.65rem;background:' + color + '22;color:' + color + ';border-radius:999px;font-size:0.78rem;font-weight:700;">' + challenge.difficulty + '</span>' +
      '<span style="padding:0.25rem 0.65rem;background:var(--bg-tertiary);border-radius:999px;font-size:0.78rem;">' + challenge.language.toUpperCase() + '</span>' +
      '<span style="padding:0.25rem 0.65rem;background:var(--accent-primary)22;color:var(--accent-primary);border-radius:999px;font-size:0.78rem;font-weight:700;">⭐ ' + challenge.xpReward + ' XP</span>' +
      '</div>';
    wrap.appendChild(header);

    // ── STEP 1: Learn — show a worked example (different from the challenge) ──
    const learnPanel = document.createElement('div');
    learnPanel.className = 'glass-panel';
    learnPanel.style.cssText = 'padding:1.25rem;margin-bottom:1rem;border-top:3px solid #10b981;';

    const learnHeader = document.createElement('div');
    learnHeader.style.cssText = 'display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;';
    learnHeader.innerHTML =
      '<span style="background:#10b98122;color:#10b981;padding:0.2rem 0.6rem;border-radius:999px;font-size:0.72rem;font-weight:700;white-space:nowrap;">📖 LEARN</span>' +
      '<span style="font-weight:600;font-size:0.95rem;">Study this example first</span>';
    learnPanel.appendChild(learnHeader);

    const learnDesc = document.createElement('p');
    learnDesc.style.cssText = 'color:var(--text-secondary);font-size:0.85rem;margin-bottom:0.75rem;padding:0.6rem 0.75rem;background:var(--bg-secondary);border-radius:var(--radius-md);border-left:3px solid #10b981;';
    learnDesc.textContent = challenge.learnDescription || 'Run this example to see how it works. Study the pattern, then try the challenge below.';
    learnPanel.appendChild(learnDesc);

    const learnEditorWrap = document.createElement('div');
    const learnOutputDiv = document.createElement('div');
    learnOutputDiv.style.marginTop = '0.5rem';

    // Use exampleCode if provided, otherwise generate a simpler version
    const exampleCode = challenge.exampleCode || this._generateExample(challenge);
    Editor.create(learnEditorWrap, {
      language: challenge.language,
      value: exampleCode,
      onRun: async (code) => {
        const result = await Runner.run(code, challenge.language);
        learnOutputDiv.innerHTML = Exercises.buildOutputHTML(result);
      }
    });
    learnPanel.appendChild(learnEditorWrap);
    learnPanel.appendChild(learnOutputDiv);
    wrap.appendChild(learnPanel);

    // ── STEP 2: Challenge — blank editor, user writes their solution ──
    const challengePanel = document.createElement('div');
    challengePanel.className = 'glass-panel';
    challengePanel.style.cssText = 'padding:1.25rem;margin-bottom:1rem;border-top:3px solid #6366f1;';

    const challengeHeader = document.createElement('div');
    challengeHeader.style.cssText = 'display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;';
    challengeHeader.innerHTML =
      '<span style="background:#6366f122;color:#6366f1;padding:0.2rem 0.6rem;border-radius:999px;font-size:0.72rem;font-weight:700;white-space:nowrap;">✏️ YOUR TURN</span>' +
      '<span style="font-weight:600;font-size:0.95rem;">Now solve it yourself</span>';
    challengePanel.appendChild(challengeHeader);

    const taskDesc = document.createElement('p');
    taskDesc.style.cssText = 'color:var(--text-secondary);font-size:0.85rem;margin-bottom:0.75rem;padding:0.6rem 0.75rem;background:var(--bg-secondary);border-radius:var(--radius-md);border-left:3px solid #6366f1;';
    taskDesc.textContent = challenge.description;
    challengePanel.appendChild(taskDesc);

    const editorWrap = document.createElement('div');
    const outputDiv = document.createElement('div');
    outputDiv.style.marginTop = '0.75rem';
    const resultDiv = document.createElement('div');
    resultDiv.style.marginTop = '0.5rem';

    let attempts = 0;
    let solved = isCompleted;

    Editor.create(editorWrap, {
      language: challenge.language,
      value: challenge.starterCode || '',
      onRun: async (code) => {
        attempts++;
        outputDiv.innerHTML = '<p style="color:var(--text-tertiary);font-size:0.875rem;padding:0.5rem;">Running...</p>';
        const result = await Runner.run(code, challenge.language);
        outputDiv.innerHTML = Exercises.buildOutputHTML(result);

        if (solved) {
          resultDiv.innerHTML = '<div style="padding:0.75rem;background:#10b98122;border:1px solid #10b981;border-radius:var(--radius-md);color:#10b981;font-size:0.875rem;">✅ Already completed — great practice!</div>';
          return;
        }

        const correct = challenge.checkFunction
          ? challenge.checkFunction(code, result)
          : (challenge.expectedOutput && result.output.trim() === challenge.expectedOutput.trim());

        if (correct) {
          solved = true;
          Storage.addXP(challenge.xpReward);
          Storage.markLessonComplete('challenges', globalIdx);
          App.updateUI();
          resultDiv.innerHTML = '<div style="padding:1rem;background:#10b98122;border:1px solid #10b981;border-radius:var(--radius-md);color:#10b981;font-weight:600;font-size:1rem;">🎉 Challenge Complete! +' + challenge.xpReward + ' XP</div>';
          VFX.confetti(window.innerWidth/2, window.innerHeight/2, 40);
          VFX.toast('Challenge complete! +' + challenge.xpReward + ' XP', 'success');
        } else if (attempts >= 3 && challenge.hint) {
          resultDiv.innerHTML = '<div style="padding:0.75rem;background:#f59e0b22;border:1px solid #f59e0b;border-radius:var(--radius-md);color:#f59e0b;font-size:0.875rem;">💡 Hint: ' + challenge.hint + '</div>';
        } else if (attempts >= 2) {
          resultDiv.innerHTML = '<div style="padding:0.6rem 0.75rem;background:var(--bg-secondary);border-radius:var(--radius-md);color:var(--text-secondary);font-size:0.8rem;">Not quite. Check your output matches what\'s expected. ' + (challenge.expectedOutput ? 'Expected: <code style="font-family:monospace;">' + challenge.expectedOutput + '</code>' : '') + '</div>';
        }
      }
    });

    challengePanel.appendChild(editorWrap);
    challengePanel.appendChild(outputDiv);
    challengePanel.appendChild(resultDiv);
    wrap.appendChild(challengePanel);
    container.appendChild(wrap);

    document.getElementById('ch-back-btn')?.addEventListener('click', () => App.navigate('challenges'));
  }

  // Generate a simpler worked example based on the challenge
  _generateExample(challenge) {
    const lang = challenge.language;
    const examples = {
      javascript: {
        'fizzbuzz': '// Example: FizzBuzz for 1-5\nfor (let i = 1; i <= 5; i++) {\n  if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz");\n  else if (i % 3 === 0) console.log("Fizz");\n  else if (i % 5 === 0) console.log("Buzz");\n  else console.log(i);\n}',
        'reverse-string': '// Example: Reverse "abc"\nfunction reverseString(str) {\n  return str.split("").reverse().join("");\n}\nconsole.log(reverseString("abc")); // "cba"',
        'palindrome': '// Example: Check if "aba" is a palindrome\nfunction isPalindrome(str) {\n  return str === str.split("").reverse().join("");\n}\nconsole.log(isPalindrome("aba")); // true\nconsole.log(isPalindrome("abc")); // false',
        'fibonacci': '// Example: First 5 Fibonacci numbers\nfunction fibonacci(n) {\n  const result = [0, 1];\n  for (let i = 2; i < n; i++) {\n    result.push(result[i-1] + result[i-2]);\n  }\n  return result.slice(0, n);\n}\nconsole.log(fibonacci(5)); // [0,1,1,2,3]',
        'count-vowels': '// Example: Count vowels in "hi"\nfunction countVowels(str) {\n  return (str.match(/[aeiou]/gi) || []).length;\n}\nconsole.log(countVowels("hi")); // 1',
        'binary-search': '// Example: Binary search for 5 in [1,3,5,7]\nfunction binarySearch(arr, target) {\n  let lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}\nconsole.log(binarySearch([1,3,5,7], 5)); // 2',
      },
      python: {
        'sum-array': '# Example: Sum [1, 2, 3]\ndef sum_array(arr):\n    total = 0\n    for n in arr:\n        total += n\n    return total\n\nprint(sum_array([1, 2, 3]))  # 6',
        'prime-numbers': '# Example: Check if 7 is prime\ndef is_prime(n):\n    if n < 2: return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0: return False\n    return True\n\nprint(is_prime(7))   # True\nprint(is_prime(10))  # False',
        'word-count': '# Example: Count words in "hi hi bye"\ndef word_count(text):\n    counts = {}\n    for word in text.split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts\n\nresult = word_count("hi hi bye")\nprint(result["hi"])  # 2',
        'caesar-cipher': '# Example: Shift "abc" by 1\ndef caesar(text, shift):\n    result = ""\n    for c in text:\n        if c.isalpha():\n            base = ord("a") if c.islower() else ord("A")\n            result += chr((ord(c) - base + shift) % 26 + base)\n        else:\n            result += c\n    return result\n\nprint(caesar("abc", 1))  # bcd',
      },
      lua: {
        'lua-sum': '-- Example: Sum 1 to 5\nfunction sumTo(n)\n  local total = 0\n  for i = 1, n do\n    total = total + i\n  end\n  return total\nend\n\nprint(sumTo(5))  -- 15',
        'lua-reverse-string': '-- Example: Reverse "abc"\nfunction reverseStr(s)\n  return string.reverse(s)\nend\n\nprint(reverseStr("abc"))  -- cba',
        'lua-fibonacci': '-- Example: fib(5) = 5\nfunction fib(n)\n  if n <= 1 then return n end\n  return fib(n-1) + fib(n-2)\nend\n\nprint(fib(5))  -- 5',
        'lua-count-vowels': '-- Example: Count vowels in "hi"\nfunction countVowels(s)\n  local count = 0\n  for c in s:gmatch(".") do\n    if c:match("[aeiouAEIOU]") then count = count + 1 end\n  end\n  return count\nend\n\nprint(countVowels("hi"))  -- 1',
      },
      html: {
        'html-basic-page': '<!-- Example: Basic HTML page -->\n<!DOCTYPE html>\n<html>\n<head>\n  <title>Example</title>\n</head>\n<body>\n  <h1>Hello!</h1>\n  <p>This is a paragraph.</p>\n</body>\n</html>',
        'html-links': '<!-- Example: Navigation with 2 links -->\n<nav>\n  <ul>\n    <li><a href="#">Home</a></li>\n    <li><a href="#">About</a></li>\n  </ul>\n</nav>',
        'html-form': '<!-- Example: Simple form -->\n<form>\n  <label for="name">Name:</label>\n  <input type="text" id="name"><br>\n  <label for="email">Email:</label>\n  <input type="email" id="email"><br>\n  <button type="submit">Send</button>\n</form>',
        'html-table': '<!-- Example: 2-column table -->\n<table border="1">\n  <tr><th>Name</th><th>Score</th></tr>\n  <tr><td>Alice</td><td>95</td></tr>\n  <tr><td>Bob</td><td>87</td></tr>\n</table>',
      },
      css: {
        'css-center': '/* Example: Center with flexbox */\n.wrapper {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 200px;\n  background: #f0f0f0;\n}\n\n.item {\n  width: 80px;\n  height: 80px;\n  background: #6366f1;\n  border-radius: 8px;\n}',
        'css-card': '/* Example: Styled card */\n.example-card {\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgba(0,0,0,0.1);\n  padding: 1.5rem;\n  max-width: 300px;\n}',
        'css-responsive': '/* Example: 2-col grid, 1-col on mobile */\n.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n\n@media (max-width: 480px) {\n  .grid {\n    grid-template-columns: 1fr;\n  }\n}',
        'css-animation': '/* Example: Fade in animation */\n@keyframes fadeIn {\n  from { opacity: 0; transform: translateY(10px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n\n.fade {\n  animation: fadeIn 0.5s ease forwards;\n}',
      },
    };

    const langExamples = examples[lang] || {};
    return langExamples[challenge.id] || challenge.starterCode || '// No example available for this challenge';
  }
}