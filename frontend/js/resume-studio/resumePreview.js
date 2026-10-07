/**
 * Placeonix Resume Studio — Resume Preview & PDF Controller
 */
(function () {
  let currentResumeData = null;
  let currentZoom = 100;

  function initPreview(containerId, initialData) {
    currentResumeData = initialData;
    renderPreviewFrame(containerId);
  }

  function updatePreviewData(newData) {
    currentResumeData = { ...currentResumeData, ...newData };
    renderResumeContent();
  }

  function renderPreviewFrame(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="resume-preview-toolbar">
        <div class="toolbar-left">
          <label class="toolbar-label">Template:</label>
          <select id="preview-template-select" class="toolbar-select">
            ${TemplateManager.getAllTemplates().map(t => `
              <option value="${t.id}" ${currentResumeData?.templateId === t.id ? 'selected' : ''}>${t.name}</option>
            `).join('')}
          </select>

          <label class="toolbar-label" style="margin-left:12px;">Accent:</label>
          <div class="accent-swatches">
            ${['#2563eb', '#059669', '#7c3aed', '#0284c7', '#dc2626', '#1e293b'].map(color => `
              <button type="button" class="accent-swatch-btn ${currentResumeData?.accentColor === color ? 'active' : ''}" style="background-color: ${color};" data-color="${color}" title="Select ${color}"></button>
            `).join('')}
          </div>
        </div>

        <div class="toolbar-right">
          <div class="zoom-controls">
            <button type="button" class="zoom-btn" id="preview-zoom-out" title="Zoom Out">−</button>
            <span class="zoom-val" id="preview-zoom-val">100%</span>
            <button type="button" class="zoom-btn" id="preview-zoom-in" title="Zoom In">+</button>
          </div>

          <button type="button" class="btn btn-sm btn-outline-primary" id="preview-print-btn">
            🖨️ Print / Save PDF
          </button>
        </div>
      </div>

      <!-- Live Printable Canvas -->
      <div class="resume-preview-stage" id="resume-preview-stage">
        <div class="resume-sheet-container" id="resume-sheet-container">
          <!-- Rendered template will mount here -->
        </div>
      </div>
    `;

    // Event listeners
    document.getElementById('preview-template-select').addEventListener('change', (e) => {
      currentResumeData.templateId = e.target.value;
      if (window.ResumeEditor) ResumeEditor.updateField('templateId', e.target.value);
      renderResumeContent();
    });

    container.querySelectorAll('.accent-swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.accent-swatch-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const color = btn.dataset.color;
        currentResumeData.accentColor = color;
        if (window.ResumeEditor) ResumeEditor.updateField('accentColor', color);
        renderResumeContent();
      });
    });

    document.getElementById('preview-zoom-in').addEventListener('click', () => {
      if (currentZoom < 140) {
        currentZoom += 10;
        applyZoom();
      }
    });

    document.getElementById('preview-zoom-out').addEventListener('click', () => {
      if (currentZoom > 60) {
        currentZoom -= 10;
        applyZoom();
      }
    });

    document.getElementById('preview-print-btn').addEventListener('click', () => {
      exportToPdf();
    });

    renderResumeContent();
  }

  function renderResumeContent() {
    const sheetContainer = document.getElementById('resume-sheet-container');
    if (!sheetContainer) return;
    sheetContainer.innerHTML = TemplateManager.renderResume(currentResumeData);
  }

  function applyZoom() {
    const sheetContainer = document.getElementById('resume-sheet-container');
    const zoomVal = document.getElementById('preview-zoom-val');
    if (sheetContainer) {
      sheetContainer.style.transform = `scale(${currentZoom / 100})`;
      sheetContainer.style.transformOrigin = 'top center';
    }
    if (zoomVal) {
      zoomVal.textContent = `${currentZoom}%`;
    }
  }

  function exportToPdf() {
    window.print();
  }

  window.ResumePreview = {
    init: initPreview,
    update: updatePreviewData,
    render: renderResumeContent,
    exportPdf: exportToPdf,
  };
})();
