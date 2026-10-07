/**
 * Placeonix Resume Studio — Modern Template
 * High-hierarchy contemporary design with accent bars, perfect for Software Engineers
 */
(function () {
  function renderModern(data) {
    const p = data.personalInfo || {};
    const edu = Array.isArray(data.education) ? data.education : [];
    const skills = Array.isArray(data.skillsCategorized) ? data.skillsCategorized : [];
    const projs = Array.isArray(data.projects) ? data.projects : [];
    const exp = Array.isArray(data.experience) ? data.experience : [];
    const ach = Array.isArray(data.achievements) ? data.achievements : [];
    const certs = Array.isArray(data.certifications) ? data.certifications : [];
    const sec = data.selectedSections || {};
    const accent = data.accentColor || '#2563eb';

    return `
      <div class="resume-sheet modern-template" style="--resume-accent: ${accent};">
        <!-- Header -->
        <header class="resume-header modern-header">
          <div class="modern-header-main">
            <h1 class="modern-name">${escapeHtml(p.fullName || 'Your Full Name')}</h1>
            <div class="modern-role">${escapeHtml(data.targetRole || 'Software Engineer')}</div>
          </div>
          <div class="modern-contact-grid">
            ${p.email ? `<div class="contact-item">📧 ${escapeHtml(p.email)}</div>` : ''}
            ${p.phone ? `<div class="contact-item">📱 ${escapeHtml(p.phone)}</div>` : ''}
            ${p.location ? `<div class="contact-item">📍 ${escapeHtml(p.location)}</div>` : ''}
            ${p.linkedin ? `<div class="contact-item">🔗 <a href="${escapeHtml(p.linkedin)}" target="_blank">LinkedIn</a></div>` : ''}
            ${p.github ? `<div class="contact-item">💻 <a href="${escapeHtml(p.github)}" target="_blank">GitHub</a></div>` : ''}
            ${p.portfolio ? `<div class="contact-item">🌐 <a href="${escapeHtml(p.portfolio)}" target="_blank">Portfolio</a></div>` : ''}
          </div>
        </header>

        <!-- Summary -->
        ${sec.summary && p.summary ? `
          <section class="resume-section">
            <h2 class="section-title modern-title">Professional Summary</h2>
            <p class="summary-text">${escapeHtml(p.summary)}</p>
          </section>
        ` : ''}

        <!-- Technical Skills -->
        ${sec.skills && skills.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title modern-title">Technical Skills</h2>
            <div class="skills-categorized-list">
              ${skills.map(cat => `
                <div class="skill-category-row">
                  <span class="skill-category-label">${escapeHtml(cat.category)}:</span>
                  <span class="skill-tags-inline">${(cat.skills || []).map(s => `<span class="modern-skill-pill">${escapeHtml(s)}</span>`).join('')}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Experience -->
        ${sec.experience && exp.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title modern-title">Experience & Internships</h2>
            <div class="section-entries">
              ${exp.map(e => `
                <div class="resume-entry">
                  <div class="entry-header">
                    <span class="entry-title">${escapeHtml(e.role || 'Role')}</span>
                    <span class="entry-dates">${escapeHtml(e.startDate || '')} – ${e.current ? 'Present' : escapeHtml(e.endDate || '')}</span>
                  </div>
                  <div class="entry-sub">
                    <span class="entry-company">${escapeHtml(e.company || '')}</span>
                    ${e.location ? `<span class="entry-loc"> · ${escapeHtml(e.location)}</span>` : ''}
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

        <!-- Projects -->
        ${sec.projects && projs.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title modern-title">Technical Projects</h2>
            <div class="section-entries">
              ${projs.map(pr => `
                <div class="resume-entry">
                  <div class="entry-header">
                    <span class="entry-title">${escapeHtml(pr.title || 'Project Title')}</span>
                    <div class="entry-links">
                      ${pr.githubUrl ? `<a href="${escapeHtml(pr.githubUrl)}" target="_blank" class="entry-link">GitHub ↗</a>` : ''}
                      ${pr.liveUrl ? `<a href="${escapeHtml(pr.liveUrl)}" target="_blank" class="entry-link">Demo ↗</a>` : ''}
                    </div>
                  </div>
                  ${pr.techStack && pr.techStack.length > 0 ? `
                    <div class="entry-tech-chips">
                      ${pr.techStack.map(t => `<span class="tech-chip">${escapeHtml(t)}</span>`).join('')}
                    </div>
                  ` : ''}
                  ${pr.description ? `<p class="entry-desc">${escapeHtml(pr.description)}</p>` : ''}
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
            <h2 class="section-title modern-title">Education</h2>
            <div class="section-entries">
              ${edu.map(ed => `
                <div class="resume-entry">
                  <div class="entry-header">
                    <span class="entry-title">${escapeHtml(ed.institution || 'College / University')}</span>
                    <span class="entry-dates">${escapeHtml(ed.passingYear || '')}</span>
                  </div>
                  <div class="entry-sub">
                    <span>${escapeHtml(ed.degree || 'Degree')}${ed.fieldOfStudy ? ` in ${escapeHtml(ed.fieldOfStudy)}` : ''}</span>
                    ${ed.cgpa ? `<strong class="entry-cgpa"> · CGPA: ${escapeHtml(ed.cgpa)}</strong>` : ''}
                  </div>
                  ${ed.coursework ? `<div class="entry-coursework"><strong>Relevant Coursework:</strong> ${escapeHtml(ed.coursework)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Achievements & Certifications -->
        ${((sec.achievements && ach.length > 0) || (sec.certifications && certs.length > 0)) ? `
          <section class="resume-section">
            <h2 class="section-title modern-title">Achievements & Certifications</h2>
            <ul class="entry-bullets">
              ${ach.map(a => `<li><strong>${escapeHtml(a.title)}:</strong> ${escapeHtml(a.description || '')}${a.organization ? ` (${escapeHtml(a.organization)})` : ''}</li>`).join('')}
              ${certs.map(c => `<li><strong>${escapeHtml(c.name)}</strong> — Issued by ${escapeHtml(c.issuer || 'Authority')}${c.issueDate ? ` (${escapeHtml(c.issueDate)})` : ''}</li>`).join('')}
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
  window.ResumeTemplates.modern = renderModern;
})();
