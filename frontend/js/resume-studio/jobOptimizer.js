/**
 * Placeonix Resume Studio — Target Job & Role Optimizer
 * Connects tailored resumes directly with recruiter job postings & role-specific keyword analysis
 */
(function () {
  let currentResumeId = null;
  let activeOptMode = 'campus'; // 'campus' | 'custom'

  async function loadAndRenderJobOptimizer(resumeId, containerId) {
    currentResumeId = resumeId;
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="job-opt-panel">
        <div class="job-opt-header">
          <div class="job-opt-title-wrap">
            <span class="job-opt-badge">🎯 Job &amp; Role Optimizer</span>
            <h3 class="job-opt-heading">Tailor Resume for Specific Roles &amp; Campus Drives</h3>
            <p class="job-opt-sub">Match your resume technical footprint against active campus drives or tailor for specialized target job titles.</p>
          </div>
        </div>

        <!-- Mode Toggle Tabs -->
        <div class="opt-mode-tabs" style="display:flex; gap:10px; margin-bottom:16px;">
          <button type="button" class="btn btn-sm btn-primary" id="btn-mode-campus">
            🏢 Active Campus Postings
          </button>
          <button type="button" class="btn btn-sm btn-outline" id="btn-mode-custom">
            🎯 Custom Job Title / Role
          </button>
        </div>

        <!-- Mode 1: Campus Jobs -->
        <div id="opt-view-campus" class="job-opt-selector-row">
          <label class="job-opt-label">Select Campus Job Posting:</label>
          <div class="job-opt-select-wrap">
            <select id="job-opt-select" class="form-control">
              <option value="">-- Choose active job posting --</option>
            </select>
            <button type="button" class="btn btn-primary" id="job-opt-analyze-btn">
              ⚡ Analyze Job Match
            </button>
          </div>
        </div>

        <!-- Mode 2: Custom Role / Title -->
        <div id="opt-view-custom" class="job-opt-selector-row" style="display:none;">
          <label class="job-opt-label">Target Job Title / Career Role:</label>
          <div class="job-opt-select-wrap">
            <input type="text" id="custom-role-input" class="form-control" placeholder="e.g. Full Stack Developer, Data Scientist, DevOps..." value="Full Stack Developer" />
            <button type="button" class="btn btn-primary" id="custom-role-analyze-btn">
              🎯 Tailor for Role
            </button>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:10px;">
            <span style="font-size:11px; font-weight:700; color:var(--gray-500); align-self:center;">Popular:</span>
            <button type="button" class="btn-role-chip-opt" data-role="Full Stack Developer">Full Stack</button>
            <button type="button" class="btn-role-chip-opt" data-role="Frontend Developer">Frontend</button>
            <button type="button" class="btn-role-chip-opt" data-role="Backend Engineer">Backend</button>
            <button type="button" class="btn-role-chip-opt" data-role="Data Scientist">Data Science</button>
            <button type="button" class="btn-role-chip-opt" data-role="Cloud DevOps Engineer">DevOps</button>
            <button type="button" class="btn-role-chip-opt" data-role="Mobile Developer">Mobile</button>
            <button type="button" class="btn-role-chip-opt" data-role="Cybersecurity Analyst">Cybersecurity</button>
          </div>
        </div>

        <div id="job-opt-results" class="job-opt-results-area">
          <div class="job-opt-placeholder">
            <div class="job-opt-placeholder-icon">📋</div>
            <p>Select an active campus job or enter a target role above to evaluate keyword alignment, missing skills, and tailored suggestions.</p>
          </div>
        </div>
      </div>
    `;

    bindModeTabs();
    await loadCampusJobs();
  }

  function bindModeTabs() {
    const campusBtn = document.getElementById('btn-mode-campus');
    const customBtn = document.getElementById('btn-mode-custom');
    const campusView = document.getElementById('opt-view-campus');
    const customView = document.getElementById('opt-view-custom');

    campusBtn?.addEventListener('click', () => {
      campusBtn.className = 'btn btn-sm btn-primary';
      customBtn.className = 'btn btn-sm btn-outline';
      campusView.style.display = '';
      customView.style.display = 'none';
      activeOptMode = 'campus';
    });

    customBtn?.addEventListener('click', () => {
      customBtn.className = 'btn btn-sm btn-primary';
      campusBtn.className = 'btn btn-sm btn-outline';
      customView.style.display = '';
      campusView.style.display = 'none';
      activeOptMode = 'custom';
    });

    document.querySelectorAll('.btn-role-chip-opt').forEach((chip) => {
      chip.addEventListener('click', () => {
        const inp = document.getElementById('custom-role-input');
        if (inp) {
          inp.value = chip.dataset.role;
          runCustomRoleOptimization();
        }
      });
    });

    document.getElementById('job-opt-analyze-btn')?.addEventListener('click', runCampusOptimization);
    document.getElementById('custom-role-analyze-btn')?.addEventListener('click', runCustomRoleOptimization);
  }

  async function loadCampusJobs() {
    try {
      const res = await fetch((window.CONFIG?.API_BASE_URL || 'http://localhost:5000/api') + '/jobs');
      const data = await res.json();
      const select = document.getElementById('job-opt-select');
      if (data.jobs && data.jobs.length > 0 && select) {
        const seen = new Set();
        data.jobs.filter((job) => job.status === 'active' && (!job.deadline || new Date(job.deadline) > new Date()))
          .filter((job) => {
            const key = `${job.title}|${job.company?.name || ''}|${job.location || ''}|${job.packageCtc || ''}`.toLowerCase();
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
          }).forEach((j) => {
          const opt = document.createElement('option');
          opt.value = j._id;
          opt.textContent = `${j.title} — ${j.company?.name || 'Company'} (${j.location || 'Pan-India'}, ₹${j.packageCtc || '4-12'} LPA)`;
          select.appendChild(opt);
        });
      }
    } catch (err) {
      console.error('Failed to load jobs for optimizer:', err);
    }
  }

  async function runCampusOptimization() {
    const select = document.getElementById('job-opt-select');
    const jobId = select?.value;
    const resultsContainer = document.getElementById('job-opt-results');

    if (!jobId) {
      alert('Please select a target campus job posting first.');
      return;
    }

    resultsContainer.innerHTML = `
      <div class="job-opt-loading">
        <div class="spinner"></div>
        <span>Comparing resume technical footprint with job requirements...</span>
      </div>
    `;

    try {
      const res = await ResumeApi.optimizeForJob(currentResumeId, jobId);
      if (!res.success) {
        throw new Error(res.message || 'Optimization failed');
      }

      renderCampusOptimizationResults(res, resultsContainer);
    } catch (err) {
      resultsContainer.innerHTML = `
        <div class="job-opt-error">
          <p>⚠️ Error analyzing job match: ${escapeHtml(err.message)}</p>
        </div>
      `;
    }
  }

  async function runCustomRoleOptimization() {
    const roleInput = document.getElementById('custom-role-input');
    const targetRole = (roleInput?.value || '').trim() || 'Software Engineer';
    const resultsContainer = document.getElementById('job-opt-results');

    resultsContainer.innerHTML = `
      <div class="job-opt-loading">
        <div class="spinner"></div>
        <span>Analyzing resume alignment for "${escapeHtml(targetRole)}"...</span>
      </div>
    `;

    try {
      const res = await ResumeApi.tailorForRole(currentResumeId, { targetRole });
      if (!res.success) throw new Error(res.message || 'Failed to tailor for role');

      renderCustomRoleResults(res, resultsContainer);
    } catch (err) {
      resultsContainer.innerHTML = `
        <div class="job-opt-error">
          <p>⚠️ Error analyzing role: ${escapeHtml(err.message)}</p>
        </div>
      `;
    }
  }

  function renderCampusOptimizationResults(data, container) {
    const job = data.targetJob || {};
    const match = data.matchPercentage || 0;
    const matched = data.matchedSkills || [];
    const inProjects = data.presentInProjectsOnly || [];
    const missing = data.missingSkills || [];
    const recs = data.recommendations || [];

    const getMatchColor = (score) => {
      if (score >= 80) return '#059669';
      if (score >= 60) return '#d97706';
      return '#dc2626';
    };

    container.innerHTML = `
      <div class="job-opt-result-card">
        <div class="job-opt-top-summary">
          <div class="job-opt-target-meta">
            <span class="job-target-role">${escapeHtml(job.title)}</span>
            <span class="job-target-company">🏢 ${escapeHtml(job.company)} · 📍 ${escapeHtml(job.location || 'Location')}</span>
          </div>
          <div class="job-opt-score-ring" style="--ring-color: ${getMatchColor(match)};">
            <span class="ring-num">${match}%</span>
            <span class="ring-sub">Job Match</span>
          </div>
        </div>

        <div class="job-opt-skills-grid">
          <div class="skill-bucket matched-bucket">
            <div class="bucket-header">
              <span class="bucket-icon">✓</span>
              <strong>Matched Skills (${matched.length})</strong>
            </div>
            <div class="bucket-tags">
              ${matched.length > 0 ? matched.map(s => `<span class="bucket-pill pill-match">${escapeHtml(s)}</span>`).join('') : '<span class="pill-none">None directly matched</span>'}
            </div>
          </div>

          ${inProjects.length > 0 ? `
            <div class="skill-bucket project-only-bucket">
              <div class="bucket-header">
                <span class="bucket-icon">💡</span>
                <strong>Found in Projects (${inProjects.length})</strong>
              </div>
              <p class="bucket-hint">Present in your project details but not explicitly listed in your skills section.</p>
              <div class="bucket-tags">
                ${inProjects.map(s => `<span class="bucket-pill pill-project">${escapeHtml(s)}</span>`).join('')}
              </div>
            </div>
          ` : ''}

          <div class="skill-bucket missing-bucket">
            <div class="bucket-header">
              <span class="bucket-icon">⚠</span>
              <strong>Missing Requirements (${missing.length})</strong>
            </div>
            <div class="bucket-tags">
              ${missing.length > 0 ? missing.map(s => `<span class="bucket-pill pill-miss">${escapeHtml(s)}</span>`).join('') : '<span class="pill-all-ok">Zero missing keywords!</span>'}
            </div>
          </div>
        </div>

        <div class="job-opt-recommendations">
          <h4 class="recs-title">📋 Placement Recommendations for this Role</h4>
          <div class="recs-list">
            ${recs.map((r) => `
              <div class="rec-card ${r.type}">
                <div class="rec-card-title">${escapeHtml(r.title)}</div>
                <div class="rec-card-desc">${escapeHtml(r.description)}</div>
              </div>
            `).join('')}
          </div>
        </div>
        <p class="job-opt-fact-note">Suggestions are guidance. Your copy keeps existing resume details; add only qualifications you can verify.</p>
        <button type="button" class="btn btn-primary job-opt-create-copy">Create role-specific resume copy</button>
      </div>
    `;
    container.querySelector('.job-opt-create-copy')?.addEventListener('click', () =>
      createRoleSpecificCopy(job.title, job.company, job.id)
    );
  }

  function renderCustomRoleResults(data, container) {
    const match = data.matchScore || 0;
    const target = data.targetRole || 'Target Role';
    const matched = data.matchedSkills || [];
    const missing = data.missingSkills || [];
    const bullets = data.recommendedBullets || [];

    const getMatchColor = (score) => {
      if (score >= 80) return '#059669';
      if (score >= 60) return '#d97706';
      return '#dc2626';
    };

    container.innerHTML = `
      <div class="job-opt-result-card">
        <div class="job-opt-top-summary">
          <div class="job-opt-target-meta">
            <span class="job-target-role">${escapeHtml(target)}</span>
            <span class="job-target-company">🎯 Industry Role Competency Diagnostic</span>
          </div>
          <div class="job-opt-score-ring" style="--ring-color: ${getMatchColor(match)};">
            <span class="ring-num">${match}%</span>
            <span class="ring-sub">Role Match</span>
          </div>
        </div>

        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; margin-bottom:16px;">
          <strong style="font-size:12px; color:var(--gray-600); text-transform:uppercase;">✨ Tailored Professional Summary:</strong>
          <p style="font-size:13.5px; color:#1e293b; margin-top:4px; line-height:1.6;">${escapeHtml(data.tailoredSummary)}</p>
        </div>

        <div class="job-opt-skills-grid">
          <div class="skill-bucket matched-bucket">
            <div class="bucket-header">
              <span class="bucket-icon">✓</span>
              <strong>Matching Competencies (${matched.length})</strong>
            </div>
            <div class="bucket-tags">
              ${matched.length > 0 ? matched.map(s => `<span class="bucket-pill pill-match">${escapeHtml(s)}</span>`).join('') : '<span class="pill-none">None yet</span>'}
            </div>
          </div>

          <div class="skill-bucket missing-bucket">
            <div class="bucket-header">
              <span class="bucket-icon">💡</span>
              <strong>Skills to Highlight / Acquire (${missing.length})</strong>
            </div>
            <div class="bucket-tags">
              ${missing.length > 0 ? missing.map(s => `<span class="bucket-pill pill-miss">${escapeHtml(s)}</span>`).join('') : '<span class="pill-all-ok">All core skills present!</span>'}
            </div>
          </div>
        </div>

        <div class="job-opt-recommendations" style="margin-top:16px;">
          <h4 class="recs-title">🌟 High-Impact STAR Bullets for "${escapeHtml(target)}"</h4>
          <ul style="padding-left:18px; font-size:13px; color:#334155; line-height:1.6;">
            ${bullets.map(b => `<li style="margin-bottom:6px;">${escapeHtml(b)}</li>`).join('')}
          </ul>
        </div>
        <p class="job-opt-fact-note">Suggestions are guidance. Your copy keeps existing resume details; add only qualifications you can verify.</p>
        <button type="button" class="btn btn-primary job-opt-create-copy">Create role-specific resume copy</button>
      </div>
    `;
    container.querySelector('.job-opt-create-copy')?.addEventListener('click', () =>
      createRoleSpecificCopy(target)
    );
  }

  async function createRoleSpecificCopy(role, company = '', jobId = '') {
    if (!currentResumeId) return;
    const title = [role || 'Target Role', company].filter(Boolean).join(' — ');
    const button = document.querySelector('.job-opt-create-copy');
    if (button) { button.disabled = true; button.textContent = 'Creating resume copy…'; }
    try {
      const result = await ResumeApi.duplicateResume(currentResumeId, title, role || 'Target Role', jobId || '');
      if (!result.success || !result.data) throw new Error(result.message || 'Could not create resume copy');
      if (!window.ResumeStudio?.openResumeCopy(result.data)) {
        throw new Error('Resume was saved. Open it from Resume Studio to edit it.');
      }
    } catch (error) {
      alert(error.message || 'Could not create resume copy');
    } finally {
      if (button) { button.disabled = false; button.textContent = 'Create role-specific resume copy'; }
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.JobOptimizer = {
    init: loadAndRenderJobOptimizer,
  };
})();
