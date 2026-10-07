/**
 * Placeonix Resume Studio — Main Application Controller
 */
(function () {
  let allResumes = [];
  let activeResume = null;
  let activeSubTab = 'editor'; // 'editor' | 'optimizer'

  async function initStudio(rootElementId) {
    const root = document.getElementById(rootElementId);
    if (!root) return;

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
              📥 Open Profile Resume in Studio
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

    // 1-Click Hero Import from Profile Resume
    heroImportBtn?.addEventListener('click', async () => {
      heroImportBtn.disabled = true;
      heroImportBtn.textContent = 'Importing from Profile...';
      try {
        const res = await ResumeApi.createResume({
          title: 'Profile Master Resume',
          targetRole: 'Software Development Engineer',
          templateId: 'modern',
          fromProfile: true,
        });
        if (res.success && res.data) {
          openStudioWorkspace(root, res.data);
        }
      } catch (err) {
        alert('Could not import from profile: ' + err.message);
      } finally {
        heroImportBtn.disabled = false;
        heroImportBtn.textContent = '📥 Open Profile Resume in Studio';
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
                ✨ Open Profile Resume in Studio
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
          btn.textContent = 'Importing from Profile...';
          try {
            const createRes = await ResumeApi.createResume({
              title: 'Profile Master Resume',
              targetRole: 'Software Development Engineer',
              templateId: 'modern',
              fromProfile: true,
            });
            if (createRes.success && createRes.data && root) {
              openStudioWorkspace(root, createRes.data);
            }
          } catch (err) {
            alert('Could not import from profile: ' + err.message);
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

        return `
          <div class="resume-card ${r.isPrimary ? 'primary-active-card' : ''}" data-resume-id="${r._id}">
            <div class="rc-top-bar">
              <span class="rc-template-badge">${escapeHtml(tpl.name)}</span>
              ${r.isPrimary ? `<span style="background:#10b981; color:#fff; font-size:10px; font-weight:800; padding:2px 8px; border-radius:12px; letter-spacing:0.5px;">⭐ ACTIVE PROFILE RESUME</span>` : ''}
              <span class="rc-updated">Updated ${updatedStr}</span>
            </div>

            <div class="rc-body">
              <h4 class="rc-title">${escapeHtml(r.title)}</h4>
              <div class="rc-role">🎯 ${escapeHtml(r.targetRole || 'General')}</div>

              <div class="rc-health-snippet">
                <div class="rc-health-label">
                  <span>Resume Health</span>
                  <strong>${health.overall || 0}/100</strong>
                </div>
                <div class="rc-health-bar">
                  <div class="rc-health-fill" style="width:${health.overall || 0}%;"></div>
                </div>
              </div>
            </div>

            <div class="rc-actions">
              <button type="button" class="btn btn-sm btn-primary rc-btn-edit" data-id="${r._id}">
                ✏️ Edit
              </button>
              <button type="button" class="btn btn-sm btn-outline rc-btn-sync" data-id="${r._id}" style="background:#eff6ff; color:#1d4ed8; border-color:#bfdbfe; font-weight:700;" title="Upload &amp; set as active resume for campus job applications">
                🚀 Set Active
              </button>
              <a href="/api/resumes/${r._id}/view" target="_blank" class="btn btn-sm btn-outline" style="text-decoration:none; display:inline-flex; align-items:center;" title="Live Printable View">
                👁️ View
              </a>
              <button type="button" class="btn btn-sm btn-secondary rc-btn-clone" data-id="${r._id}" title="Duplicate for another role">
                📑 Duplicate
              </button>
              <button type="button" class="btn btn-sm btn-outline-danger rc-btn-del" data-id="${r._id}" title="Delete resume">
                🗑️
              </button>
            </div>
          </div>
        `;
      }).join('');

      // Bind card actions
      const root = document.querySelector('.resume-studio-hub')?.parentElement;
      grid.querySelectorAll('.rc-btn-edit').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rId = btn.dataset.id;
          const found = allResumes.find(x => x._id === rId);
          if (found && root) openStudioWorkspace(root, found);
        });
      });

      grid.querySelectorAll('.rc-btn-sync').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const rId = btn.dataset.id;
          btn.disabled = true;
          btn.textContent = 'Uploading...';
          try {
            const res = await ResumeApi.syncToProfile(rId);
            if (res.success) {
              if (typeof window.toast === 'function') {
                toast('🚀 Set as active profile resume & synced attributes!', 'success');
              } else {
                alert('🚀 Set as active profile resume & synced attributes!');
              }
              await fetchAndRenderResumes();
            }
          } catch (err) {
            alert('Failed to upload to profile: ' + err.message);
          } finally {
            btn.disabled = false;
            btn.textContent = '🚀 Set Active';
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
            <div class="preview-sheet-container">
              <div class="preview-sheet-toolbar">
                <span class="preview-toolbar-label">📄 Live Dynamic Preview</span>
                <div style="display:flex; align-items:center; gap:8px;">
                  <label style="font-size:12px; font-weight:600; color:var(--gray-600);">Template:</label>
                  <select id="preview-template-select" class="form-control" style="padding:4px 8px; font-size:12px; width:130px;">
                    ${TemplateManager.getAllTemplates().map((t) => `
                      <option value="${t.id}" ${t.id === (activeResume.templateId || 'modern') ? 'selected' : ''}>${t.name}</option>
                    `).join('')}
                  </select>
                  <button type="button" class="btn btn-xs btn-outline" id="btn-print-preview" title="Print or Save as PDF">
                    🖨️ Print / PDF
                  </button>
                </div>
              </div>
              <div id="studio-preview-render-target"></div>
            </div>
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

    document.getElementById('preview-template-select')?.addEventListener('change', (e) => {
      activeResume.templateId = e.target.value;
      ResumeEditor.updateField('templateId', e.target.value);
      ResumePreview.render('studio-preview-render-target', activeResume);
    });

    document.getElementById('btn-print-preview')?.addEventListener('click', () => {
      window.print();
    });

    // Initialize sub-controllers
    ResumeEditor.init('studio-editor-container', activeResume, (updatedData) => {
      activeResume = updatedData;
      ResumePreview.update(updatedData);
    });

    ResumePreview.render('studio-preview-render-target', activeResume);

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
  };
})();
