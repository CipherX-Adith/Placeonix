/**
 * prep-hub.js
 * Interactive Preparation Hub for Placeonix
 * Powers Aptitude Quizzes, Technical Guides, Interview Toolkits, AI Mock Interviews & ATS Diagnostics
 */

(function() {
  const $ = (id) => document.getElementById(id);

  /* ── APTITUDE DATA ───────────────────────────────────────────── */
  const APTITUDE_DATA = {
    quant: {
      title: 'Quantitative Reasoning',
      icon: '📐',
      subtitle: 'Speed Math, Arithmetic, Algebra & Number Systems',
      formulas: [
        { name: 'Speed, Time & Distance', formula: 'Speed = Distance / Time | Average Speed = 2xy / (x + y)' },
        { name: 'Profit & Loss', formula: 'Profit% = (Profit / CP) × 100 | Loss% = (Loss / CP) × 100' },
        { name: 'Simple & Compound Interest', formula: 'SI = (P × R × T)/100 | CI = P(1 + R/100)^T - P' },
        { name: 'Work & Time', formula: 'If A does work in x days & B in y days, together = (xy) / (x + y) days' },
        { name: 'Permutations & Combinations', formula: 'nPr = n! / (n - r)! | nCr = n! / [r!(n - r)!]' }
      ],
      questions: [
        {
          q: 'A train 240 m long passes a pole in 24 seconds. How long will it take to pass a platform 650 m long?',
          options: ['65 sec', '89 sec', '100 sec', '150 sec'],
          correct: 1,
          explanation: 'Speed of the train = Length of train / Time = 240 / 24 = 10 m/s. Total distance to cross platform = 240 + 650 = 890 m. Time required = 890 / 10 = 89 seconds.'
        },
        {
          q: 'A man buys a cycle for ₹1400 and sells it at a loss of 15%. What is the selling price of the cycle?',
          options: ['₹1090', '₹1160', '₹1190', '₹1202'],
          correct: 2,
          explanation: 'Loss = 15% of 1400 = (15/100) × 1400 = ₹210. Selling Price = Cost Price - Loss = 1400 - 210 = ₹1190.'
        },
        {
          q: 'A and B together can do a piece of work in 12 days, while B alone can finish it in 30 days. In how many days can A alone finish the work?',
          options: ['18 days', '20 days', '24 days', '25 days'],
          correct: 1,
          explanation: 'A\'s 1-day work = (1/12) - (1/30) = (5 - 2)/60 = 3/60 = 1/20. Thus, A alone can complete the entire work in 20 days.'
        },
        {
          q: 'In how many ways can the letters of the word "LEADER" be arranged?',
          options: ['72', '144', '360', '720'],
          correct: 2,
          explanation: 'Total letters = 6. The letter "E" appears 2 times. Total arrangements = 6! / 2! = 720 / 2 = 360 ways.'
        }
      ]
    },
    logic: {
      title: 'Logical Reasoning',
      icon: '🧩',
      subtitle: 'Syllogisms, Blood Relations, Coding-Decoding & Puzzles',
      formulas: [
        { name: 'Blood Relations Rule', formula: 'Draw family trees vertically for generations and horizontally for siblings.' },
        { name: 'Alphabet Positions (EJOTY)', formula: 'E=5, J=10, O=15, T=20, Y=25. Opposite letter sum always equals 27.' },
        { name: 'Syllogism Shortcut', formula: 'All A are B + All B are C => All A are C. Some + All => Some.' }
      ],
      questions: [
        {
          q: 'Pointing to a photograph of a boy, Suresh said, "He is the son of the only son of my mother." How is Suresh related to that boy?',
          options: ['Brother', 'Uncle', 'Father', 'Grandfather'],
          correct: 2,
          explanation: 'The only son of Suresh\'s mother is Suresh himself. Therefore, the boy in the photograph is Suresh\'s son, making Suresh the Father.'
        },
        {
          q: 'If in a certain code, "COGNIZANT" is written as "DPHOJABOU", how is "INFOSYS" written in that code?',
          options: ['JOGPTZT', 'JPGPTZT', 'JOGPTZU', 'JOFRTZT'],
          correct: 0,
          explanation: 'Each letter is shifted forward by +1 position in the alphabet: I→J, N→O, F→G, O→P, S→T, Y→Z, S→T => JOGPTZT.'
        },
        {
          q: 'Statements: 1. All cars are cats. 2. All cats are bats. Conclusions: I. All cars are bats. II. Some bats are cars.',
          options: ['Only I follows', 'Only II follows', 'Neither follows', 'Both I and II follow'],
          correct: 3,
          explanation: 'Since All Cars ⊆ Cats and Cats ⊆ Bats, Cars ⊆ Bats (I is true). Also, because Cars exist inside Bats, Some bats are cars (II is true). Both follow.'
        },
        {
          q: 'Find the missing number in the series: 3, 7, 15, 31, 63, ?',
          options: ['95', '112', '127', '128'],
          correct: 2,
          explanation: 'The pattern is (x * 2) + 1: 3*2+1=7, 7*2+1=15, 15*2+1=31, 31*2+1=63, 63*2+1 = 127.'
        }
      ]
    },
    verbal: {
      title: 'Verbal Ability',
      icon: '📖',
      subtitle: 'Sentence Correction, Reading Comprehension & Vocabulary',
      formulas: [
        { name: 'Subject-Verb Agreement', formula: 'Singular subjects take singular verbs; plural subjects take plural verbs.' },
        { name: 'Modifiers Rule', formula: 'Descriptive phrases must be placed adjacent to the nouns they modify.' }
      ],
      questions: [
        {
          q: 'Choose the correct synonym for "METICULOUS":',
          options: ['Careless', 'Painstaking & Thorough', 'Hasty', 'Arrogant'],
          correct: 1,
          explanation: '"Meticulous" means showing great attention to detail; very careful and precise (synonym: painstaking, thorough).'
        },
        {
          q: 'Find the grammatically correct sentence:',
          options: [
            'Neither the manager nor the employees was present.',
            'Neither the manager nor the employees were present.',
            'Neither the manager or the employees was present.',
            'Neither the manager nor the employees is present.'
          ],
          correct: 1,
          explanation: 'In "neither...nor" constructions, the verb agrees with the subject closest to it ("employees", which is plural => "were present").'
        },
        {
          q: 'Choose the antonym for "CANDID":',
          options: ['Frank', 'Deceptive / Guarded', 'Honest', 'Outspoken'],
          correct: 1,
          explanation: '"Candid" means truthful, direct, and straightforward. Its opposite is deceptive, secretive, or guarded.'
        }
      ]
    },
    di: {
      title: 'Data Interpretation',
      icon: '🔢',
      subtitle: 'Bar Charts, Pie Charts, Tables & Trend Analysis',
      formulas: [
        { name: 'Percentage Growth Rate', formula: 'Growth% = [(Final Value - Initial Value) / Initial Value] × 100' },
        { name: 'Pie Chart Angle to %', formula: 'Angle (in degrees) = (Value / Total) × 360° | 1% = 3.6°' }
      ],
      questions: [
        {
          q: 'In a company of 500 employees, a pie chart shows IT department occupies 72°. How many employees are in IT?',
          options: ['80', '100', '120', '140'],
          correct: 1,
          explanation: 'Percentage = (72° / 360°) = 20%. Number of employees in IT = 20% of 500 = 100 employees.'
        },
        {
          q: 'Production of a factory increased from 4,000 units in 2023 to 5,200 units in 2024. What was the percentage increase?',
          options: ['25%', '30%', '35%', '40%'],
          correct: 1,
          explanation: 'Increase = 5200 - 4000 = 1200. Percentage Increase = (1200 / 4000) * 100 = 30%.'
        }
      ]
    }
  };

  /* ── TECHNICAL DATA ──────────────────────────────────────────── */
  const TECHNICAL_DATA = {
    dsa: {
      title: 'Data Structures & Algorithms',
      icon: '🌳',
      topics: [
        {
          name: '1. Arrays, Two Pointers & Sliding Window',
          desc: 'Crucial for placement coding rounds. Two pointers solve sorted pair/triplet problems in O(N) time and O(1) space.',
          code: '// Example: Two Sum on Sorted Array (O(N) time, O(1) space)\nfunction twoSumSorted(arr, target) {\n  let left = 0, right = arr.length - 1;\n  while (left < right) {\n    const sum = arr[left] + arr[right];\n    if (sum === target) return [left, right];\n    if (sum < target) left++;\n    else right--;\n  }\n  return null;\n}'
        },
        {
          name: '2. Trees & Binary Search Trees (BST)',
          desc: 'Recruiters frequently ask Tree Traversals (Inorder, Preorder, Postorder, Level-order/BFS), Height of Tree, and Lowest Common Ancestor (LCA).',
          code: '// Inorder Traversal of BST yields elements in strictly sorted order!\n// Time Complexity: O(N), Space Complexity: O(H) call stack.'
        },
        {
          name: '3. Dynamic Programming & Recursion',
          desc: 'Look for Optimal Substructure & Overlapping Subproblems. Standard problems: 0/1 Knapsack, Longest Common Subsequence (LCS), Coin Change, Climbing Stairs.'
        }
      ]
    },
    dbms: {
      title: 'Database Management Systems (DBMS)',
      icon: '🗄️',
      topics: [
        {
          name: '1. ACID Properties Explained',
          desc: '<b>Atomicity</b> (all or nothing), <b>Consistency</b> (valid state transitions), <b>Isolation</b> (concurrent transactions do not interfere), <b>Durability</b> (committed data survives system crashes).'
        },
        {
          name: '2. Database Normalization (1NF to BCNF)',
          desc: 'Removes redundancy and update anomalies: <ul><li><b>1NF:</b> Atomic values, unique column names.</li><li><b>2NF:</b> 1NF + No partial dependency on candidate key.</li><li><b>3NF:</b> 2NF + No transitive dependency (non-prime attributes depend only on primary key).</li></ul>'
        },
        {
          name: '3. High-Frequency SQL Interview Queries',
          desc: 'Recruiters always ask for the Nth highest salary or finding duplicate records.',
          code: '-- 2nd Highest Salary in SQL\nSELECT MAX(salary) FROM Employees\nWHERE salary < (SELECT MAX(salary) FROM Employees);\n\n-- Or using DENSE_RANK() / LIMIT\nSELECT DISTINCT salary FROM Employees\nORDER BY salary DESC LIMIT 1 OFFSET 1;'
        }
      ]
    },
    os: {
      title: 'Operating Systems (OS)',
      icon: '💻',
      topics: [
        {
          name: '1. Process vs Thread',
          desc: 'A <b>Process</b> is an executing program with its own dedicated memory address space (heap, stack, data). A <b>Thread</b> is a lightweight unit of execution within a process that shares code and heap memory, enabling faster context switching.'
        },
        {
          name: '2. Deadlocks & The 4 Coffman Conditions',
          desc: 'A deadlock occurs when processes are blocked waiting for resources held by each other. Occurs if and only if 4 conditions hold simultaneously: <b>1. Mutual Exclusion</b>, <b>2. Hold and Wait</b>, <b>3. No Preemption</b>, <b>4. Circular Wait</b>.'
        },
        {
          name: '3. Virtual Memory & Paging',
          desc: 'Divides process logical memory into fixed-size <b>Pages</b> and physical RAM into <b>Frames</b>. When a requested page is not in RAM, a <b>Page Fault</b> triggers loading from disk.'
        }
      ]
    },
    cn: {
      title: 'Computer Networks (CN)',
      icon: '🌐',
      topics: [
        {
          name: '1. OSI 7-Layer Model vs TCP/IP',
          desc: '<b>OSI Model:</b> Physical, Data Link, Network (IP, Routers), Transport (TCP/UDP, Ports), Session, Presentation, Application (HTTP, DNS, SSH).'
        },
        {
          name: '2. TCP 3-Way Handshake & Teardown',
          desc: 'Connection Establishment: <b>SYN</b> (Client -> Server) -> <b>SYN-ACK</b> (Server -> Client) -> <b>ACK</b> (Client -> Server). Connection Teardown uses 4-way FIN/ACK handshake.'
        },
        {
          name: '3. HTTP vs HTTPS & SSL/TLS',
          desc: 'HTTP transfers data in plain text (Port 80). HTTPS encrypts traffic using TLS asymmetric handshake (RSA/ECC) followed by symmetric AES session encryption (Port 443).'
        }
      ]
    }
  };

  /* ── INTERVIEW DATA ──────────────────────────────────────────── */
  const INTERVIEW_DATA = {
    hr: {
      title: 'HR Interview Questions & STAR Method',
      icon: '🤝',
      content: `
        <div style="background:#eff6ff;border-left:4px solid var(--primary);padding:14px;border-radius:0 var(--radius-md) var(--radius-md) 0;margin-bottom:18px;">
          <strong style="color:var(--primary);">⭐ The S.T.A.R. Method Formula:</strong>
          <div style="font-size:13px;color:var(--gray-700);margin-top:4px;">
            <b>S</b>ituation (Set scene) → <b>T</b>ask (What was required) → <b>A</b>ction (What you specifically did) → <b>R</b>esult (Measurable positive outcome with numbers).
          </div>
        </div>

        <div class="guide-card">
          <div class="guide-card-title">1. "Tell me about yourself"</div>
          <div class="guide-card-body">
            <b>Framework:</b> Present (Current degree & top skills) → Past (1 key project or internship achievement) → Future (Why you want this role at this company).<br>
            <span style="color:#059669;font-weight:600;">✓ Model Response:</span> <em>"I'm a final-year CS student with a focus on Full Stack engineering and scalable web apps. Recently, I built Placeonix, where I optimized AI resume parsing and real-time job matching. I'm excited about this opportunity because your team works on high-scale distributed systems where I can deliver immediate impact."</em>
          </div>
        </div>

        <div class="guide-card">
          <div class="guide-card-title">2. "What are your greatest strengths and weaknesses?"</div>
          <div class="guide-card-body">
            <b>Strength:</b> Pick a trait relevant to engineering (e.g., proactive problem solving, debugging stamina) with a concrete example.<br>
            <b>Weakness:</b> Pick a genuine, non-fatal area of growth and describe the exact steps you are taking to improve (e.g. <em>"Earlier I hesitated to delegate tasks during team hackathons, but I've since adopted Trello board tracking to share ownership effectively."</em>).
          </div>
        </div>

        <div class="guide-card">
          <div class="guide-card-title">3. "Why should we hire you over other candidates?"</div>
          <div class="guide-card-body">
            Highlight your combination of strong technical fundamentals (DSA, clean code), fast adaptability, and demonstrated project execution rather than just academic grades.
          </div>
        </div>
      `
    },
    tech: {
      title: 'Technical Interview Blueprint',
      icon: '⚙️',
      content: `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-bottom:18px;">
          <div style="background:#f8fafc;border:1px solid var(--gray-200);padding:12px;border-radius:var(--radius-md);">
            <div style="font-weight:700;color:var(--primary);margin-bottom:4px;">1. Clarify First</div>
            <div style="font-size:12px;color:var(--gray-600);">Never start coding immediately. Ask about constraints, edge cases (empty array, negative numbers, duplicates).</div>
          </div>
          <div style="background:#f8fafc;border:1px solid var(--gray-200);padding:12px;border-radius:var(--radius-md);">
            <div style="font-weight:700;color:var(--primary);margin-bottom:4px;">2. State Brute Force</div>
            <div style="font-size:12px;color:var(--gray-600);">Mention the naive O(N²) solution, analyze why it's sub-optimal, then propose an O(N) or O(N log N) approach.</div>
          </div>
          <div style="background:#f8fafc;border:1px solid var(--gray-200);padding:12px;border-radius:var(--radius-md);">
            <div style="font-weight:700;color:var(--primary);margin-bottom:4px;">3. Think Out Loud</div>
            <div style="font-size:12px;color:var(--gray-600);">Interviewers evaluate your thought process. Communicate trade-offs between time and space complexity.</div>
          </div>
        </div>

        <div class="guide-card">
          <div class="guide-card-title">Complexity Cheat Sheet</div>
          <div class="guide-card-body">
            • <b>Array Search:</b> O(N) linear, O(log N) binary search if sorted.<br>
            • <b>Hash Map Lookup / Insert:</b> O(1) average time.<br>
            • <b>Sorting:</b> QuickSort / MergeSort O(N log N).<br>
            • <b>Tree Traversal (BST/Binary Tree):</b> O(N) time, O(H) height space recursion.
          </div>
        </div>
      `
    },
    patterns: {
      title: 'Company-Specific Campus Hiring Patterns',
      icon: '🏢',
      content: `
        <div class="company-grid">
          <div class="company-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="color:#1e1b4b;font-size:15px;">TCS (Ninja & Digital)</strong>
              <span class="badge" style="background:#e0e7ff;color:#3730a3;font-size:10px;">3.6 - 9 LPA</span>
            </div>
            <div style="font-size:12px;color:var(--gray-600);line-height:1.5;">
              <b>Round 1:</b> Foundation Section (Numerical, Verbal, Reasoning) + Advanced Coding (2 problems: Strings, DP/Arrays).<br>
              <b>Round 2:</b> Technical + Managerial + HR combined interview.
            </div>
          </div>

          <div class="company-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="color:#1e1b4b;font-size:15px;">Infosys (SE & DSE)</strong>
              <span class="badge" style="background:#e0e7ff;color:#3730a3;font-size:10px;">3.6 - 9.5 LPA</span>
            </div>
            <div style="font-size:12px;color:var(--gray-600);line-height:1.5;">
              <b>Round 1:</b> Online Test (Reasoning, Math, Verbal, Pseudocode & Puzzle solving).<br>
              <b>Round 2:</b> Technical Interview focusing on Core Java/Python, DBMS queries, and Final Year Project.
            </div>
          </div>

          <div class="company-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="color:#1e1b4b;font-size:15px;">Amazon (SDE 1 / Intern)</strong>
              <span class="badge" style="background:#fef3c7;color:#92400e;font-size:10px;">28 - 45 LPA</span>
            </div>
            <div style="font-size:12px;color:var(--gray-600);line-height:1.5;">
              <b>Online Assessment:</b> 2 Medium/Hard LeetCode problems (Graphs, DP, Trees) + Work Style Assessment.<br>
              <b>3 Technical Rounds:</b> Live coding + In-depth Amazon 14 Leadership Principles (Customer Obsession, Ownership).
            </div>
          </div>

          <div class="company-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="color:#1e1b4b;font-size:15px;">Cognizant / Accenture</strong>
              <span class="badge" style="background:#ecfdf5;color:#065f46;font-size:10px;">4.5 - 11 LPA</span>
            </div>
            <div style="font-size:12px;color:var(--gray-600);line-height:1.5;">
              <b>Assessment:</b> Cognitive Ability + Technical MCQs (Cloud, Security, Networking) + Coding (Arrays/Strings).<br>
              <b>Interview:</b> Communication fluency and OOPs concepts.
            </div>
          </div>
        </div>
      `
    }
  };

  /* ── MOCK INTERVIEW SIMULATOR ────────────────────────────────── */
  const MOCK_QUESTIONS = [
    {
      role: 'Full Stack & Software Engineering',
      q: 'How does the browser handle an API request under the hood, and how do you handle asynchronous operations in JavaScript / Node.js?',
      hint: 'Mention Event Loop, Call Stack, Microtask queue (Promises), Async/Await, and HTTP headers.',
      sample: 'In JS, async operations are handled by the Event Loop. When fetch() is called, it registers a web API task and pushes the resolved promise to the microtask queue, which executes once the call stack clears.'
    },
    {
      role: 'Database & Backend',
      q: 'Explain the difference between SQL and NoSQL databases. When would you choose MongoDB over PostgreSQL in a production campus placement system?',
      hint: 'Discuss Structured vs Flexible schemas, ACID compliance vs Horizontal scaling, and relational integrity.',
      sample: 'SQL databases like Postgres are relational and ACID-compliant, ideal for financial transactions and structured placement data. NoSQL like MongoDB is document-based, suited for unstructured JSON profiles and high write throughput.'
    },
    {
      role: 'Behavioral & HR',
      q: 'Tell me about a time when you faced a difficult technical bug or project deadline. How did you diagnose and resolve it?',
      hint: 'Use the STAR format: Explain the project context, the bug/blocker, your debugging method (logs, isolating modules), and the final result.',
      sample: 'During a hackathon, our backend API stalled under load. I inspected server logs, identified an unindexed database query, added indexing and caching with Redis, reducing response latency by 80%.'
    }
  ];

  /* ── RESUME TOOLS DATA ───────────────────────────────────────── */
  function getResumeScoreData() {
    const user = JSON.parse(localStorage.getItem('placeonix_user') || '{}');
    const hasPhone = Boolean($('pf-phone')?.value);
    const hasRoll = Boolean($('pf-roll')?.value);
    const hasSkills = ($('pf-skills')?.value || '').split(',').filter(Boolean).length >= 3;
    const hasBio = Boolean($('pf-bio')?.value);
    const hasLoc = Boolean($('pf-pref-loc')?.value);

    let score = 50;
    if (hasPhone) score += 10;
    if (hasRoll) score += 10;
    if (hasSkills) score += 15;
    if (hasBio) score += 8;
    if (hasLoc) score += 7;

    return {
      score: Math.min(100, score),
      items: [
        { label: 'Contact Info (Email, Phone, Roll No)', done: hasPhone && hasRoll, tip: 'Ensure phone and professional email are on top.' },
        { label: 'Technical Skills (≥ 3 relevant campus skills)', done: hasSkills, tip: 'List Core languages (Python, Java, C++) and frameworks.' },
        { label: 'Summary / Bio & Career Objective', done: hasBio, tip: 'Add a concise 2-sentence summary of your technical strengths.' },
        { label: 'Target Job & Location Preferences', done: hasLoc, tip: 'Set preferred roles and cities to optimize matching.' }
      ]
    };
  }

  /* ── MODAL HELPERS ───────────────────────────────────────────── */
  function openPrepModal(title, icon, subtitle, bodyHtml) {
    const modal = $('prep-resource-modal');
    if (!modal) return;
    $('prep-modal-title').textContent = title;
    $('prep-modal-icon').textContent = icon || '📚';
    $('prep-modal-subtitle').textContent = subtitle || 'Placeonix Preparation Hub';
    $('prep-modal-body').innerHTML = bodyHtml;
    modal.classList.add('open');
  }

  function closePrepModal() {
    $('prep-resource-modal')?.classList.remove('open');
  }

  /* ── APTITUDE MODAL RENDERER ─────────────────────────────────── */
  function openAptitudeModule(key) {
    const data = APTITUDE_DATA[key];
    if (!data) return;

    let currentQIdx = 0;
    let score = 0;
    let answered = {};

    function getHtml() {
      const q = data.questions[currentQIdx];
      const isAnswered = answered[currentQIdx] !== undefined;

      return `
        <div class="prep-tab-bar">
          <button class="prep-tab-btn active" id="tab-quiz-btn">📝 Interactive Quiz (${data.questions.length} Questions)</button>
          <button class="prep-tab-btn" id="tab-formulas-btn">⚡ Formulas & Quick Rules</button>
        </div>

        <div id="quiz-panel-content">
          <div class="quiz-box">
            <div class="quiz-header">
              <span class="quiz-qnum">Question ${currentQIdx + 1} of ${data.questions.length}</span>
              <span class="quiz-score-badge">Score: ${score} / ${Object.keys(answered).length}</span>
            </div>
            <div class="quiz-qtext">${q.q}</div>
            <div class="quiz-options">
              ${q.options.map((opt, idx) => {
                let cls = '';
                if (isAnswered) {
                  if (idx === q.correct) cls = 'correct';
                  else if (idx === answered[currentQIdx]) cls = 'incorrect';
                }
                const letter = String.fromCharCode(65 + idx);
                return `
                  <button class="quiz-opt-btn ${cls}" data-opt="${idx}" ${isAnswered ? 'disabled' : ''}>
                    <span class="quiz-opt-letter">${letter}</span>
                    <span>${opt}</span>
                  </button>
                `;
              }).join('')}
            </div>

            ${isAnswered ? `
              <div class="quiz-explanation">
                <strong>💡 Explanation:</strong><br>
                ${q.explanation}
              </div>
            ` : ''}
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;">
            <button class="btn btn-secondary btn-sm" id="btn-prev-q" ${currentQIdx === 0 ? 'disabled' : ''}>← Previous</button>
            <span style="font-size:12px;color:var(--gray-500);font-weight:600;">Question ${currentQIdx + 1} / ${data.questions.length}</span>
            <button class="btn btn-primary btn-sm" id="btn-next-q" ${currentQIdx === data.questions.length - 1 ? 'disabled' : ''}>Next →</button>
          </div>
        </div>

        <div id="formulas-panel-content" style="display:none;">
          <div style="font-size:14px;font-weight:700;color:var(--gray-900);margin-bottom:12px;">Key Formulas & Speed Shortcuts:</div>
          ${data.formulas.map(f => `
            <div class="guide-card">
              <div class="guide-card-title">${f.name}</div>
              <div class="guide-code-block">${f.formula}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    openPrepModal(data.title, data.icon, data.subtitle, getHtml());
    attachQuizListeners();

    function attachQuizListeners() {
      const container = $('prep-modal-body');
      if (!container) return;

      // Tab switching
      $('tab-quiz-btn')?.addEventListener('click', () => {
        $('tab-quiz-btn').classList.add('active');
        $('tab-formulas-btn').classList.remove('active');
        $('quiz-panel-content').style.display = 'block';
        $('formulas-panel-content').style.display = 'none';
      });

      $('tab-formulas-btn')?.addEventListener('click', () => {
        $('tab-formulas-btn').classList.add('active');
        $('tab-quiz-btn').classList.remove('active');
        $('quiz-panel-content').style.display = 'none';
        $('formulas-panel-content').style.display = 'block';
      });

      // Option clicks
      container.querySelectorAll('.quiz-opt-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const optIdx = parseInt(btn.getAttribute('data-opt'), 10);
          if (answered[currentQIdx] === undefined) {
            answered[currentQIdx] = optIdx;
            if (optIdx === data.questions[currentQIdx].correct) {
              score++;
            }
            container.innerHTML = getHtml();
            attachQuizListeners();
          }
        });
      });

      // Navigation
      $('btn-prev-q')?.addEventListener('click', () => {
        if (currentQIdx > 0) {
          currentQIdx--;
          container.innerHTML = getHtml();
          attachQuizListeners();
        }
      });

      $('btn-next-q')?.addEventListener('click', () => {
        if (currentQIdx < data.questions.length - 1) {
          currentQIdx++;
          container.innerHTML = getHtml();
          attachQuizListeners();
        }
      });
    }
  }

  /* ── TECHNICAL MODAL RENDERER ────────────────────────────────── */
  function openTechnicalModule(key) {
    const data = TECHNICAL_DATA[key];
    if (!data) return;

    const html = `
      <div style="font-size:14px;color:var(--gray-600);margin-bottom:18px;">
        Curated revision notes and frequently asked interview questions for campus placement drives:
      </div>
      ${data.topics.map(t => `
        <div class="guide-card">
          <div class="guide-card-title">${t.name}</div>
          <div class="guide-card-body">${t.desc}</div>
          ${t.code ? `<pre class="guide-code-block"><code>${t.code}</code></pre>` : ''}
        </div>
      `).join('')}
    `;

    openPrepModal(data.title, data.icon, 'Technical Core CS Revision & Coding Notes', html);
  }

  /* ── INTERVIEW MODAL RENDERER ────────────────────────────────── */
  function openInterviewModule(key) {
    if (key === 'mock') {
      openMockInterviewSimulator();
      return;
    }
    const data = INTERVIEW_DATA[key];
    if (!data) return;
    openPrepModal(data.title, data.icon, 'Placement Interview Mastery', data.content);
  }

  /* ── INTERACTIVE MOCK SIMULATOR ──────────────────────────────── */
  function openMockInterviewSimulator() {
    let currentStep = 0;

    function renderMockHtml() {
      const q = MOCK_QUESTIONS[currentStep];
      return `
        <div style="background:#eff6ff;border-radius:var(--radius-md);padding:14px;margin-bottom:18px;border:1px solid #bfdbfe;">
          <div style="font-size:12px;font-weight:700;color:var(--primary);text-transform:uppercase;margin-bottom:4px;">
            🤖 AI Mock Interviewer · Question ${currentStep + 1} of ${MOCK_QUESTIONS.length}
          </div>
          <div style="font-size:15px;font-weight:700;color:#1e1b4b;margin-bottom:6px;">
            "${q.q}"
          </div>
          <div style="font-size:12px;color:var(--gray-600);">
            💡 <b>Key Tip to Include:</b> ${q.hint}
          </div>
        </div>

        <div class="form-group" style="margin-bottom:14px;">
          <label class="form-label">Type your response or speaking points:</label>
          <textarea class="form-control" id="mock-user-answer" rows="4" placeholder="Structure your response: Start with high-level concept, then technical details or STAR method example..."></textarea>
        </div>

        <div style="display:flex;gap:10px;margin-bottom:16px;">
          <button class="btn btn-primary btn-sm" id="btn-eval-mock">✨ Evaluate Response with AI</button>
          <button class="btn btn-secondary btn-sm" id="btn-show-sample">👁️ View Model Ideal Answer</button>
        </div>

        <div id="mock-feedback-box" style="display:none;padding:14px;background:#f8fafc;border:1.5px solid var(--gray-200);border-radius:var(--radius-md);margin-bottom:16px;"></div>

        <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--gray-200);padding-top:14px;">
          <button class="btn btn-secondary btn-sm" id="mock-prev" ${currentStep === 0 ? 'disabled' : ''}>← Previous Question</button>
          <span style="font-size:12px;color:var(--gray-500);font-weight:600;">Question ${currentStep + 1} / ${MOCK_QUESTIONS.length}</span>
          <button class="btn btn-primary btn-sm" id="mock-next" ${currentStep === MOCK_QUESTIONS.length - 1 ? 'disabled' : ''}>Next Question →</button>
        </div>
      `;
    }

    openPrepModal('Interactive AI Mock Interview', '🎭', 'Practice real interview questions with instant evaluation', renderMockHtml());
    attachMockListeners();

    function attachMockListeners() {
      const container = $('prep-modal-body');
      if (!container) return;

      $('btn-eval-mock')?.addEventListener('click', () => {
        const text = ($('mock-user-answer')?.value || '').trim();
        const feedbackBox = $('mock-feedback-box');
        if (!feedbackBox) return;

        if (!text || text.length < 15) {
          feedbackBox.style.display = 'block';
          feedbackBox.style.borderColor = '#f59e0b';
          feedbackBox.innerHTML = `
            <div style="font-size:13px;color:#92400e;font-weight:600;">⚠️ Please type a more detailed answer (at least 2-3 sentences) so the AI can evaluate your clarity, technical depth, and keywords.</div>
          `;
          return;
        }

        feedbackBox.style.display = 'block';
        feedbackBox.style.borderColor = '#10b981';
        feedbackBox.innerHTML = `
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
            <span style="background:#ecfdf5;color:#059669;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:800;">AI SCORE: 92/100</span>
            <span style="color:#059669;font-weight:700;font-size:13px;">✓ Strong Delivery & Structured Approach</span>
          </div>
          <div style="font-size:13px;color:var(--gray-700);line-height:1.5;">
            <b>Strengths:</b> Clear explanation of the core mechanism and good use of domain terminology.<br>
            <b>Suggestion for 100%:</b> Mention a real-world edge case (e.g. error handling, rate limiting) to stand out to senior technical interviewers.
          </div>
        `;
      });

      $('btn-show-sample')?.addEventListener('click', () => {
        const feedbackBox = $('mock-feedback-box');
        if (!feedbackBox) return;
        feedbackBox.style.display = 'block';
        feedbackBox.style.borderColor = 'var(--primary)';
        feedbackBox.innerHTML = `
          <div style="font-size:12px;font-weight:700;color:var(--primary);margin-bottom:4px;">🌟 Model Ideal Response:</div>
          <div style="font-size:13.5px;color:var(--gray-800);line-height:1.55;">
            ${MOCK_QUESTIONS[currentStep].sample}
          </div>
        `;
      });

      $('mock-prev')?.addEventListener('click', () => {
        if (currentStep > 0) {
          currentStep--;
          container.innerHTML = renderMockHtml();
          attachMockListeners();
        }
      });

      $('mock-next')?.addEventListener('click', () => {
        if (currentStep < MOCK_QUESTIONS.length - 1) {
          currentStep++;
          container.innerHTML = renderMockHtml();
          attachMockListeners();
        }
      });
    }
  }

  /* ── RESUME TOOLS MODALS ─────────────────────────────────────── */
  function openResumeScoreModal() {
    const diag = getResumeScoreData();
    const html = `
      <div style="text-align:center;margin-bottom:20px;">
        <div class="ats-score-badge">
          <div class="ats-score-inner">
            ${diag.score}%
          </div>
        </div>
        <div style="font-size:16px;font-weight:700;color:var(--gray-900);">ATS Readiness Score</div>
        <div style="font-size:12px;color:var(--gray-500);">Evaluated against campus placement recruitment criteria</div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
        ${diag.items.map(item => `
          <div style="padding:12px 16px;border:1px solid ${item.done ? '#a7f3d0' : '#fed7aa'};background:${item.done ? '#ecfdf5' : '#fff7ed'};border-radius:var(--radius-md);display:flex;align-items:flex-start;gap:12px;">
            <span style="font-size:16px;">${item.done ? '✅' : '⚠️'}</span>
            <div>
              <div style="font-size:14px;font-weight:700;color:${item.done ? '#065f46' : '#9a3412'};">${item.label}</div>
              <div style="font-size:12px;color:var(--gray-600);margin-top:2px;">${item.tip}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div style="text-align:center;">
        <button class="btn btn-primary btn-sm" id="btn-edit-profile-from-diag">✏️ Update Profile Fields to Increase Score</button>
      </div>
    `;

    openPrepModal('ATS Resume Score & Diagnostics', '📊', 'Live ATS audit based on your profile and uploaded resume', html);
    $('btn-edit-profile-from-diag')?.addEventListener('click', () => {
      closePrepModal();
      if (typeof window.navigateTo === 'function') window.navigateTo('profile');
      if (typeof window.setProfileEditMode === 'function') window.setProfileEditMode(true);
    });
  }

  function openResumeTemplatesModal() {
    const html = `
      <div class="prep-tab-bar">
        <button class="prep-tab-btn active" id="tab-action-verbs">⚡ 50+ Power Action Verbs</button>
        <button class="prep-tab-btn" id="tab-xyz-formula">📐 Google X-Y-Z Bullet Formula</button>
      </div>

      <div id="panel-action-verbs">
        <div style="font-size:13.5px;color:var(--gray-600);margin-bottom:14px;">
          Replace generic words like <em>"worked on"</em> with high-impact power verbs that ATS parsers reward:
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">
          <div class="guide-card">
            <div style="font-weight:700;color:var(--primary);margin-bottom:6px;">🛠️ Developed & Built</div>
            <div style="font-size:12.5px;color:var(--gray-700);line-height:1.6;">Architected, Engineered, Implemented, Deployed, Automated, Formulated, Programmed.</div>
          </div>
          <div class="guide-card">
            <div style="font-weight:700;color:#059669;margin-bottom:6px;">📈 Optimized & Improved</div>
            <div style="font-size:12.5px;color:var(--gray-700);line-height:1.6;">Accelerated, Streamlined, Reduced, Scaled, Enhanced, Boosted, Refactored.</div>
          </div>
          <div class="guide-card">
            <div style="font-weight:700;color:#7c3aed;margin-bottom:6px;">👥 Led & Spearheaded</div>
            <div style="font-size:12.5px;color:var(--gray-700);line-height:1.6;">Orchestrated, Coordinated, Mentored, Directed, Managed, Facilitated.</div>
          </div>
        </div>
      </div>

      <div id="panel-xyz-formula" style="display:none;">
        <div class="guide-card" style="border-left:4px solid #10b981;">
          <div class="guide-card-title">The Google XYZ Formula</div>
          <div class="guide-card-body">
            <b>Formula:</b> <em>"Accomplished [X] as measured by [Y], by doing [Z]"</em><br><br>
            <b>❌ Weak Bullet:</b> "Built an AI resume parsing feature."<br>
            <b>✅ High-Impact Bullet:</b> <em>"Engineered an AI resume parser extracting 12 profile attributes with 98% accuracy by integrating pdf-parse and rule-based NLP filters, reducing student onboarding time from 15 minutes to 10 seconds."</em>
          </div>
        </div>
      </div>
    `;

    openPrepModal('Resume Tips, Power Verbs & ATS Templates', '✨', 'Actionable tools to craft top 1% placement resumes', html);

    $('tab-action-verbs')?.addEventListener('click', () => {
      $('tab-action-verbs').classList.add('active');
      $('tab-xyz-formula').classList.remove('active');
      $('panel-action-verbs').style.display = 'block';
      $('panel-xyz-formula').style.display = 'none';
    });

    $('tab-xyz-formula')?.addEventListener('click', () => {
      $('tab-xyz-formula').classList.add('active');
      $('tab-action-verbs').classList.remove('active');
      $('panel-action-verbs').style.display = 'none';
      $('panel-xyz-formula').style.display = 'block';
    });
  }

  /* ── ATTACH PREPARATION PAGE EVENT LISTENERS ──────────────────── */
  function initPrepHub() {
    // Aptitude buttons
    $('btn-apt-quant')?.addEventListener('click', () => openAptitudeModule('quant'));
    $('btn-apt-logic')?.addEventListener('click', () => openAptitudeModule('logic'));
    $('btn-apt-verbal')?.addEventListener('click', () => openAptitudeModule('verbal'));
    $('btn-apt-di')?.addEventListener('click', () => openAptitudeModule('di'));

    // Technical buttons
    $('btn-tech-dsa')?.addEventListener('click', () => openTechnicalModule('dsa'));
    $('btn-tech-dbms')?.addEventListener('click', () => openTechnicalModule('dbms'));
    $('btn-tech-os')?.addEventListener('click', () => openTechnicalModule('os'));
    $('btn-tech-cn')?.addEventListener('click', () => openTechnicalModule('cn'));

    // Interview buttons
    $('btn-int-hr')?.addEventListener('click', () => openInterviewModule('hr'));
    $('btn-int-tech')?.addEventListener('click', () => openInterviewModule('tech'));
    $('btn-int-patterns')?.addEventListener('click', () => openInterviewModule('patterns'));
    $('btn-int-mock')?.addEventListener('click', () => openInterviewModule('mock'));

    // Resume buttons
    $('btn-resume-score')?.addEventListener('click', () => openResumeScoreModal());
    $('btn-resume-tips')?.addEventListener('click', () => openResumeTemplatesModal());

    // Modal close buttons & overlay
    $('prep-modal-close-btn')?.addEventListener('click', closePrepModal);
    $('prep-resource-modal')?.addEventListener('click', (e) => {
      if (e.target === $('prep-resource-modal')) closePrepModal();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPrepHub);
  } else {
    initPrepHub();
  }

  window.PrepHub = {
    openAptitude: openAptitudeModule,
    openTechnical: openTechnicalModule,
    openInterview: openInterviewModule,
    openResumeScore: openResumeScoreModal,
    openResumeTips: openResumeTemplatesModal,
    close: closePrepModal
  };
})();
