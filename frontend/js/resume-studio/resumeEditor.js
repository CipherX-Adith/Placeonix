/**
 * Placeonix Resume Studio — Section Editor & Form Manager
 * Includes profile import, role analysis, and explicit profile-default selection.
 */
(function () {
  let activeResume = null;
  let saveDebounceTimer = null;
  let onGlobalUpdate = null;

  function initEditor(containerId, resumeData, onUpdateCallback) {
    activeResume = JSON.parse(JSON.stringify(resumeData));
    onGlobalUpdate = onUpdateCallback;
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="resume-editor-wrap">
        <!-- Top Action & Title Bar -->
        <div class="editor-header-bar">
          <div class="editor-title-fields">
            <div class="form-group" style="flex:1; margin-bottom:0;">
              <label class="form-label" style="font-size:11px; text-transform:uppercase; letter-spacing:0.5px; color:var(--gray-500); font-weight:700;">Resume Title</label>
              <input type="text" id="ed-resume-title" class="form-control" value="${escapeHtml(activeResume.title || 'General Resume')}" />
            </div>
            <div class="form-group" style="flex:1.2; margin-bottom:0;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <label class="form-label" style="font-size:11px; text-transform:uppercase; letter-spacing:0.5px; color:var(--gray-500); font-weight:700; margin-bottom:2px;">Target Job Role &amp; Resume Style</label>
                <span id="ed-style-recommendation-pill" style="font-size:11px; font-weight:700; color:#2563eb; background:#eff6ff; padding:2px 8px; border-radius:12px; border:1px solid #bfdbfe;">✨ Style: Technical</span>
              </div>
              <div style="display:flex; gap:6px; align-items:center;">
                <select id="ed-target-role-select" class="form-control" style="font-weight:600; color:#1e293b; background-color:#ffffff;">
                  <option value="Software Development Engineer (SDE)">Software Development Engineer (SDE) → Technical Style</option>
                  <option value="Full Stack Web Developer">Full Stack Web Developer → Modern Tech Style</option>
                  <option value="Frontend & UI/UX Developer">Frontend & UI/UX Developer → Modern Tech Style</option>
                  <option value="Backend & Cloud Systems">Backend & Cloud Systems → Technical Style</option>
                  <option value="Data Scientist & AI / ML">Data Scientist & AI / ML → Minimal ATS Style</option>
                  <option value="DevOps & SRE Engineer">DevOps & SRE Engineer → Technical Style</option>
                  <option value="Cybersecurity Analyst">Cybersecurity Analyst → Technical Style</option>
                  <option value="Product Manager & Analyst">Product Manager & Analyst → Executive Corporate</option>
                  <option value="Academic & Research Scholar">Academic & Research Scholar → Academic Clean</option>
                  <option value="General Campus Placement">General Campus Placement → Modern Tech Style</option>
                  <option value="Custom">Custom Target Role...</option>
                </select>
                <input type="text" id="ed-target-role-custom" class="form-control hidden" placeholder="Enter custom target role" value="${escapeHtml(activeResume.targetRole || '')}" style="max-width:180px;" />
                <button type="button" class="btn btn-sm btn-outline-primary" id="ed-apply-recommended-style-btn" title="Switch resume template to recommended style" style="white-space:nowrap; padding:5px 9px;">
                  🎨 Apply Style
                </button>
                <button type="button" class="btn btn-sm btn-outline-primary" id="ed-quick-tailor-btn" title="AI Tailor for this role" style="white-space:nowrap; padding:5px 9px;">
                  🎯 Tailor
                </button>
              </div>
            </div>
          </div>

          <div class="editor-action-strip">
            <button type="button" class="btn btn-sm btn-outline" id="ed-import-profile-btn" style="background:#f8fafc; border-color:#cbd5e1; color:#334155;" title="Pull fresh verified details from your Master Profile">
              📥 Pull from Profile
            </button>
            <button type="button" class="btn btn-sm btn-primary" id="ed-sync-profile-btn" style="background:linear-gradient(135deg, #2563eb, #4f46e5); color:#ffffff; font-weight:700; box-shadow:0 2px 8px rgba(37,99,235,0.25);" title="Upload &amp; set as active resume for campus job applications">
              ✓ Set as Profile Default
            </button>
            <button type="button" class="btn btn-sm btn-outline" id="ed-view-rendered-btn" title="Open live printable view">
              👁️ View PDF / Print
            </button>
            <button type="button" class="btn btn-sm btn-success" id="ed-save-btn">
              💾 Save
            </button>
          </div>
        </div>

        <!-- Section Accordions -->
        <div class="editor-accordion-list">
          <!-- 1. Personal Information -->
          <div class="editor-accordion active" data-section="personal">
            <div class="acc-header">
              <span class="acc-title">👤 1. Personal &amp; Contact Information</span>
              <span class="acc-toggle">▾</span>
            </div>
            <div class="acc-body">
              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label">Full Name</label>
                  <input type="text" class="form-control bind-input" data-path="personalInfo.fullName" value="${escapeHtml(activeResume.personalInfo?.fullName || '')}" />
                </div>
                <div class="form-group">
                  <label class="form-label">Professional Email</label>
                  <input type="email" class="form-control bind-input" data-path="personalInfo.email" value="${escapeHtml(activeResume.personalInfo?.email || '')}" />
                </div>
                <div class="form-group">
                  <label class="form-label">Phone Number</label>
                  <input type="text" class="form-control bind-input" data-path="personalInfo.phone" value="${escapeHtml(activeResume.personalInfo?.phone || '')}" />
                </div>
                <div class="form-group">
                  <label class="form-label">Location (City, State)</label>
                  <input type="text" class="form-control bind-input" data-path="personalInfo.location" value="${escapeHtml(activeResume.personalInfo?.location || '')}" />
                </div>
                <div class="form-group">
                  <label class="form-label">LinkedIn URL</label>
                  <input type="url" class="form-control bind-input" data-path="personalInfo.linkedin" value="${escapeHtml(activeResume.personalInfo?.linkedin || '')}" placeholder="https://linkedin.com/in/username" />
                </div>
                <div class="form-group">
                  <label class="form-label">GitHub URL</label>
                  <input type="url" class="form-control bind-input" data-path="personalInfo.github" value="${escapeHtml(activeResume.personalInfo?.github || '')}" placeholder="https://github.com/username" />
                </div>
              </div>
              <div class="form-group" style="margin-top:10px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                  <label class="form-label" style="margin-bottom:0;">Career Summary / Objective</label>
                  <button type="button" class="btn-text-ai" id="ed-ai-summary-suggest-btn">✨ AI Tailor Summary for Target Role</button>
                </div>
                <textarea class="form-control bind-input" id="ed-summary-textarea" data-path="personalInfo.summary" rows="3" placeholder="Brief 2-3 line snapshot of your background and career goals...">${escapeHtml(activeResume.personalInfo?.summary || '')}</textarea>
              </div>
            </div>
          </div>

          <!-- 2. Education -->
          <div class="editor-accordion" data-section="education">
            <div class="acc-header">
              <span class="acc-title">🎓 2. Education &amp; Academics</span>
              <span class="acc-toggle">▾</span>
            </div>
            <div class="acc-body">
              <div id="ed-education-items"></div>
              <button type="button" class="btn btn-sm btn-outline-primary" id="ed-add-edu-btn" style="margin-top:8px;">+ Add Education</button>
            </div>
          </div>

          <!-- 3. Technical Skills -->
          <div class="editor-accordion" data-section="skills">
            <div class="acc-header">
              <span class="acc-title">⚡ 3. Technical Skills (Categorized)</span>
              <span class="acc-toggle">▾</span>
            </div>
            <div class="acc-body">
              <div id="ed-skills-items"></div>
              <button type="button" class="btn btn-sm btn-outline-primary" id="ed-add-skill-cat-btn" style="margin-top:8px;">+ Add Skill Category</button>
            </div>
          </div>

          <!-- 4. Projects -->
          <div class="editor-accordion" data-section="projects">
            <div class="acc-header">
              <span class="acc-title">💼 4. Technical Projects</span>
              <span class="acc-toggle">▾</span>
            </div>
            <div class="acc-body">
              <div id="ed-projects-items"></div>
              <button type="button" class="btn btn-sm btn-outline-primary" id="ed-add-project-btn" style="margin-top:8px;">+ Add Project</button>
            </div>
          </div>

          <!-- 5. Experience / Internships -->
          <div class="editor-accordion" data-section="experience">
            <div class="acc-header">
              <span class="acc-title">🏢 5. Experience &amp; Internships</span>
              <span class="acc-toggle">▾</span>
            </div>
            <div class="acc-body">
              <div id="ed-experience-items"></div>
              <button type="button" class="btn btn-sm btn-outline-primary" id="ed-add-exp-btn" style="margin-top:8px;">+ Add Experience</button>
            </div>
          </div>

          <!-- 6. Achievements & Certifications -->
          <div class="editor-accordion" data-section="achievements">
            <div class="acc-header">
              <span class="acc-title">🏆 6. Key Achievements &amp; Certifications</span>
              <span class="acc-toggle">▾</span>
            </div>
            <div class="acc-body">
              <div id="ed-achievements-items"></div>
              <button type="button" class="btn btn-sm btn-outline-primary" id="ed-add-ach-btn" style="margin-top:8px;">+ Add Achievement</button>
            </div>
          </div>
        </div>
      </div>

      <!-- AI Role Tailor Modal -->
      <div id="studio-tailor-modal" class="modal-backdrop hidden">
        <div class="modal-dialog" style="max-width:640px;">
          <div class="modal-header">
            <h3>🎯 AI Job-Title &amp; Role Tailor</h3>
            <button class="modal-close-btn" id="close-tailor-modal">&times;</button>
          </div>
          <div class="modal-body" style="padding:20px;">
            <p style="font-size:13px; color:var(--gray-600); margin-bottom:14px;">
              Select or enter your desired target role. Placeonix will analyze your resume against required industry keywords, missing technical proficiencies, and generate high-impact STAR bullets.
            </p>

            <div class="form-group">
              <label class="form-label" style="font-weight:700;">Target Role Title</label>
              <div style="display:flex; gap:8px;">
                <input type="text" id="tailor-modal-role-input" class="form-control" placeholder="e.g. Full Stack Developer, Data Scientist, DevOps..." value="${escapeHtml(activeResume.targetRole || 'Full Stack Developer')}" />
                <button type="button" class="btn btn-primary" id="tailor-modal-run-btn">Analyze Role</button>
              </div>
            </div>

            <div style="margin-bottom:14px;">
              <label class="form-label" style="font-size:11px; text-transform:uppercase; color:var(--gray-500); font-weight:700;">Quick Pick Popular Roles:</label>
              <div style="display:flex; flex-wrap:wrap; gap:6px;" id="tailor-quick-role-chips">
                <button type="button" class="btn-role-chip" data-role="Full Stack Developer">Full Stack</button>
                <button type="button" class="btn-role-chip" data-role="Frontend Developer">Frontend (React)</button>
                <button type="button" class="btn-role-chip" data-role="Backend Engineer">Backend (Node/Java)</button>
                <button type="button" class="btn-role-chip" data-role="Data Scientist">Data Science / ML</button>
                <button type="button" class="btn-role-chip" data-role="Cloud DevOps Engineer">Cloud &amp; DevOps</button>
                <button type="button" class="btn-role-chip" data-role="Mobile Developer">Mobile (Flutter/React Native)</button>
                <button type="button" class="btn-role-chip" data-role="Cybersecurity Analyst">Cybersecurity</button>
              </div>
            </div>

            <div id="tailor-modal-results-area" style="display:none; background:#f8fafc; border:1px solid var(--gray-200); border-radius:10px; padding:16px; margin-top:12px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <strong id="tailor-res-title" style="font-size:14px; color:#1e293b;">Role Analysis</strong>
                <span id="tailor-res-score" style="background:#10b981; color:#fff; font-size:11px; font-weight:800; padding:3px 8px; border-radius:20px;">90% Match</span>
              </div>

              <div style="margin-bottom:12px;">
                <label style="font-size:11px; font-weight:700; color:var(--gray-600); text-transform:uppercase;">Tailored Professional Summary:</label>
                <p id="tailor-res-summary" style="font-size:13px; color:#334155; line-height:1.5; background:#fff; border:1px solid #e2e8f0; padding:10px; border-radius:6px; margin-top:4px;"></p>
              </div>

              <div style="margin-bottom:12px;">
                <label style="font-size:11px; font-weight:700; color:var(--gray-600); text-transform:uppercase;">Missing Keywords / Skills to Add:</label>
                <div id="tailor-res-missing-skills" style="display:flex; flex-wrap:wrap; gap:6px; margin-top:4px;"></div>
              </div>

              <div>
                <label style="font-size:11px; font-weight:700; color:var(--gray-600); text-transform:uppercase;">Recommended STAR Action Bullets:</label>
                <ul id="tailor-res-bullets" style="font-size:12.5px; color:#334155; padding-left:18px; margin-top:4px; line-height:1.5;"></ul>
              </div>
            </div>
          </div>
          <div class="modal-footer" style="display:flex; justify-content:space-between; align-items:center;">
            <button type="button" class="btn btn-secondary" id="cancel-tailor-modal">Close</button>
            <button type="button" class="btn btn-success" id="apply-tailor-modal-btn" style="display:none;">
              ✨ Apply Tailored Summary &amp; Skills to Resume
            </button>
          </div>
        </div>
      </div>
    `;

    bindAccordionHeaders();
    bindHeaderInputs();
    bindProfileActions();
    bindRoleTailorModal();

    renderEducationList();
    renderSkillsList();
    renderProjectsList();
    renderExperienceList();
    renderAchievementsList();
  }

  function bindAccordionHeaders() {
    document.querySelectorAll('.editor-accordion .acc-header').forEach((header) => {
      header.addEventListener('click', () => {
        const parent = header.closest('.editor-accordion');
        parent.classList.toggle('active');
      });
    });
  }

  const ROLE_STYLE_MAP = {
    'Software Development Engineer (SDE)': { template: 'technical', label: 'Technical & Engineering' },
    'Full Stack Web Developer': { template: 'modern', label: 'Modern Tech Pro' },
    'Frontend & UI/UX Developer': { template: 'modern', label: 'Modern Tech Pro' },
    'Backend & Cloud Systems': { template: 'technical', label: 'Technical & Engineering' },
    'Data Scientist & AI / ML': { template: 'minimal', label: 'Minimal ATS Clean' },
    'DevOps & SRE Engineer': { template: 'technical', label: 'Technical & Engineering' },
    'Cybersecurity Analyst': { template: 'technical', label: 'Technical & Engineering' },
    'Product Manager & Analyst': { template: 'executive', label: 'Executive Corporate' },
    'Academic & Research Scholar': { template: 'academic', label: 'Academic Clean' },
    'General Campus Placement': { template: 'modern', label: 'Modern Tech Pro' },
  };

  function bindHeaderInputs() {
    const titleInput = document.getElementById('ed-resume-title');
    const roleSelect = document.getElementById('ed-target-role-select');
    const roleCustomInput = document.getElementById('ed-target-role-custom');
    const stylePill = document.getElementById('ed-style-recommendation-pill');
    const applyStyleBtn = document.getElementById('ed-apply-recommended-style-btn');

    // Initial role select setup
    if (roleSelect && activeResume.targetRole) {
      if (ROLE_STYLE_MAP[activeResume.targetRole]) {
        roleSelect.value = activeResume.targetRole;
      } else {
        roleSelect.value = 'Custom';
        if (roleCustomInput) {
          roleCustomInput.classList.remove('hidden');
          roleCustomInput.value = activeResume.targetRole;
        }
      }
      updateRoleStylePill();
    }

    function updateRoleStylePill() {
      const selectedRole = roleSelect?.value;
      const mapping = ROLE_STYLE_MAP[selectedRole];
      if (stylePill) {
        if (mapping) {
          stylePill.textContent = `✨ Recommended: ${mapping.label}`;
          stylePill.style.display = 'inline-block';
        } else {
          stylePill.textContent = `✨ Style: Custom`;
        }
      }
    }

    titleInput?.addEventListener('input', (e) => {
      activeResume.title = e.target.value;
      notifyChange();
    });

    roleSelect?.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val === 'Custom') {
        roleCustomInput?.classList.remove('hidden');
        activeResume.targetRole = roleCustomInput?.value || 'Custom Role';
      } else {
        roleCustomInput?.classList.add('hidden');
        activeResume.targetRole = val;
      }
      updateRoleStylePill();
      notifyChange();
    });

    roleCustomInput?.addEventListener('input', (e) => {
      activeResume.targetRole = e.target.value;
      notifyChange();
    });

    applyStyleBtn?.addEventListener('click', () => {
      const selectedRole = roleSelect?.value;
      const mapping = ROLE_STYLE_MAP[selectedRole];
      if (mapping) {
        activeResume.templateId = mapping.template;
        const previewSelect = document.getElementById('preview-template-select');
        if (previewSelect) previewSelect.value = mapping.template;
        notifyChange();
        if (window.Toast) Toast.success(`Switched resume style to ${mapping.label}!`);
      }
    });

    document.querySelectorAll('.bind-input').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const path = e.target.dataset.path;
        if (path) {
          setDeepValue(activeResume, path, e.target.value);
          notifyChange();
        }
      });
    });

    document.getElementById('ed-save-btn')?.addEventListener('click', saveResumeData);
    
    document.getElementById('ed-view-rendered-btn')?.addEventListener('click', () => {
      if (!activeResume._id) {
        alert('Please save the resume first.');
        return;
      }
      const viewUrl = `/api/resumes/${activeResume._id}/view`;
      window.open(viewUrl, '_blank');
    });

    document.getElementById('ed-ai-summary-suggest-btn')?.addEventListener('click', () => {
      openRoleTailorModal();
    });

    document.getElementById('ed-quick-tailor-btn')?.addEventListener('click', () => {
      openRoleTailorModal();
    });
  }

  /**
   * Bind 1-Click Pull from Profile and Direct Upload to Profile
   */
  function bindProfileActions() {
    // 1. Pull / Import from Profile
    const importBtn = document.getElementById('ed-import-profile-btn');
    importBtn?.addEventListener('click', async () => {
      if (!confirm('Pull latest verified education, skills, and contact details from your Master Profile?')) {
        return;
      }

      importBtn.disabled = true;
      importBtn.textContent = 'Pulling...';

      try {
        const res = await ResumeApi.importFromProfile();
        if (res.success && res.data) {
          const profileData = res.data;

          // Merge profile personal info
          activeResume.personalInfo = {
            ...activeResume.personalInfo,
            fullName: profileData.personalInfo.fullName || activeResume.personalInfo.fullName,
            email: profileData.personalInfo.email || activeResume.personalInfo.email,
            phone: profileData.personalInfo.phone || activeResume.personalInfo.phone,
            location: profileData.personalInfo.location || activeResume.personalInfo.location,
            linkedin: profileData.personalInfo.linkedin || activeResume.personalInfo.linkedin,
            github: profileData.personalInfo.github || activeResume.personalInfo.github,
            summary: profileData.personalInfo.summary || activeResume.personalInfo.summary,
          };

          // Merge education
          if (Array.isArray(profileData.education) && profileData.education.length > 0) {
            activeResume.education = profileData.education;
          }

          // Merge skills
          if (Array.isArray(profileData.skillsCategorized) && profileData.skillsCategorized.length > 0) {
            activeResume.skillsCategorized = profileData.skillsCategorized;
          }

          // Re-render UI
          initEditor('studio-editor-container', activeResume, onGlobalUpdate);
          notifyChange();
          
          if (typeof window.toast === 'function') {
            toast('✓ Successfully pulled latest data from your Master Profile!', 'success');
          } else {
            alert('✓ Master Profile data pulled into resume editor!');
          }
        }
      } catch (err) {
        alert('Error pulling profile data: ' + err.message);
      } finally {
        importBtn.disabled = false;
        importBtn.textContent = '📥 Pull from Profile';
      }
    });

    // 2. Direct Upload & Set as Active Profile Resume
    const syncBtn = document.getElementById('ed-sync-profile-btn');
    syncBtn?.addEventListener('click', async () => {
      syncBtn.disabled = true;
      syncBtn.textContent = 'Setting profile default...';

      try {
        // Save latest state first
        await ResumeApi.updateResume(activeResume._id, activeResume);

        // Select this saved resume without copying its content over profile data.
        const res = await ResumeApi.setPrimary(activeResume._id);
        if (res.success) {
          const msg = 'Resume saved as your profile default for job applications.';
          
          if (typeof window.toast === 'function') {
            toast('✓ ' + msg, 'success');
          } else {
            alert(msg);
          }
        }
      } catch (err) {
        alert('Could not set profile default: ' + err.message);
      } finally {
        syncBtn.disabled = false;
        syncBtn.textContent = '✓ Set as Profile Default';
      }
    });
  }

  /**
   * AI Role Tailoring Modal logic
   */
  let lastTailorResult = null;

  function openRoleTailorModal() {
    const modal = document.getElementById('studio-tailor-modal');
    const input = document.getElementById('tailor-modal-role-input');
    if (input) input.value = activeResume.targetRole || 'Full Stack Developer';
    modal?.classList.remove('hidden');
    runRoleTailoring();
  }

  function bindRoleTailorModal() {
    const modal = document.getElementById('studio-tailor-modal');
    const closeBtn = document.getElementById('close-tailor-modal');
    const cancelBtn = document.getElementById('cancel-tailor-modal');
    const runBtn = document.getElementById('tailor-modal-run-btn');
    const applyBtn = document.getElementById('apply-tailor-modal-btn');
    const roleInput = document.getElementById('tailor-modal-role-input');

    closeBtn?.addEventListener('click', () => modal.classList.add('hidden'));
    cancelBtn?.addEventListener('click', () => modal.classList.add('hidden'));

    document.querySelectorAll('.btn-role-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (roleInput) {
          roleInput.value = chip.dataset.role;
          runRoleTailoring();
        }
      });
    });

    runBtn?.addEventListener('click', runRoleTailoring);

    applyBtn?.addEventListener('click', () => {
      if (!lastTailorResult) return;

      // 1. Update target role
      activeResume.targetRole = lastTailorResult.targetRole || activeResume.targetRole;
      const targetRoleInput = document.getElementById('ed-target-role');
      if (targetRoleInput) targetRoleInput.value = activeResume.targetRole;

      notifyChange();
      modal.classList.add('hidden');

      if (typeof window.toast === 'function') {
        toast(`Target role set to "${activeResume.targetRole}". Review the match suggestions and add only skills or experience you can substantiate.`, 'info');
      } else {
        alert(`Target role set to "${activeResume.targetRole}". Add only skills or experience you can substantiate.`);
      }
    });
  }

  async function runRoleTailoring() {
    const roleInput = document.getElementById('tailor-modal-role-input');
    const targetRole = (roleInput?.value || '').trim() || 'Software Engineer';
    const resultsArea = document.getElementById('tailor-modal-results-area');
    const applyBtn = document.getElementById('apply-tailor-modal-btn');
    const runBtn = document.getElementById('tailor-modal-run-btn');

    if (runBtn) { runBtn.disabled = true; runBtn.textContent = 'Analyzing...'; }

    try {
      const res = await ResumeApi.tailorForRole(activeResume._id || 'temp', { targetRole });
      if (res.success) {
        lastTailorResult = res;

        document.getElementById('tailor-res-title').textContent = `Target Role: ${res.targetRole}`;
        document.getElementById('tailor-res-score').textContent = `${res.matchScore}% Keyword Match`;
        document.getElementById('tailor-res-summary').textContent = res.tailoredSummary;

        const missingContainer = document.getElementById('tailor-res-missing-skills');
        if (missingContainer) {
          if (res.missingSkills && res.missingSkills.length > 0) {
            missingContainer.innerHTML = res.missingSkills.map(s => `
              <span style="background:#fee2e2; color:#991b1b; padding:2px 8px; border-radius:4px; font-size:12px; font-weight:600;">+ ${escapeHtml(s)}</span>
            `).join('');
          } else {
            missingContainer.innerHTML = `<span style="color:#059669; font-size:12px; font-weight:600;">✓ Excellent! All core skills already present.</span>`;
          }
        }

        const bulletsContainer = document.getElementById('tailor-res-bullets');
        if (bulletsContainer) {
          bulletsContainer.innerHTML = (res.recommendedBullets || []).map(b => `
            <li style="margin-bottom:6px;">${escapeHtml(b)}</li>
          `).join('');
        }

        resultsArea.style.display = 'block';
        applyBtn.style.display = 'inline-block';
      }
    } catch (err) {
      alert('Error tailoring role: ' + err.message);
    } finally {
      if (runBtn) { runBtn.disabled = false; runBtn.textContent = 'Analyze Role'; }
    }
  }

  /* ── 2. EDUCATION LIST ───────────────────────────────────────── */
  function renderEducationList() {
    const list = document.getElementById('ed-education-items');
    if (!list) return;
    const edu = activeResume.education || [];

    list.innerHTML = edu.map((e, idx) => `
      <div class="item-card" data-idx="${idx}">
        <div class="item-card-header">
          <strong>#${idx + 1} Institution</strong>
          <button type="button" class="btn-item-del" data-action="del-edu" data-idx="${idx}">✕</button>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">College / University Name</label>
            <input type="text" class="form-control ed-edu-field" data-idx="${idx}" data-key="institution" value="${escapeHtml(e.institution || '')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Degree</label>
            <input type="text" class="form-control ed-edu-field" data-idx="${idx}" data-key="degree" value="${escapeHtml(e.degree || 'Bachelor of Technology (B.Tech)')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Field of Study / Branch</label>
            <input type="text" class="form-control ed-edu-field" data-idx="${idx}" data-key="fieldOfStudy" value="${escapeHtml(e.fieldOfStudy || 'Computer Science and Engineering')}" />
          </div>
          <div class="form-group">
            <label class="form-label">CGPA / Percentage</label>
            <input type="text" class="form-control ed-edu-field" data-idx="${idx}" data-key="cgpa" value="${escapeHtml(e.cgpa || '')}" placeholder="8.5 / 10" />
          </div>
          <div class="form-group">
            <label class="form-label">Passing Year</label>
            <input type="text" class="form-control ed-edu-field" data-idx="${idx}" data-key="passingYear" value="${escapeHtml(e.passingYear || '2026')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Key Coursework</label>
            <input type="text" class="form-control ed-edu-field" data-idx="${idx}" data-key="coursework" value="${escapeHtml(e.coursework || '')}" placeholder="DSA, DBMS, OS, Computer Networks" />
          </div>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.ed-edu-field').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.idx);
        const key = e.target.dataset.key;
        activeResume.education[idx][key] = e.target.value;
        notifyChange();
      });
    });

    list.querySelectorAll('[data-action="del-edu"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        activeResume.education.splice(idx, 1);
        renderEducationList();
        notifyChange();
      });
    });

    const addEduBtn = document.getElementById('ed-add-edu-btn');
    if (addEduBtn) {
      addEduBtn.onclick = () => {
        activeResume.education = activeResume.education || [];
        activeResume.education.push({ institution: '', degree: 'B.Tech', fieldOfStudy: 'Computer Science', cgpa: '', passingYear: '2026', coursework: '' });
        renderEducationList();
        notifyChange();
      };
    }
  }

  /* ── 3. SKILLS LIST ─────────────────────────────────────────── */
  function renderSkillsList() {
    const list = document.getElementById('ed-skills-items');
    if (!list) return;
    const skills = activeResume.skillsCategorized || [];

    list.innerHTML = skills.map((sc, catIdx) => `
      <div class="item-card" data-cat-idx="${catIdx}">
        <div class="item-card-header">
          <input type="text" class="form-control ed-skill-cat-title" data-cat-idx="${catIdx}" value="${escapeHtml(sc.category || 'Category')}" style="width:240px; font-weight:700;" />
          <button type="button" class="btn-item-del" data-action="del-skill-cat" data-cat-idx="${catIdx}">✕</button>
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label" style="font-size:12px; color:var(--gray-600);">Skills (Comma separated):</label>
          <input type="text" class="form-control ed-skill-tags-input" data-cat-idx="${catIdx}" value="${escapeHtml((sc.skills || []).join(', '))}" placeholder="e.g. React.js, Node.js, Python, MongoDB" />
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.ed-skill-cat-title').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const cIdx = Number(e.target.dataset.catIdx);
        activeResume.skillsCategorized[cIdx].category = e.target.value;
        notifyChange();
      });
    });

    list.querySelectorAll('.ed-skill-tags-input').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const cIdx = Number(e.target.dataset.catIdx);
        const raw = e.target.value;
        activeResume.skillsCategorized[cIdx].skills = raw.split(',').map((s) => s.trim()).filter(Boolean);
        notifyChange();
      });
    });

    list.querySelectorAll('[data-action="del-skill-cat"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cIdx = Number(btn.dataset.catIdx);
        activeResume.skillsCategorized.splice(cIdx, 1);
        renderSkillsList();
        notifyChange();
      });
    });

    const addSkillCatBtn = document.getElementById('ed-add-skill-cat-btn');
    if (addSkillCatBtn) {
      addSkillCatBtn.onclick = () => {
        activeResume.skillsCategorized = activeResume.skillsCategorized || [];
        activeResume.skillsCategorized.push({ category: 'New Skill Category', skills: [] });
        renderSkillsList();
        notifyChange();
      };
    }
  }

  /* ── 4. PROJECTS LIST ───────────────────────────────────────── */
  function renderProjectsList() {
    const list = document.getElementById('ed-projects-items');
    if (!list) return;
    const projs = activeResume.projects || [];

    list.innerHTML = projs.map((p, idx) => `
      <div class="item-card" data-idx="${idx}">
        <div class="item-card-header">
          <strong>#${idx + 1} Project: ${escapeHtml(p.title || 'Untitled')}</strong>
          <button type="button" class="btn-item-del" data-action="del-proj" data-idx="${idx}">✕</button>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Project Title</label>
            <input type="text" class="form-control ed-proj-field" data-idx="${idx}" data-key="title" value="${escapeHtml(p.title || '')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Your Role</label>
            <input type="text" class="form-control ed-proj-field" data-idx="${idx}" data-key="role" value="${escapeHtml(p.role || 'Full Stack Developer')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Tech Stack (comma-separated)</label>
            <input type="text" class="form-control ed-proj-tech" data-idx="${idx}" value="${escapeHtml((p.techStack || []).join(', '))}" placeholder="React, Node.js, MongoDB" />
          </div>
          <div class="form-group">
            <label class="form-label">GitHub / Live URL</label>
            <input type="url" class="form-control ed-proj-field" data-idx="${idx}" data-key="githubUrl" value="${escapeHtml(p.githubUrl || '')}" placeholder="https://github.com/..." />
          </div>
        </div>
        <div class="form-group" style="margin-top:8px;">
          <label class="form-label">Brief Description</label>
          <input type="text" class="form-control ed-proj-field" data-idx="${idx}" data-key="description" value="${escapeHtml(p.description || '')}" placeholder="Overview of purpose and architecture..." />
        </div>
        
        <!-- Bullets with AI Enhancer -->
        <div class="form-group" style="margin-top:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <label class="form-label" style="margin-bottom:0;">Action Bullets (STAR Format):</label>
            <button type="button" class="btn-text-ai ed-ai-bullet-btn" data-proj-idx="${idx}">✨ AI Bullet Enhancer</button>
          </div>
          <div class="bullets-input-list">
            ${(p.bullets || ['']).map((b, bIdx) => `
              <div class="bullet-row">
                <span class="bullet-dot">•</span>
                <input type="text" class="form-control ed-proj-bullet" data-proj-idx="${idx}" data-bullet-idx="${bIdx}" value="${escapeHtml(b)}" placeholder="Architected feature that improved performance..." />
                <button type="button" class="btn-bullet-del" data-action="del-bullet" data-proj-idx="${idx}" data-bullet-idx="${bIdx}">✕</button>
              </div>
            `).join('')}
          </div>
          <button type="button" class="btn btn-xs btn-outline" data-action="add-bullet" data-idx="${idx}" style="margin-top:6px;">+ Add Bullet</button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.ed-proj-field').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.idx);
        const key = e.target.dataset.key;
        activeResume.projects[idx][key] = e.target.value;
        notifyChange();
      });
    });

    list.querySelectorAll('.ed-proj-tech').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.idx);
        activeResume.projects[idx].techStack = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
        notifyChange();
      });
    });

    list.querySelectorAll('.ed-proj-bullet').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const pIdx = Number(e.target.dataset.projIdx);
        const bIdx = Number(e.target.dataset.bulletIdx);
        activeResume.projects[pIdx].bullets[bIdx] = e.target.value;
        notifyChange();
      });
    });

    list.querySelectorAll('.ed-ai-bullet-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pIdx = Number(btn.dataset.projIdx);
        const proj = activeResume.projects[pIdx];
        const text = (proj.bullets || []).join('. ') || proj.description || proj.title;
        if (window.BulletEnhancer) {
          BulletEnhancer.open(text, { role: proj.role, techStack: proj.techStack, projectTitle: proj.title }, (approved) => {
            activeResume.projects[pIdx].bullets = [approved];
            renderProjectsList();
            notifyChange();
          });
        }
      });
    });

    list.querySelectorAll('[data-action="add-bullet"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        activeResume.projects[idx].bullets = activeResume.projects[idx].bullets || [];
        activeResume.projects[idx].bullets.push('');
        renderProjectsList();
        notifyChange();
      });
    });

    list.querySelectorAll('[data-action="del-bullet"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pIdx = Number(btn.dataset.projIdx);
        const bIdx = Number(btn.dataset.bulletIdx);
        activeResume.projects[pIdx].bullets.splice(bIdx, 1);
        renderProjectsList();
        notifyChange();
      });
    });

    list.querySelectorAll('[data-action="del-proj"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        activeResume.projects.splice(idx, 1);
        renderProjectsList();
        notifyChange();
      });
    });

    const addProjBtn = document.getElementById('ed-add-project-btn');
    if (addProjBtn) {
      addProjBtn.onclick = () => {
        activeResume.projects = activeResume.projects || [];
        activeResume.projects.push({ title: '', role: 'Developer', techStack: [], description: '', bullets: [''], githubUrl: '', liveUrl: '' });
        renderProjectsList();
        notifyChange();
      };
    }
  }

  /* ── 5. EXPERIENCE LIST ─────────────────────────────────────── */
  function renderExperienceList() {
    const list = document.getElementById('ed-experience-items');
    if (!list) return;
    const exp = activeResume.experience || [];

    list.innerHTML = exp.map((x, idx) => `
      <div class="item-card" data-idx="${idx}">
        <div class="item-card-header">
          <strong>#${idx + 1} Experience: ${escapeHtml(x.company || 'Company')}</strong>
          <button type="button" class="btn-item-del" data-action="del-exp" data-idx="${idx}">✕</button>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Company / Organization Name</label>
            <input type="text" class="form-control ed-exp-field" data-idx="${idx}" data-key="company" value="${escapeHtml(x.company || '')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Role / Job Title</label>
            <input type="text" class="form-control ed-exp-field" data-idx="${idx}" data-key="role" value="${escapeHtml(x.role || 'Software Engineering Intern')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Location</label>
            <input type="text" class="form-control ed-exp-field" data-idx="${idx}" data-key="location" value="${escapeHtml(x.location || '')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Duration</label>
            <input type="text" class="form-control ed-exp-field" data-idx="${idx}" data-key="startDate" value="${escapeHtml(x.startDate || '')}" placeholder="May 2025 – Aug 2025" />
          </div>
        </div>

        <div class="form-group" style="margin-top:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <label class="form-label" style="margin-bottom:0;">Responsibilities &amp; Achievements:</label>
            <button type="button" class="btn-text-ai ed-ai-exp-bullet-btn" data-exp-idx="${idx}">✨ AI Bullet Enhancer</button>
          </div>
          <div class="bullets-input-list">
            ${(x.bullets || ['']).map((b, bIdx) => `
              <div class="bullet-row">
                <span class="bullet-dot">•</span>
                <input type="text" class="form-control ed-exp-bullet" data-exp-idx="${idx}" data-bullet-idx="${bIdx}" value="${escapeHtml(b)}" placeholder="Spearheaded development of core features..." />
                <button type="button" class="btn-bullet-del" data-action="del-exp-bullet" data-exp-idx="${idx}" data-bullet-idx="${bIdx}">✕</button>
              </div>
            `).join('')}
          </div>
          <button type="button" class="btn btn-xs btn-outline" data-action="add-exp-bullet" data-idx="${idx}" style="margin-top:6px;">+ Add Bullet</button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.ed-exp-field').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.idx);
        const key = e.target.dataset.key;
        activeResume.experience[idx][key] = e.target.value;
        notifyChange();
      });
    });

    list.querySelectorAll('.ed-exp-bullet').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const expIdx = Number(e.target.dataset.expIdx);
        const bIdx = Number(e.target.dataset.bulletIdx);
        activeResume.experience[expIdx].bullets[bIdx] = e.target.value;
        notifyChange();
      });
    });

    list.querySelectorAll('.ed-ai-exp-bullet-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expIdx = Number(btn.dataset.expIdx);
        const ex = activeResume.experience[expIdx];
        const text = (ex.bullets || []).join('. ') || ex.role;
        if (window.BulletEnhancer) {
          BulletEnhancer.open(text, { role: ex.role }, (approved) => {
            activeResume.experience[expIdx].bullets = [approved];
            renderExperienceList();
            notifyChange();
          });
        }
      });
    });

    list.querySelectorAll('[data-action="add-exp-bullet"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        activeResume.experience[idx].bullets = activeResume.experience[idx].bullets || [];
        activeResume.experience[idx].bullets.push('');
        renderExperienceList();
        notifyChange();
      });
    });

    list.querySelectorAll('[data-action="del-exp-bullet"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expIdx = Number(btn.dataset.expIdx);
        const bIdx = Number(btn.dataset.bulletIdx);
        activeResume.experience[expIdx].bullets.splice(bIdx, 1);
        renderExperienceList();
        notifyChange();
      });
    });

    list.querySelectorAll('[data-action="del-exp"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        activeResume.experience.splice(idx, 1);
        renderExperienceList();
        notifyChange();
      });
    });

    const addExpBtn = document.getElementById('ed-add-exp-btn');
    if (addExpBtn) {
      addExpBtn.onclick = () => {
        activeResume.experience = activeResume.experience || [];
        activeResume.experience.push({ company: '', role: 'Intern', location: '', startDate: '', endDate: '', bullets: [''] });
        renderExperienceList();
        notifyChange();
      };
    }
  }

  /* ── 6. ACHIEVEMENTS LIST ───────────────────────────────────── */
  function renderAchievementsList() {
    const list = document.getElementById('ed-achievements-items');
    if (!list) return;
    const ach = activeResume.achievements || [];

    list.innerHTML = ach.map((a, idx) => `
      <div class="item-card" data-idx="${idx}">
        <div class="item-card-header">
          <strong>#${idx + 1} Achievement</strong>
          <button type="button" class="btn-item-del" data-action="del-ach" data-idx="${idx}">✕</button>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Award / Title</label>
            <input type="text" class="form-control ed-ach-field" data-idx="${idx}" data-key="title" value="${escapeHtml(a.title || '')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Issuing Organization / Event</label>
            <input type="text" class="form-control ed-ach-field" data-idx="${idx}" data-key="organization" value="${escapeHtml(a.organization || '')}" />
          </div>
        </div>
        <div class="form-group" style="margin-top:6px;">
          <label class="form-label">Description / Rank</label>
          <input type="text" class="form-control ed-ach-field" data-idx="${idx}" data-key="description" value="${escapeHtml(a.description || '')}" placeholder="Secured 1st place among 150+ teams..." />
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.ed-ach-field').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.idx);
        const key = e.target.dataset.key;
        activeResume.achievements[idx][key] = e.target.value;
        notifyChange();
      });
    });

    list.querySelectorAll('[data-action="del-ach"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        activeResume.achievements.splice(idx, 1);
        renderAchievementsList();
        notifyChange();
      });
    });

    const addAchBtn = document.getElementById('ed-add-ach-btn');
    if (addAchBtn) {
      addAchBtn.onclick = () => {
        activeResume.achievements = activeResume.achievements || [];
        activeResume.achievements.push({ title: '', organization: '', date: '2025', description: '' });
        renderAchievementsList();
        notifyChange();
      };
    }
  }

  function notifyChange() {
    if (window.ResumePreview) {
      ResumePreview.update(activeResume);
    }
    if (window.HealthAnalyzer) {
      const health = HealthAnalyzer.analyze(activeResume);
      const widgetWrap = document.getElementById('studio-health-widget-wrap');
      if (widgetWrap) widgetWrap.innerHTML = HealthAnalyzer.renderWidget(health);
    }
    if (typeof onGlobalUpdate === 'function') {
      onGlobalUpdate(activeResume);
    }
  }

  function updateField(field, value) {
    if (activeResume) {
      activeResume[field] = value;
      notifyChange();
    }
  }

  async function saveResumeData() {
    const saveBtn = document.getElementById('ed-save-btn');
    if (saveBtn) {
      saveBtn.textContent = 'Saving...';
      saveBtn.disabled = true;
    }

    try {
      const res = await ResumeApi.updateResume(activeResume._id, activeResume);
      if (res.success) {
        activeResume = res.data;
        if (typeof window.toast === 'function') {
          toast('✓ Resume saved & health evaluated successfully!', 'success');
        } else {
          alert('✓ Resume saved successfully!');
        }
      }
    } catch (err) {
      alert('Error saving resume: ' + err.message);
    } finally {
      if (saveBtn) {
        saveBtn.textContent = '💾 Save';
        saveBtn.disabled = false;
      }
    }
  }

  function setDeepValue(obj, path, value) {
    const parts = path.split('.');
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      if (!cur[parts[i]]) cur[parts[i]] = {};
      cur = cur[parts[i]];
    }
    cur[parts[parts.length - 1]] = value;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.ResumeEditor = {
    init: initEditor,
    updateField,
    getData: () => activeResume,
    save: saveResumeData,
    openRoleTailor: openRoleTailorModal,
  };
})();
