/**
 * Placeonix Resume Studio — AI Bullet Enhancer Modal & Controller
 * Implements strict anti-hallucination fact enhancement with Accept | Edit | Regenerate actions
 */
(function () {
  let activeCallback = null;
  let lastRawInput = '';
  let lastContext = {};
  let currentVariations = [];
  let selectedIndex = 0;

  function ensureModalExists() {
    let modal = document.getElementById('ai-bullet-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'ai-bullet-modal';
      modal.className = 'ai-bullet-modal-backdrop hidden';
      modal.innerHTML = `
        <div class="ai-bullet-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="ai-bullet-modal-title">
          <div class="ai-bullet-modal-header">
            <div class="ai-modal-header-left">
              <span class="ai-spark-icon">✨</span>
              <div>
                <h3 id="ai-bullet-modal-title" class="ai-modal-title">Placeonix AI Bullet Enhancer</h3>
                <p class="ai-modal-sub">Grounded phrasing with powerful action verbs • Zero fabricated metrics</p>
              </div>
            </div>
            <button class="ai-modal-close-btn" id="ai-bullet-close-btn" aria-label="Close modal">&times;</button>
          </div>

          <div class="ai-bullet-modal-body">
            <!-- Original input box -->
            <div class="ai-original-box">
              <label class="ai-box-label">Your Input (Original Fact)</label>
              <textarea id="ai-bullet-original-input" class="ai-input-area" rows="2" placeholder="e.g. Built a responsive web app using React and Node.js for student job search"></textarea>
              <div class="ai-re-trigger-row">
                <button type="button" class="btn btn-sm btn-secondary" id="ai-bullet-regenerate-btn">
                  🔄 Regenerate Variations
                </button>
              </div>
            </div>

            <!-- Loading indicator -->
            <div id="ai-bullet-loading" class="ai-bullet-loading hidden">
              <div class="spinner"></div>
              <span>Formulating STAR-structure phrasing...</span>
            </div>

            <!-- Variations container -->
            <div id="ai-bullet-results-wrap" class="ai-results-wrap">
              <div class="ai-box-label">Select AI Enhanced Variation</div>
              <div id="ai-bullet-variations-list" class="ai-variations-list"></div>

              <!-- Editable final text -->
              <div class="ai-editable-final-wrap">
                <label class="ai-box-label">Final Approved Bullet (Editable)</label>
                <textarea id="ai-bullet-final-text" class="ai-final-textarea" rows="3"></textarea>
                <div id="ai-bullet-metric-tip" class="ai-metric-tip"></div>
              </div>
            </div>
          </div>

          <div class="ai-bullet-modal-footer">
            <button type="button" class="btn btn-secondary" id="ai-bullet-cancel-btn">Cancel</button>
            <button type="button" class="btn btn-primary" id="ai-bullet-accept-btn">
              ✓ Accept &amp; Insert Bullet
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      // Event handlers
      document.getElementById('ai-bullet-close-btn').addEventListener('click', closeModal);
      document.getElementById('ai-bullet-cancel-btn').addEventListener('click', closeModal);
      document.getElementById('ai-bullet-regenerate-btn').addEventListener('click', () => {
        const raw = document.getElementById('ai-bullet-original-input').value;
        runEnhancement(raw, lastContext);
      });
      document.getElementById('ai-bullet-accept-btn').addEventListener('click', acceptAndApply);
    }
  }

  function openEnhancer(initialText, context, onApply) {
    ensureModalExists();
    activeCallback = onApply;
    lastContext = context || {};
    lastRawInput = initialText || '';

    const modal = document.getElementById('ai-bullet-modal');
    const inputArea = document.getElementById('ai-bullet-original-input');
    inputArea.value = lastRawInput;

    modal.classList.remove('hidden');
    if (lastRawInput.trim().length > 3) {
      runEnhancement(lastRawInput, lastContext);
    } else {
      document.getElementById('ai-bullet-results-wrap').classList.add('hidden');
    }
  }

  async function runEnhancement(rawText, context) {
    if (!rawText || !rawText.trim()) {
      alert('Please enter a description to enhance.');
      return;
    }

    const loading = document.getElementById('ai-bullet-loading');
    const resultsWrap = document.getElementById('ai-bullet-results-wrap');
    loading.classList.remove('hidden');
    resultsWrap.classList.add('hidden');

    try {
      const res = await ResumeApi.enhanceBullet(rawText, context);
      loading.classList.add('hidden');
      resultsWrap.classList.remove('hidden');

      if (res.success && res.variations && res.variations.length > 0) {
        currentVariations = res.variations;
        selectedIndex = 0;
        renderVariations();
        document.getElementById('ai-bullet-final-text').value = currentVariations[0].text;
        
        const tipEl = document.getElementById('ai-bullet-metric-tip');
        tipEl.textContent = res.metricTip || '';
      }
    } catch (err) {
      loading.classList.add('hidden');
      alert('Could not enhance bullet: ' + err.message);
    }
  }

  function renderVariations() {
    const listEl = document.getElementById('ai-bullet-variations-list');
    listEl.innerHTML = currentVariations.map((v, idx) => `
      <div class="ai-variation-card ${idx === selectedIndex ? 'selected' : ''}" data-idx="${idx}">
        <div class="ai-var-header">
          <span class="ai-var-style">${escapeHtml(v.style)}</span>
          <span class="ai-var-select-indicator">${idx === selectedIndex ? '● Selected' : '○ Choose'}</span>
        </div>
        <div class="ai-var-text">${escapeHtml(v.text)}</div>
      </div>
    `).join('');

    listEl.querySelectorAll('.ai-variation-card').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.idx);
        selectedIndex = idx;
        renderVariations();
        document.getElementById('ai-bullet-final-text').value = currentVariations[idx].text;
      });
    });
  }

  function acceptAndApply() {
    const finalVal = document.getElementById('ai-bullet-final-text').value;
    if (finalVal && finalVal.trim() && typeof activeCallback === 'function') {
      activeCallback(finalVal.trim());
    }
    closeModal();
  }

  function closeModal() {
    const modal = document.getElementById('ai-bullet-modal');
    if (modal) modal.classList.add('hidden');
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.BulletEnhancer = {
    open: openEnhancer,
  };
})();
