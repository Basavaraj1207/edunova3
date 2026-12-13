/**
 * EDUNOVA — AI Study Assistant
 * Answers student questions across courses, coding, math, debugging,
 * assignments, projects, and general study topics.
 * Supports optional user-provided Gemini API key for live LLM answers,
 * with a comprehensive built-in tutor engine that works out of the box.
 */
(function () {
  const HISTORY_KEY = 'edunova_ai_chat_v1';
  const API_KEY_STORAGE = 'edunova_gemini_api_key';
  let mounted = false;
  let isOpen = false;
  let showKeyBar = false;
  let activeContext = null; // { courseTitle, lessonTitle, moduleObj }
  let messages = loadHistory();

  function getSavedApiKey() {
    try {
      return (localStorage.getItem(API_KEY_STORAGE) || sessionStorage.getItem(API_KEY_STORAGE) || '').trim();
    } catch (e) {
      return '';
    }
  }

  function setSavedApiKey(val) {
    try {
      if (val) {
        localStorage.setItem(API_KEY_STORAGE, val);
        sessionStorage.setItem(API_KEY_STORAGE, val);
      } else {
        localStorage.removeItem(API_KEY_STORAGE);
        sessionStorage.removeItem(API_KEY_STORAGE);
      }
    } catch (e) {
      // Ignore storage errors
    }
  }

  function loadHistory() {
    try {
      const raw = sessionStorage.getItem(HISTORY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (e) {
      // Ignore storage errors
    }
    return [
      {
        role: 'assistant',
        text: "Hi! I'm your **Edunova AI Study Assistant**. Ask me any question — coding, math, debugging errors, course lessons, assignments, or your projects!"
      }
    ];
  }

  function saveHistory() {
    try {
      sessionStorage.setItem(HISTORY_KEY, JSON.stringify(messages.slice(-40)));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMessageHtml(text) {
    const escaped = escapeHtml(text);
    let html = escaped.replace(/```(?:\w+)?\n?([\s\S]*?)```/g, (_, code) => {
      return `<pre class="ai-msg-code"><code>${code.trim()}</code></pre>`;
    });
    html = html.replace(/`([^`]+)`/g, '<code class="ai-inline-code">$1</code>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\n/g, '<br>');
    return html;
  }

  function getStudentCourses() {
    return typeof STUDENT_DATA !== 'undefined' && Array.isArray(STUDENT_DATA.courses)
      ? STUDENT_DATA.courses
      : [];
  }

  function getAssignedProjects() {
    if (typeof COMPANY_DATA === 'undefined' || !Array.isArray(COMPANY_DATA.opportunities)) return [];
    const currentEmail = (sessionStorage.getItem('edunova_email') || '').trim().toLowerCase();
    const currentName = (sessionStorage.getItem('edunova_name') || 'Student').trim().toLowerCase();
    return COMPANY_DATA.opportunities.filter((opp) => {
      if (!opp.student) return false;
      if (!currentEmail) return true;
      const oppEmail = (opp.studentEmail || '').trim().toLowerCase();
      const oppStudent = (opp.student || '').trim().toLowerCase();
      return (oppEmail && oppEmail === currentEmail) || oppStudent === currentName || oppStudent === 'student';
    });
  }

  // Safe arithmetic evaluator without eval()
  function trySolveMath(query) {
    let normalized = query
      .replace(/what is|calculate|compute|solve|evaluate|find|=|\?/gi, ' ')
      .replace(/(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)/gi, '($1/100)*$2')
      .replace(/\b(?:square\s*root\s*of|sqrt)\s*\(?\s*(\d+(?:\.\d+)?)\s*\)?/gi, (_, n) => String(Math.sqrt(Number(n))))
      .replace(/(\d+(?:\.\d+)?)\s*\bsquared\b/gi, '($1^2)')
      .replace(/(\d+(?:\.\d+)?)\s*\bcubed\b/gi, '($1^3)')
      .replace(/\bplus\b/gi, '+')
      .replace(/\bminus\b/gi, '-')
      .replace(/\b(?:times|multiplied\s+by|x)\b/gi, '*')
      .replace(/\b(?:divided\s+by|over)\b/gi, '/')
      .replace(/\b(?:mod|modulo)\b/gi, '%')
      .replace(/\bto\s+the\s+power\s+of\b/gi, '^');

    const cleaned = normalized.replace(/\s+/g, '');

    if (!/^[\d+\-*/%^().]+$/.test(cleaned) || !/\d/.test(cleaned) || !/[+\-*/%^]/.test(cleaned)) {
      // Also allow standalone sqrt that already evaluated to a single number if user asked sqrt
      if (/sqrt|square\s*root/i.test(query) && /^\d+(?:\.\d+)?$/.test(cleaned)) {
        const num = Number(cleaned);
        return `**Result:** **${Number.isInteger(num) ? num : Number(num.toFixed(6))}**`;
      }
      return null;
    }

    try {
      const tokens = cleaned.match(/\d+(?:\.\d+)?|[+\-*/%^()]/g);
      if (!tokens) return null;
      let pos = 0;

      function parseExpr() {
        let val = parseTerm();
        while (tokens[pos] === '+' || tokens[pos] === '-') {
          const op = tokens[pos++];
          const right = parseTerm();
          val = op === '+' ? val + right : val - right;
        }
        return val;
      }

      function parseTerm() {
        let val = parsePower();
        while (tokens[pos] === '*' || tokens[pos] === '/' || tokens[pos] === '%') {
          const op = tokens[pos++];
          const right = parsePower();
          if ((op === '/' || op === '%') && right === 0) throw new Error('Division by zero');
          if (op === '*') val = val * right;
          else if (op === '/') val = val / right;
          else val = val % right;
        }
        return val;
      }

      function parsePower() {
        let val = parseFactor();
        if (tokens[pos] === '^') {
          pos++;
          const exp = parsePower();
          val = Math.pow(val, exp);
        }
        return val;
      }

      function parseFactor() {
        if (tokens[pos] === '+') { pos++; return parseFactor(); }
        if (tokens[pos] === '-') { pos++; return -parseFactor(); }
        if (tokens[pos] === '(') {
          pos++;
          const val = parseExpr();
          if (tokens[pos] !== ')') throw new Error('Unmatched parenthesis');
          pos++;
          return val;
        }
        const num = Number(tokens[pos++]);
        if (Number.isNaN(num)) throw new Error('Invalid number');
        return num;
      }

      const result = parseExpr();
      if (pos !== tokens.length || !Number.isFinite(result)) return null;
      const formatted = Number.isInteger(result) ? result : Number(result.toFixed(6));
      return `**Result:** \`${cleaned}\` = **${formatted}**`;
    } catch (e) {
      if (e && e.message === 'Division by zero') {
        return '**Math Error:** Division by zero is undefined.';
      }
      return null;
    }
  }

  function findBestMatchingModule(query) {
    if (activeContext && activeContext.moduleObj && /this lesson|current lesson|assignment|takeaway|explain this|quiz/i.test(query)) {
      return { courseTitle: activeContext.courseTitle, mod: activeContext.moduleObj };
    }
    const q = query.toLowerCase();
    const stopWords = new Set(['what', 'how', 'why', 'when', 'where', 'explain', 'help', 'with', 'this', 'that', 'the', 'and', 'for', 'can', 'you', 'please', 'lesson', 'module', 'course', 'solve', 'problem', 'give', 'tell', 'about', 'mean', 'does']);
    const tokens = q.split(/[^a-z0-9]+/).filter(t => t.length >= 3 && !stopWords.has(t));

    let best = null;
    let bestScore = 0;

    getStudentCourses().forEach((course) => {
      (course.modules || []).forEach((mod) => {
        const haystack = [
          mod.title,
          mod.moduleName,
          ...(mod.learningObjectives || []),
          ...(mod.topicBreakdown || []).map(t => t.topic),
          ...(mod.keyTakeaways || []),
          mod.assignment || ''
        ].join(' ').toLowerCase();

        let score = 0;
        const lessonNumMatch = q.match(/lesson\s*(\d+)/i);
        if (lessonNumMatch && Number(lessonNumMatch[1]) === mod.number) {
          score += 10;
        }
        tokens.forEach((tok) => {
          if (haystack.includes(tok)) score += 1;
          if ((mod.title || '').toLowerCase().includes(tok)) score += 2;
        });

        if (score > bestScore) {
          bestScore = score;
          best = { courseTitle: course.title, mod };
        }
      });
    });

    return bestScore >= 2 ? best : null;
  }

  function diagnoseCodeOrError(query) {
    const q = query.toLowerCase();

    if (/cors|access-control-allow-origin/i.test(q)) {
      return [
        '**CORS Error Diagnosis & Fix:**',
        '1. **Why it happens:** The browser blocks cross-origin requests unless the server returns `Access-Control-Allow-Origin`.',
        '2. **Fix on backend (Express):**',
        '```js\napp.use((req, res, next) => {\n  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");\n  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE");\n  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");\n  next();\n});\n```',
        '3. Also serve your frontend via `http://localhost` instead of `file://`.'
      ].join('\n');
    }

    if (/cannot read propert|undefined|null|typeerror|referenceerror|is not defined/i.test(q)) {
      return [
        '**JavaScript Runtime Error (`undefined` / `null` / `ReferenceError`) Fix:**',
        '1. **Cause:** Accessing a property on `undefined`/`null`, or using a variable before it is declared/imported.',
        '2. **Safe pattern:**',
        '```js\nconst title = course?.title ?? "Untitled";\nconst btn = document.querySelector("#submit-btn");\nif (btn) btn.addEventListener("click", handleSubmit);\n```',
        '3. If it happens after `fetch()`, make sure you `await res.json()` and check `console.log(data)`.'
      ].join('\n');
    }

    if (/fetch|404|500|network|api|json\.parse|async|await|promise/i.test(q)) {
      return [
        '**Async / Fetch API Guide:**',
        '1. `fetch()` only rejects on network failures, **not** 404/500 responses—always check `if (!res.ok)`.',
        '2. **Clean `async/await` pattern:**',
        '```js\ntry {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  const data = await res.json();\n} catch (err) {\n  console.error("Request failed:", err);\n}\n```',
        '3. Use `Promise.all([p1, p2])` when two requests can run in parallel.'
      ].join('\n');
    }

    if (/center|flexbox|flex|grid|layout|css|responsive/i.test(q)) {
      return [
        '**CSS Layout & Alignment Solution:**',
        '• **Center with Flexbox:**',
        '```css\n.container {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 1rem;\n}\n```',
        '• **Responsive Card Grid:**',
        '```css\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 1.25rem;\n}\n```'
      ].join('\n');
    }

    if (/python|list|dict|def |loop|pip|venv/i.test(q)) {
      return [
        '**Python Quick Guide:**',
        '• **Lists & Comprehensions:** `squares = [x * x for x in range(10)]`',
        '• **Dictionaries:** `user = {"name": "Alex", "role": "student"}` (`user.get("role")` avoids `KeyError`).',
        '• **Functions:**',
        '```python\ndef greet(name: str) -> str:\n    return f"Hello, {name}!"\n```'
      ].join('\n');
    }

    if (/react|component|usestate|useeffect|props|jsx/i.test(q)) {
      return [
        '**React Component & State Pattern:**',
        '• **Props** flow top-down from parent to child (read-only).',
        '• **State** (`useState`) triggers a re-render when updated immutably:',
        '```jsx\nconst [count, setCount] = useState(0);\nreturn <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>;\n```',
        '• Always pass a unique `key` prop when rendering arrays with `.map()`.'
      ].join('\n');
    }

    if (/sql|database|query|join|select|firestore|nosql/i.test(q)) {
      return [
        '**Database & Query Guide:**',
        '• **SQL (Parameterized to prevent injection):**',
        '```sql\nSELECT id, title FROM courses WHERE dept = $1;\n```',
        '• **SQL vs. NoSQL (Firestore):** Use SQL when you need strict schemas and relational `JOIN`s; use Firestore/NoSQL for flexible documents and real-time listeners.'
      ].join('\n');
    }

    if (/git|github|commit|branch|merge|push|pull/i.test(q)) {
      return [
        '**Git Workflow Essentials:**',
        '```bash\ngit checkout -b feature/my-task\ngit add .\ngit commit -m "Implement feature"\ngit push -u origin feature/my-task\n```',
        '• Always run `git status` before committing and `git pull` before starting new work.'
      ].join('\n');
    }

    if (/xss|innerhtml|sql injection|security|password|jwt|auth/i.test(q)) {
      return [
        '**Web Security Best Practices:**',
        '1. **XSS Prevention:** Use `textContent` instead of raw `innerHTML` for untrusted user input.',
        '2. **Password Storage:** Always hash with `bcrypt` or `argon2`—never store plaintext passwords.',
        '3. **Secrets:** Keep API keys in backend `.env` files, never in client-side JS.'
      ].join('\n');
    }

    if (/rag|embedding|vector|hallucinat|prompt|token|llm|transformer|neural|deep learning|machine learning|\bai\b/i.test(q)) {
      return [
        '**Generative AI & LLM Concepts:**',
        '• **Tokens:** Models process text in sub-word chunks (~4 characters per token in English).',
        '• **Embeddings:** Numeric vectors that capture semantic meaning for similarity search.',
        '• **RAG (Retrieval-Augmented Generation):** Retrieve relevant documents from a vector store and pass them into the prompt to reduce hallucinations.',
        '• **Structured Outputs:** Ask the model for JSON matching a schema and validate it before use.'
      ].join('\n');
    }

    if (/\bhtml\b|semantic|form|input|tag|dom|addeventlistener|queryselector|localstorage|sessionstorage/i.test(q)) {
      return [
        '**HTML & DOM Essentials:**',
        '• Use semantic tags (`<header>`, `<main>`, `<section>`, `<article>`, `<button>`) for accessibility and SEO.',
        '• **DOM Manipulation:**',
        '```js\nconst btn = document.querySelector("#save-btn");\nbtn?.addEventListener("click", () => {\n  localStorage.setItem("theme", "dark");\n});\n```'
      ].join('\n');
    }

    if (/\bjavascript\b|\bjs\b|array|map|filter|reduce|closure|hoisting|scope|event loop/i.test(q)) {
      return [
        '**JavaScript Core Patterns:**',
        '• **Array transforms:** `const doubled = nums.map(n => n * 2);` / `const evens = nums.filter(n => n % 2 === 0);`',
        '• **Immutability:** Prefer `const` by default, `let` when reassigning, and spread `{ ...obj }` for updates.',
        '• **Closures:** An inner function retains access to its outer function’s variables even after the outer function returns.'
      ].join('\n');
    }

    if (/algorithm|data structure|big o|time complexity|recursion|binary search|sorting|linked list|stack|queue|tree|graph/i.test(q)) {
      return [
        '**Data Structures & Algorithms Quick Reference:**',
        '• **Time Complexities:** Hash Map lookup `O(1)`, Binary Search `O(log n)`, Merge/Quick Sort `O(n log n)`, Nested loops `O(n²)`.',
        '• **Binary Search:** Requires a **sorted** array; halve the search range (`mid = Math.floor((lo + hi) / 2)`) each step.',
        '• **Recursion:** Always define a clear **base case** first so it terminates without a stack overflow.'
      ].join('\n');
    }

    if (/\boop\b|class|inheritance|encapsulation|polymorphism|abstraction|constructor/i.test(q)) {
      return [
        '**Object-Oriented Programming (OOP) Pillars:**',
        '1. **Encapsulation:** Bundle data and methods together and hide internal state.',
        '2. **Abstraction:** Expose a clean interface while hiding implementation details.',
        '3. **Inheritance:** Reuse/extend behavior from a parent class (`extends` / `super`).',
        '4. **Polymorphism:** Different classes respond to the same method name in their own way.'
      ].join('\n');
    }

    if (/node|express|npm|package\.json|backend|server|rest/i.test(q)) {
      return [
        '**Node.js & Express API Pattern:**',
        '```js\nimport express from "express";\nconst app = express();\napp.use(express.json());\napp.get("/api/health", (req, res) => res.json({ ok: true }));\napp.listen(3000);\n```',
        '• Remember `express.json()` middleware so `req.body` is parsed on `POST`/`PUT` requests.'
      ].join('\n');
    }

    return null;
  }

  function buildCourseProgressReply() {
    const courses = getStudentCourses();
    if (!courses.length) {
      return 'No enrolled courses were found on this page yet. Open the **Student Dashboard** to view your courses.';
    }
    const lines = ['**Your Course Progress:**'];
    courses.forEach((c) => {
      const pct = c.totalModules ? Math.round((c.completedModules / c.totalModules) * 100) : 0;
      lines.push(`• **${c.code} — ${c.title}:** ${c.completedModules}/${c.totalModules} modules (**${pct}%**) | Next: *${c.nextLesson || 'All complete!'}*`);
    });
    return lines.join('\n');
  }

  function buildPracticeQuizReply(query) {
    const match = findBestMatchingModule(query) || (activeContext && activeContext.moduleObj ? { courseTitle: activeContext.courseTitle, mod: activeContext.moduleObj } : null);
    let mod = match ? match.mod : null;
    if (!mod) {
      const courses = getStudentCourses();
      if (courses.length && Array.isArray(courses[0].modules) && courses[0].modules.length) {
        const idx = Math.min(courses[0].completedModules || 0, courses[0].modules.length - 1);
        mod = courses[0].modules[idx];
      }
    }
    if (!mod || !Array.isArray(mod.questions) || !mod.questions.length) {
      return 'Open any lesson or ask about a specific lesson (e.g., `"quiz me on lesson 1"`) and I will give you a practice question!';
    }
    const qObj = mod.questions[Math.floor(Math.random() * mod.questions.length)];
    const letters = ['A', 'B', 'C', 'D'];
    const opts = (qObj.options || []).map((opt, i) => `${letters[i] || i + 1}. ${opt}`).join('\n');
    const ansLetter = letters[qObj.answer] || String(qObj.answer + 1);
    return [
      `**Practice Question (${mod.title}):**`,
      qObj.q,
      opts,
      `**Answer:** ${ansLetter} (${qObj.options[qObj.answer]})`
    ].join('\n');
  }

  function buildLocalTutorReply(userText) {
    const q = userText.trim();
    const lower = q.toLowerCase();

    // 1. Greetings & conversational check-ins
    if (/^(hi|hello|hey|yo|sup|good morning|good afternoon|good evening|hola|namaste)\b/i.test(lower) || /^how are you\b/i.test(lower)) {
      const courses = getStudentCourses();
      const summary = courses.map(c => `**${c.code}** (${c.completedModules}/${c.totalModules} modules)`).join(' and ');
      return `Hello! 👋 I'm doing great and ready to help you with ${summary || 'your studies'}. Ask me a question, paste an error, or type \`help\` to see all commands!`;
    }

    if (/^(thanks|thank you|thx|ty)\b/i.test(lower)) {
      return "You're welcome! Let me know anytime you have another question or want to test your understanding.";
    }

    if (/^(help|commands|\?)$|who are you|what can you do|list commands|show commands/i.test(lower)) {
      return [
        'I am your **Edunova AI Study Assistant**. Here are commands & questions you can try:',
        '• **Progress & Courses:** `"my courses"`, `"my progress"`, `"next lesson"`, `"explain lesson 3"`',
        '• **Practice & Quizzes:** `"quiz me"`, `"quiz me on lesson 2"`, `"how do quizzes work?"`',
        '• **Assignments & Projects:** `"help with my assignment"`, `"my project"`',
        '• **Coding & Math:** `"explain html"`, `"fix CORS error"`, `"25% of 480"`, `"sqrt(144) + 2^5"`',
        '• **Chat Controls:** `"clear"` (clears chat), `"close"` (closes drawer)',
        '• **Live AI:** Click **Key** above to add a Gemini API key for open-ended LLM answers.'
      ].join('\n');
    }

    // 2. Course progress / next lesson / syllabus commands
    if (/\b(my courses|show courses|list courses|my progress|progress|status|stats)\b/i.test(lower)) {
      return buildCourseProgressReply();
    }

    if (/\b(next lesson|what'?s next|what should i study|resume|continue learning)\b/i.test(lower)) {
      const courses = getStudentCourses();
      if (courses.length) {
        const nextList = courses.map(c => `• **${c.code}:** ${c.nextLesson || 'All modules completed!'}`).join('\n');
        return `**Your Next Lessons:**\n${nextList}\n\nAsk \`"explain lesson <number>"\` or click a lesson card on the dashboard to start watching.`;
      }
    }

    if (/\b(quiz me|test me|practice question|give me a question)\b/i.test(lower)) {
      return buildPracticeQuizReply(q);
    }

    // 3. Follow-up commands on active lesson
    if (activeContext && activeContext.moduleObj && /\b(example|show code|code demo|simpler|simplify|summary|summarize|tldr)\b/i.test(lower)) {
      const m = activeContext.moduleObj;
      if (/example|code/i.test(lower) && m.practicalDemo) {
        return `**Code Example — ${m.title}:**\n\`\`\`\n${m.practicalDemo}\n\`\`\``;
      }
      return [
        `**Quick Summary — ${m.title}:**`,
        ...(m.keyTakeaways || []).map(k => `• ${k}`),
        m.assignment ? `**Try Next:** ${m.assignment}` : ''
      ].filter(Boolean).join('\n');
    }

    // 4. Math / arithmetic solver
    const mathAnswer = trySolveMath(q);
    if (mathAnswer) return mathAnswer;

    // 5. Assigned project help
    if (/assigned project|my project|projects|internship|milestone/i.test(lower)) {
      const projects = getAssignedProjects();
      if (projects.length) {
        const p = projects[0];
        return [
          `Here is a step-by-step plan for your assigned ${p.type.toLowerCase()} **"${p.title}"** (currently **${p.progress || 0}%**):`,
          `• **Scope:** ${p.description}`,
          '• **Milestones:**',
          '  1. **25%:** Project setup & core layout/architecture.',
          '  2. **50%:** Core features, API/state logic & validation.',
          '  3. **75%:** Responsive polish, error handling & testing.',
          '  4. **100%:** Final verification and click **Update Progress** to sync with your College & Company.'
        ].join('\n');
      }
      return 'You do not have a college-assigned project yet. Once your college assigns a company project to you, it will appear in **Assigned Projects & Internships** and I can help you build it step by step!';
    }

    // 6. Quiz rules
    if (/quiz|70%|unlock|pass/i.test(lower)) {
      return [
        '**How Lesson Quizzes & Unlocks Work:**',
        '1. Watch the full lesson without skipping ahead.',
        '2. Click **Start Quiz** (10 questions) and score **at least 70% (7/10)** to unlock the next lesson.',
        '3. If you score below 70%, review the **Lesson Guide** and re-watch the lesson before retaking.'
      ].join('\n');
    }

    // 7. Course / lesson match
    const lessonMatch = findBestMatchingModule(q);
    if (lessonMatch) {
      const { courseTitle, mod } = lessonMatch;
      if (/assignment|practice|homework/i.test(lower) && mod.assignment) {
        return [
          `**Assignment Guide — ${mod.title}** (${courseTitle}):`,
          `• **Task:** ${mod.assignment}`,
          `\`\`\`\n${mod.practicalDemo || '// Review the lesson code demo'}\n\`\`\``,
          '• **Key Takeaways to Apply:**',
          ...(mod.keyTakeaways || []).map(k => `  - ${k}`)
        ].join('\n');
      }

      return [
        `**${mod.title}** *(${courseTitle})*`,
        '**Learning Objectives:**',
        ...(mod.learningObjectives || []).map(o => `• ${o}`),
        '**Key Takeaways:**',
        ...(mod.keyTakeaways || []).map(k => `✓ ${k}`),
        mod.practicalDemo ? `**Code Pattern:**\n\`\`\`\n${mod.practicalDemo}\n\`\`\`` : '',
        mod.assignment ? `**Practice Assignment:** ${mod.assignment}` : ''
      ].filter(Boolean).join('\n');
    }

    // 8. Code / error / topic knowledge base
    const diag = diagnoseCodeOrError(q);
    if (diag) return diag;

    // 9. Universal direct problem-solving response for any other message
    const topicClean = q.replace(/^(what is|explain|how to|how do i|why does|tell me about)\s+/i, '').trim();
    return [
      `**Here is how to approach "${topicClean || q}":**`,
      '1. **Break it down:** Identify the inputs, the expected output, and the exact step where behavior differs.',
      '2. **Isolate & test:** Test the smallest possible example first (check Browser Console / Network tab for errors if it is web code).',
      '3. **Verify edge cases:** Check for `null`/`undefined` values, typos in IDs/routes, and async `await` handling.',
      '\nType `help` to see built-in commands, or add a Gemini API key (click **Key** above) for full open-ended AI answers!'
    ].join('\n');
  }

  async function callGeminiIfConfigured(userText) {
    const apiKey = getSavedApiKey();
    if (!apiKey) return null;

    const courses = getStudentCourses().map(c => `${c.code}: ${c.title} (Next: ${c.nextLesson})`).join('; ');
    const lessonInfo = activeContext && activeContext.lessonTitle
      ? `Current lesson: ${activeContext.lessonTitle} in ${activeContext.courseTitle}.`
      : '';
    const systemInstruction = `You are the Edunova AI Study Assistant helping a student solve coding, math, assignment, and project problems clearly and concisely. Student courses: ${courses}. ${lessonInfo}`;

    const recentContents = messages
      .slice(-10)
      .filter(m => m && m.text)
      .map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

    if (!recentContents.length || recentContents[recentContents.length - 1].role !== 'user') {
      recentContents.push({ role: 'user', parts: [{ text: userText }] });
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: recentContents
        })
      }
    );

    if (!res.ok) {
      throw new Error(`Gemini API HTTP ${res.status}`);
    }
    const data = await res.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return reply || null;
  }

  function renderMessages() {
    const listEl = document.getElementById('ai-messages-list');
    if (!listEl) return;
    listEl.innerHTML = messages.map(m => `
      <div class="ai-msg ${m.role === 'user' ? 'user' : 'assistant'}">
        <div class="ai-msg-bubble">${formatMessageHtml(m.text)}</div>
      </div>
    `).join('');
    listEl.scrollTop = listEl.scrollHeight;
  }

  function clearChatHistory(note) {
    messages = [
      {
        role: 'assistant',
        text: note || 'Chat cleared! Ask me any question — coding, math, debugging, assignments, or projects.'
      }
    ];
    saveHistory();
    renderMessages();
  }

  async function sendUserMessage(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed) return;

    const inputEl = document.getElementById('ai-chat-input');
    if (inputEl) inputEl.value = '';

    // Handle immediate UI/chat control commands
    if (/^(clear|clear chat|reset|new chat|start over)$/i.test(trimmed)) {
      clearChatHistory();
      return;
    }

    if (/^(close|exit|hide|minimize)$/i.test(trimmed)) {
      setOpenState(false);
      return;
    }

    messages.push({ role: 'user', text: trimmed });
    saveHistory();
    renderMessages();

    const listEl = document.getElementById('ai-messages-list');
    let typingEl = null;
    if (listEl) {
      typingEl = document.createElement('div');
      typingEl.className = 'ai-msg assistant';
      typingEl.innerHTML = '<div class="ai-msg-bubble ai-typing-dots"><span></span><span></span><span></span></div>';
      listEl.appendChild(typingEl);
      listEl.scrollTop = listEl.scrollHeight;
    }

    let reply = null;
    let apiErrorNote = '';
    try {
      reply = await callGeminiIfConfigured(trimmed);
    } catch (err) {
      reply = null;
      apiErrorNote = `*(Live Gemini unavailable: ${err && err.message ? err.message : 'network/key error'} — using built-in tutor)*\n\n`;
    }

    if (!reply) {
      await new Promise(r => setTimeout(r, 150));
      reply = apiErrorNote + buildLocalTutorReply(trimmed);
    }

    if (typingEl) typingEl.remove();
    messages.push({ role: 'assistant', text: reply });
    saveHistory();
    renderMessages();
  }

  function setOpenState(open) {
    isOpen = Boolean(open);
    const drawer = document.getElementById('edunova-ai-drawer');
    const fab = document.getElementById('edunova-ai-fab');
    if (drawer) drawer.hidden = !isOpen;
    if (fab) fab.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      renderMessages();
      const inputEl = document.getElementById('ai-chat-input');
      if (inputEl) setTimeout(() => inputEl.focus(), 50);
    }
  }

  function mount() {
    if (mounted) return;
    mounted = true;

    const savedKey = getSavedApiKey();

    const wrapper = document.createElement('div');
    wrapper.id = 'edunova-ai-root';
    wrapper.innerHTML = `
      <button type="button" id="edunova-ai-fab" class="ai-fab-btn" aria-expanded="false" aria-controls="edunova-ai-drawer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"/>
          <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/>
        </svg>
        <span>AI Study Assistant</span>
      </button>

      <aside id="edunova-ai-drawer" class="ai-drawer" role="dialog" aria-label="Edunova AI Study Assistant" hidden>
        <div class="ai-drawer-header">
          <div>
            <span class="ai-drawer-badge">EDUNOVA AI TUTOR</span>
            <h3 class="ai-drawer-title">Problem Solver &amp; Study Help</h3>
          </div>
          <div class="ai-header-actions">
            <button type="button" class="ai-icon-btn" id="ai-toggle-key" title="Optional Gemini API Key">Key</button>
            <button type="button" class="ai-icon-btn" id="ai-clear-chat" title="Clear chat">Clear</button>
            <button type="button" class="ai-icon-btn" id="ai-close-drawer" aria-label="Close AI Assistant">&times;</button>
          </div>
        </div>

        <form id="ai-key-bar" class="ai-key-bar" hidden>
          <input type="password" id="ai-gemini-key-input" class="ai-chat-input" placeholder="Optional Gemini API key (session only)" value="${escapeHtml(savedKey)}">
          <button type="submit" class="ai-send-btn">Save</button>
        </form>

        <div class="ai-quick-chips">
          <button type="button" class="ai-chip" data-ai-prompt="Explain my current lesson">Explain lesson</button>
          <button type="button" class="ai-chip" data-ai-prompt="Help with my assignment">Assignment help</button>
          <button type="button" class="ai-chip" data-ai-prompt="Help me plan my assigned project">Project plan</button>
          <button type="button" class="ai-chip" data-ai-prompt="How do I fix a fetch 404 or CORS error?">Debug API/CORS</button>
        </div>

        <div id="ai-messages-list" class="ai-messages" aria-live="polite"></div>

        <form id="ai-chat-form" class="ai-input-bar">
          <input type="text" id="ai-chat-input" class="ai-chat-input" placeholder="Ask any question or paste an error..." autocomplete="off" required>
          <button type="submit" class="ai-send-btn">Ask</button>
        </form>
      </aside>
    `;

    document.body.appendChild(wrapper);

    document.getElementById('edunova-ai-fab').addEventListener('click', () => {
      setOpenState(!isOpen);
    });

    document.getElementById('ai-close-drawer').addEventListener('click', () => {
      setOpenState(false);
    });

    document.getElementById('ai-toggle-key').addEventListener('click', () => {
      showKeyBar = !showKeyBar;
      const keyBar = document.getElementById('ai-key-bar');
      if (keyBar) keyBar.hidden = !showKeyBar;
    });

    document.getElementById('ai-key-bar').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('ai-gemini-key-input').value.trim();
      if (val) {
        setSavedApiKey(val);
        messages.push({ role: 'assistant', text: 'Gemini API key saved! Your questions will now use live Gemini responses.' });
      } else {
        setSavedApiKey('');
        messages.push({ role: 'assistant', text: 'Gemini API key cleared. Using built-in Edunova AI Tutor.' });
      }
      saveHistory();
      renderMessages();
      showKeyBar = false;
      document.getElementById('ai-key-bar').hidden = true;
    });

    document.getElementById('ai-clear-chat').addEventListener('click', () => {
      clearChatHistory();
    });

    wrapper.querySelectorAll('[data-ai-prompt]').forEach((chip) => {
      chip.addEventListener('click', () => {
        sendUserMessage(chip.getAttribute('data-ai-prompt'));
      });
    });

    document.getElementById('ai-chat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const inputEl = document.getElementById('ai-chat-input');
      if (inputEl) sendUserMessage(inputEl.value);
    });

    renderMessages();
  }

  function openWithContext(ctx) {
    mount();
    activeContext = ctx || null;
    if (ctx && ctx.lessonTitle) {
      messages.push({
        role: 'assistant',
        text: `Loaded context for **${ctx.lessonTitle}** (${ctx.courseTitle || 'Course'}). Ask me to explain concepts, walk through the code demo, or help with the assignment!`
      });
      saveHistory();
    }
    setOpenState(true);
  }

  window.EdunovaAI = {
    mount,
    openWithContext
  };
})();
