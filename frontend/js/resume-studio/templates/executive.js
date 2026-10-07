/**
 * Placeonix Resume Studio — Executive Template
 * Structured corporate typography, balanced margins, strong leadership & metric hierarchy
 */
(function () {
  function renderExecutive(data) {
    const p = data.personalInfo || {};
    const edu = Array.isArray(data.education) ? data.education : [];
    const skills = Array.isArray(data.skillsCategorized) ? data.skillsCategorized : [];
    const projs = Array.isArray(data.projects) ? data.projects : [];
    const exp = Array.isArray(data.experience) ? data.experience : [];
    const ach = Array.isArray(data.achievements) ? data.achievements : [];
    const certs = Array.isArray(data.certifications) ? data.certifications : [];
    const sec = data.selectedSections || {};
    const accent = data.accentColor || '#1e293b';

    return `
      <div class="resume-sheet executive-template" style="--resume-accent: ${accent};">
        <!-- Header -->
        <header class="resume-header exec-header">
          <h1 class="exec-name">${escapeHtml(p.fullName || 'Your Full Name')}</h1>
          <div class="exec-role-line">${escapeHtml(data.targetRole || 'Professional Role')}</div>
          <div class="exec-divider-bar"></div>
          <div class="exec-contact-row">
            ${p.location ? `<span>${escapeHtml(p.location)}</span>` : ''}
            ${p.phone ? `<span>${escapeHtml(p.phone)}</span>` : ''}
            ${p.email ? `<span><a href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a></span>` : ''}
            ${p.linkedin ? `<span><a href="${escapeHtml(p.linkedin)}" target="_blank">LinkedIn</a></span>` : ''}
            ${p.github ? `<span><a href="${escapeHtml(p.github)}" target="_blank">GitHub</a></span>` : ''}
          </div>
        </header>

        <!-- Summary -->
        ${sec.summary && p.summary ? `
          <section class="resume-section">
            <h2 class="section-title exec-title">Executive Summary</h2>
            <p class="summary-text exec-summary">${escapeHtml(p.summary)}</p>
          </section>
        ` : ''}

        <!-- Core Competencies -->
        ${sec.skills && skills.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title exec-title">Core Competencies &amp; Technical Acumen</h2>
            <div class="exec-skills-grid">
              ${skills.map(cat => `
                <div class="exec-skill-group">
                  <strong>${escapeHtml(cat.category)}</strong>
                  <p>${(cat.skills || []).map(s => escapeHtml(s)).join(' · ')}</p>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Experience -->
        ${sec.experience && exp.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title exec-title">Professional Experience</h2>
            <div class="section-entries">
              ${exp.map(e => `
                <div class="resume-entry exec-entry">
                  <div class="entry-header">
                    <span class="entry-title">${escapeHtml(e.role || '')}</span>
                    <span class="entry-dates">${escapeHtml(e.startDate || '')} – ${e.current ? 'Present' : escapeHtml(e.endDate || '')}</span>
                  </div>
                  <div class="entry-sub">
                    <strong>${escapeHtml(e.company || '')}</strong>
                    ${e.location ? `<span> — ${escapeHtml(e.location)}</span>` : ''}
                  </div>
                  ${e.bullets && e.bullets.length > 0 ? `
                    <ul class="entry-bullets">
                      ${e.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}
                    </ul>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Key Projects -->
        ${sec.projects && projs.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title exec-title">Key Initiatives &amp; Projects</h2>
            <div class="section-entries">
              ${projs.map(pr => `
                <div class="resume-entry exec-entry">
                  <div class="entry-header">
                    <span class="entry-title">${escapeHtml(pr.title || 'Project')}</span>
                    ${pr.techStack && pr.techStack.length > 0 ? `<span class="exec-stack">Stack: ${pr.techStack.join(', ')}</span>` : ''}
                  </div>
                  ${pr.bullets && pr.bullets.length > 0 ? `
                    <ul class="entry-bullets">
                      ${pr.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}
                    </ul>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Education -->
        ${sec.education && edu.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title exec-title">Education &amp; Academic Background</h2>
            <div class="section-entries">
              ${edu.map(ed => `
                <div class="resume-entry exec-entry">
                  <div class="entry-header">
                    <span class="entry-title">${escapeHtml(ed.degree || 'Degree')}${ed.fieldOfStudy ? ` · ${escapeHtml(ed.fieldOfStudy)}` : ''}</span>
                    <span class="entry-dates">${escapeHtml(ed.passingYear || '')}</span>
                  </div>
                  <div class="entry-sub">
                    <span>${escapeHtml(ed.institution || '')}</span>
                    ${ed.cgpa ? `<span> | CGPA: ${escapeHtml(ed.cgpa)}</span>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Honors & Leadership -->
        ${((sec.achievements && ach.length > 0) || (sec.certifications && certs.length > 0)) ? `
          <section class="resume-section">
            <h2 class="section-title exec-title">Honors, Awards &amp; Certifications</h2>
            <ul class="entry-bullets">
              ${ach.map(a => `<li><strong>${escapeHtml(a.title)}</strong>: ${escapeHtml(a.description || '')}</li>`).join('')}
              ${certs.map(c => `<li><strong>${escapeHtml(c.name)}</strong>, ${escapeHtml(c.issuer || '')}</li>`).join('')}
            </ul>
          </section>
        ` : ''}
      </div>
    `;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.ResumeTemplates = window.ResumeTemplates || {};
  window.ResumeTemplates.executive = renderExecutive;
})();
