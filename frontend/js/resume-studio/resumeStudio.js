/**
 * Placeonix Resume Studio — Main Application Controller
 */
(function () {
  let allResumes = [];
  let activeResume = null;
  let activeSubTab = 'editor'; // 'editor' | 'optimizer'
  let studioRoot = null;

  async function initStudio(rootElementId) {
    const root = document.getElementById(rootElementId);
    if (!root) return;
    studioRoot = root;

    await loadResumesGallery(root);
  }

  async function loadResumesGallery(root) {
    root.innerHTML = `
      <div class="resume-studio-hub">
        <!-- Hero Header -->
        <div class="studio-hero-card">
          <div class="studio-hero-content">
            <span class="studio-kicker">✨ AI Career Resume Studio</span>
            <h2 class="studio-headline">Build Once. Match Smarter. Get Placed.</h2>
            <p class="studio-sub">Create role-specific, ATS-optimized resumes on top of your verified Placeonix Master Profile. Connect directly with hiring requirements.</p>
          </div>
          <div class="studio-hero-actions" style="display:flex; gap:10px; flex-wrap:wrap;">
        <button type="button" class="btn btn-outline" id="btn-hero-import-profile" style="background:rgba(255,255,255,0.18); border:1px solid rgba(255,255,255,0.4); color:#ffffff; font-weight:700; backdrop-filter:blur(4px);">
              📥 Make an editable copy of my profile resume
            </button>
            <button type="button" class="btn btn-primary" id="btn-create-resume-modal" style="background:#ffffff; color:#1e1b4b; font-weight:800; border:none; box-shadow:0 4px 14px rgba(0,0,0,0.15);">
              + Create New Resume
            </button>
          </div>
        </div>

        <!-- My Resumes Section -->
        <div class="studio-resumes-header">
          <div>
            <h3 class="studio-section-title">My Resumes</h3>
            <p class="studio-section-sub">Manage and customize tailored resumes for different placement roles.</p>
          </div>
        </div>

        <div id="studio-resumes-grid" class="studio-resumes-grid">
          <div class="loading-state"><div class="spinner"></div><span>Loading your resumes...</span></div>
        </div>
      </div>

      <!-- Create Resume Modal -->
      <div id="create-resume-modal" class="modal-backdrop hidden">
        <div class="modal-dialog">
          <div class="modal-header">
            <h3>Create New Resume</h3>
            <button class="modal-close-btn" id="close-create-modal">&times;</button>
          </div>
          <div class="modal-body">
            <div class="creation-choice-grid">
              <div class="creation-card selected" id="choice-from-profile">
                <span class="creation-card-icon">🌟</span>
                <h4>Build from Profile (Recommended)</h4>
                <p>Auto-populate instantly using your verified Placeonix Master Profile data (academics, skills, verified projects).</p>
              </div>
              <div class="creation-card" id="choice-scratch">
                <span class="creation-card-icon">📝</span>
                <h4>Start from Scratch</h4>
                <p>Begin with a clean template structure and enter your details manually.</p>
              </div>
            </div>

            <div class="form-grid-2" style="margin-top:16px;">
              <div class="form-group">
                <label class="form-label">Resume Title</label>
                <input type="text" id="modal-resume-title" class="form-control" placeholder="e.g. Software Engineer Resume" value="Software Engineer Resume" />
              </div>
              <div class="form-group">
                <label class="form-label">Target Role</label>
                <input type="text" id="modal-target-role" class="form-control" placeholder="e.g. Full Stack Developer" value="Full Stack Developer" />
              </div>
            </div>

            <div class="form-group" style="margin-top:12px;">
              <label class="form-label">Choose Initial Style Template</label>
              <div class="modal-template-grid" id="modal-template-picker">
                ${TemplateManager.getAllTemplates().map((t, idx) => `
                  <div class="tpl-pick-card ${idx === 0 ? 'selected' : ''}" data-tpl-id="${t.id}">
                    <div class="tpl-pick-header">
                      <strong>${t.name}</strong>
                      <span class="tpl-badge">${t.badge}</span>
                    </div>
                    <p class="tpl-pick-desc">${t.description}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="cancel-create-modal">Cancel</button>
            <button type="button" class="btn btn-primary" id="confirm-create-resume-btn">🚀 Open in Resume Studio</button>
          </div>
        </div>
      </div>
    `;

    bindGalleryEvents(root);
    await fetchAndRenderResumes();
  }

  function bindGalleryEvents(root) {
    const modal = document.getElementById('create-resume-modal');
    const openBtn = document.getElementById('btn-create-resume-modal');
    const closeBtn = document.getElementById('close-create-modal');
    const cancelBtn = document.getElementById('cancel-create-modal');
    const confirmBtn = document.getElementById('confirm-create-resume-btn');
    const heroImportBtn = document.getElementById('btn-hero-import-profile');

    let buildFromProfile = true;
    let selectedTemplate = 'modern';

    openBtn?.addEventListener('click', () => modal.classList.remove('hidden'));
    closeBtn?.addEventListener('click', () => modal.classList.add('hidden'));
    cancelBtn?.addEventListener('click', () => modal.classList.add('hidden'));

    // Open a safe studio copy while preserving the uploaded/profile original.
    heroImportBtn?.addEventListener('click', async () => {
      heroImportBtn.disabled = true;
      heroImportBtn.textContent = 'Preparing a copy…';
      try {
        const resume = await createProfileResumeCopy();
        if (resume) openStudioWorkspace(root, resume);
      } catch (err) {
        alert('Could not create a resume copy: ' + err.message);
      } finally {
        heroImportBtn.disabled = false;
        heroImportBtn.textContent = '📥 Make an editable copy of my profile resume';
      }
    });

    const choiceProfile = document.getElementById('choice-from-profile');
    const choiceScratch = document.getElementById('choice-scratch');

    choiceProfile?.addEventListener('click', () => {
      choiceProfile.classList.add('selected');
      choiceScratch.classList.remove('selected');
      buildFromProfile = true;
    });

    choiceScratch?.addEventListener('click', () => {
      choiceScratch.classList.add('selected');
      choiceProfile.classList.remove('selected');
      buildFromProfile = false;
    });

    document.querySelectorAll('.tpl-pick-card').forEach((card) => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.tpl-pick-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedTemplate = card.dataset.tplId;
      });
    });

    confirmBtn?.addEventListener('click', async () => {
      const title = document.getElementById('modal-resume-title').value.trim() || 'General Resume';
      const targetRole = document.getElementById('modal-target-role').value.trim() || 'Software Engineer';

      confirmBtn.textContent = 'Creating...';
      confirmBtn.disabled = true;

      try {
        const res = await ResumeApi.createResume({
          title,
          targetRole,
          templateId: selectedTemplate,
          fromProfile: buildFromProfile,
        });

        modal.classList.add('hidden');
        if (res.success && res.data) {
          openStudioWorkspace(root, res.data);
        }
      } catch (err) {
        alert('Could not create resume: ' + err.message);
      } finally {
        confirmBtn.textContent = '🚀 Open in Resume Studio';
        confirmBtn.disabled = false;
      }
    });
  }

  async function fetchAndRenderResumes() {
    const grid = document.getElementById('studio-resumes-grid');
    if (!grid) return;

    try {
      const res = await ResumeApi.getAllResumes();
      allResumes = res.data || [];

      if (allResumes.length === 0) {
        grid.innerHTML = `
          <div class="studio-empty-profile-card" style="background:#ffffff; border:2px solid #bfdbfe; border-radius:18px; padding:32px 28px; max-width:680px; margin:20px auto; box-shadow:0 10px 30px -5px rgba(37,99,235,0.1); text-align:center;">
            <div style="font-size:42px; margin-bottom:12px;">📄</div>
            <h4 style="font-size:18px; font-weight:800; color:#0f172a; margin-bottom:8px;">Open Your Profile Resume in Studio</h4>
            <p style="font-size:14px; color:#475569; max-width:480px; margin:0 auto 20px auto; line-height:1.5;">
              We detected your verified student profile and academic details. Load your resume directly into the studio to tailor it for specific job titles with AI assistance!
            </p>
            <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="btn-empty-import-profile" style="background:linear-gradient(135deg, #2563eb, #4f46e5); font-weight:700; padding:10px 22px; box-shadow:0 4px 14px rgba(37,99,235,0.25);">
                ✨ Create a resume from my profile
              </button>
              <button type="button" class="btn btn-outline" id="btn-empty-create" style="padding:10px 18px;">
                + Build from Scratch
              </button>
            </div>
          </div>
        `;

        const root = document.querySelector('.resume-studio-hub')?.parentElement;
        
        document.getElementById('btn-empty-import-profile')?.addEventListener('click', async () => {
          const btn = document.getElementById('btn-empty-import-profile');
          btn.disabled = true;
          btn.textContent = 'Creating…';
          try {
            const resume = await createProfileResumeCopy();
            if (resume && root) openStudioWorkspace(root, resume);
          } catch (err) {
            alert('Could not create a resume from your profile: ' + err.message);
            btn.disabled = false;
            btn.textContent = '✨ Open Profile Resume in Studio';
          }
        });

        document.getElementById('btn-empty-create')?.addEventListener('click', () => {
          document.getElementById('create-resume-modal')?.classList.remove('hidden');
        });
        return;
      }

      grid.innerHTML = allResumes.map((r) => {
        const tpl = TemplateManager.getTemplate(r.templateId);
        const health = r.healthScore || { overall: 0 };
        const updatedStr = r.updatedAt ? new Date(r.updatedAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recently';
        const isUploaded = r.sourceType === 'uploaded';
        const previewUrl = isUploaded ? r.fileUrl : `/api/resumes/${r._id}/view`;

        return `
          <div class="resume-card ${r.isPrimary ? 'primary-active-card' : ''}" data-resume-id="${r._id}">
            <!-- Header Badges -->
            <div class="rc-header">
              <div class="rc-badges-wrap">
                <span class="rc-template-badge">${isUploaded ? '📎 Uploaded Original' : escapeHtml(tpl.name)}</span>
                ${r.isPrimary ? `<span class="rc-primary-badge">⭐ Active Profile Resume</span>` : ''}
              </div>
              <span class="rc-updated">Updated ${updatedStr}</span>
            </div>

            <!-- Body Details -->
            <div class="rc-body">
              <h4 class="rc-title" title="${escapeHtml(r.title)}">${escapeHtml(r.title)}</h4>
              <div class="rc-role-tag">
                <span class="rc-role-icon">${isUploaded ? '📄' : '🎯'}</span>
                <span class="rc-role-text">${isUploaded ? escapeHtml(r.originalFileName || r.title) : escapeHtml(r.targetRole || 'General Role')}</span>
              </div>

              ${isUploaded ? `
                <div class="rc-upload-notice">
                  <span>ℹ️ Original uploaded file. Create an editable copy to optimize for placement roles.</span>
                </div>
              ` : `
                <div class="rc-health-container">
                  <div class="rc-health-header">
                    <span class="rc-health-title">ATS Health Score</span>
                    <span class="rc-health-score ${health.overall >= 80 ? 'score-high' : health.overall >= 60 ? 'score-med' : 'score-low'}">${health.overall || 0}/100</span>
                  </div>
                  <div class="rc-health-track">
                    <div class="rc-health-fill ${health.overall >= 80 ? 'fill-high' : health.overall >= 60 ? 'fill-med' : 'fill-low'}" style="width:${health.overall || 0}%;"></div>
                  </div>
                </div>
              `}
            </div>

            <!-- Actions -->
            <div class="rc-actions-wrapper">
              <!-- Main Action Row -->
              <div class="rc-primary-actions">
                <button type="button" class="btn btn-primary rc-btn-edit" data-id="${r._id}">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
                  <span>${isUploaded ? 'Create Editable Copy' : 'Edit Resume'}</span>
                </button>
                <a href="${escapeHtml(previewUrl || '#')}" target="_blank" rel="noopener" class="btn btn-secondary rc-btn-preview" title="${isUploaded ? 'Open original file' : 'Preview & Print'}">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  <span>Preview</span>
                </a>
              </div>

              <!-- Secondary Utility Actions Row -->
              <div class="rc-secondary-actions">
                ${!r.isPrimary ? `
                  <button type="button" class="rc-util-btn rc-btn-sync" data-id="${r._id}" title="Set as default resume on your profile">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    <span>Set as Default</span>
                  </button>
                ` : `
                  <span class="rc-default-active-tag">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>Default Resume</span>
                  </span>
                `}

                <div class="rc-secondary-right">
                  ${!isUploaded ? `
                    <button type="button" class="rc-util-btn rc-btn-clone" data-id="${r._id}" title="Duplicate this resume">
                      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                      <span>Duplicate</span>
                    </button>
                  ` : ''}
                  <button type="button" class="rc-util-btn rc-util-danger rc-btn-del" data-id="${r._id}" title="Delete resume">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');

      // Bind card actions
      const root = document.querySelector('.resume-studio-hub')?.parentElement;
      grid.querySelectorAll('.rc-btn-edit').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const rId = btn.dataset.id;
          const found = allResumes.find(x => x._id === rId);
          if (!found || !root) return;
          if (found.sourceType === 'uploaded') {
            btn.disabled = true;
            try {
              const response = await ResumeApi.createEditableCopy(found._id, `${found.title || 'Uploaded Resume'} — Editable Copy`, found.targetRole);
              if (response.data) openStudioWorkspace(root, response.data);
            } catch (err) {
              alert('Could not create an editable copy: ' + err.message);
              btn.disabled = false;
            }
          } else {
            openStudioWorkspace(root, found);
          }
        });
      });

      grid.querySelectorAll('.rc-btn-sync').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const rId = btn.dataset.id;
          btn.disabled = true;
          btn.innerHTML = `<span>Updating...</span>`;
          try {
            const res = await ResumeApi.setPrimary(rId);
            if (res.success) {
              if (typeof window.toast === 'function') {
                toast('Profile resume updated. New applications will use it by default.', 'success');
              } else {
                alert('Profile resume updated. New applications will use it by default.');
              }
              await fetchAndRenderResumes();
            }
          } catch (err) {
            alert('Failed to set as default: ' + err.message);
            btn.disabled = false;
            btn.innerHTML = `<span>Set as Default</span>`;
          }
        });
      });

      grid.querySelectorAll('.rc-btn-clone').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const rId = btn.dataset.id;
          const newTitle = prompt('Enter a title for the duplicated resume:', 'Tailored Resume');
          if (newTitle) {
            try {
              const res = await ResumeApi.duplicateResume(rId, newTitle);
              if (res.success) {
                await fetchAndRenderResumes();
              }
            } catch (err) {
              alert('Failed to duplicate: ' + err.message);
            }
          }
        });
      });

      grid.querySelectorAll('.rc-btn-del').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const rId = btn.dataset.id;
          if (confirm('Are you sure you want to delete this resume?')) {
            try {
              await ResumeApi.deleteResume(rId);
              await fetchAndRenderResumes();
            } catch (err) {
              alert('Failed to delete: ' + err.message);
            }
          }
        });
      });

    } catch (err) {
      grid.innerHTML = `<div class="error-state">Failed to load resumes: ${escapeHtml(err.message)}</div>`;
    }
  }

  async function createProfileResumeCopy() {
    const result = await ResumeApi.getAllResumes();
    const resumes = result.data || [];
    const profileResume = resumes.find((resume) => resume.isPrimary)
      || resumes.find((resume) => resume.sourceType === 'uploaded');

    if (profileResume?.sourceType === 'uploaded') {
      const copy = await ResumeApi.createEditableCopy(
        profileResume._id,
        `${profileResume.title || 'Uploaded Resume'} — Studio Copy`,
        profileResume.targetRole || 'General Resume'
      );
      return copy.data;
    }
    if (profileResume) {
      const copy = await ResumeApi.duplicateResume(
        profileResume._id,
        `${profileResume.title || 'Resume'} — Tailored Copy`,
        profileResume.targetRole || 'General Resume'
      );
      return copy.data;
    }

    const created = await ResumeApi.createResume({
      title: 'Profile Resume — Working Copy',
      targetRole: 'General Resume',
      templateId: 'modern',
      fromProfile: true,
    });
    return created.data;
  }

  function openStudioWorkspace(root, resume) {
    activeResume = resume;
    activeSubTab = 'editor';

    root.innerHTML = `
      <div class="studio-workspace">
        <!-- Top Nav Bar -->
        <div class="workspace-top-bar">
          <div class="ws-top-left">
            <button type="button" class="btn btn-sm btn-secondary" id="ws-back-btn">
              ← Back to My Resumes
            </button>
            <div class="ws-resume-meta">
              <span class="ws-resume-title">${escapeHtml(activeResume.title)}</span>
              <span class="ws-resume-role">(${escapeHtml(activeResume.targetRole)})</span>
            </div>
          </div>

          <!-- Sub Tabs -->
          <div class="ws-subtabs">
            <button type="button" class="ws-subtab-btn active" data-subtab="editor" id="tab-btn-editor">
              ✏️ Section Editor
            </button>
            <button type="button" class="ws-subtab-btn" data-subtab="optimizer" id="tab-btn-optimizer">
              🎯 Job &amp; Role Optimizer
            </button>
          </div>
        </div>

        <!-- Main Studio Workspace Grid -->
        <div class="workspace-layout">
          <!-- Left Column: Controls / Subtab Views -->
          <div class="workspace-left-col">
            <!-- View 1: Editor Form -->
            <div id="studio-editor-container" class="studio-subtab-view"></div>

            <!-- View 2: Job Optimizer -->
            <div id="studio-optimizer-container" class="studio-subtab-view hidden"></div>
          </div>

          <!-- Right Column: Interactive Live Preview & Health Score -->
          <div class="workspace-right-col">
            <!-- Health Score Widget -->
            <div id="studio-health-widget-wrap" class="studio-health-widget-wrap"></div>

            <!-- Live Printable Resume Preview Sheet -->
            <div id="studio-preview-render-target"></div>
          </div>
        </div>
      </div>
    `;

    // Bind Workspace events
    document.getElementById('ws-back-btn')?.addEventListener('click', () => {
      loadResumesGallery(root);
    });

    const tabEditor = document.getElementById('tab-btn-editor');
    const tabOpt = document.getElementById('tab-btn-optimizer');
    const viewEditor = document.getElementById('studio-editor-container');
    const viewOpt = document.getElementById('studio-optimizer-container');

    tabEditor?.addEventListener('click', () => {
      tabEditor.classList.add('active');
      tabOpt.classList.remove('active');
      viewEditor.classList.remove('hidden');
      viewOpt.classList.add('hidden');
      activeSubTab = 'editor';
    });

    tabOpt?.addEventListener('click', () => {
      tabOpt.classList.add('active');
      tabEditor.classList.remove('active');
      viewOpt.classList.remove('hidden');
      viewEditor.classList.add('hidden');
      activeSubTab = 'optimizer';
      JobOptimizer.init(activeResume._id, 'studio-optimizer-container');
    });

    // Initialize sub-controllers
    ResumeEditor.init('studio-editor-container', activeResume, (updatedData) => {
      activeResume = updatedData;
      ResumePreview.update(updatedData);
      if (window.HealthAnalyzer) {
        const health = HealthAnalyzer.analyze(activeResume);
        const widgetWrap = document.getElementById('studio-health-widget-wrap');
        if (widgetWrap) widgetWrap.innerHTML = HealthAnalyzer.renderWidget(health);
      }
    });

    ResumePreview.init('studio-preview-render-target', activeResume);

    if (window.HealthAnalyzer) {
      const health = HealthAnalyzer.analyze(activeResume);
      const widgetWrap = document.getElementById('studio-health-widget-wrap');
      if (widgetWrap) widgetWrap.innerHTML = HealthAnalyzer.renderWidget(health);
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.ResumeStudio = {
    init: initStudio,
    openResumeCopy: (resume) => {
      if (!studioRoot || !resume) return false;
      openStudioWorkspace(studioRoot, resume);
      return true;
    },
  };
})();
