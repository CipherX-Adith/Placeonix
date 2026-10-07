/**
 * Placeonix Resume Studio — Compact One-Page Template
 * Engineered for fast campus recruitment screenings with dense, high-impact vertical rhythm
 */
(function () {
  function renderCompact(data) {
    const p = data.personalInfo || {};
    const edu = Array.isArray(data.education) ? data.education : [];
    const skills = Array.isArray(data.skillsCategorized) ? data.skillsCategorized : [];
    const projs = Array.isArray(data.projects) ? data.projects : [];
    const exp = Array.isArray(data.experience) ? data.experience : [];
    const ach = Array.isArray(data.achievements) ? data.achievements : [];
    const certs = Array.isArray(data.certifications) ? data.certifications : [];
    const sec = data.selectedSections || {};
    const accent = data.accentColor || '#0f766e';

    return `
      <div class="resume-sheet compact-template" style="--resume-accent: ${accent};">
        <!-- Compact Header -->
        <header class="resume-header compact-header">
          <div class="compact-header-top">
            <h1 class="compact-name">${escapeHtml(p.fullName || 'Your Full Name')}</h1>
            <span class="compact-role">${escapeHtml(data.targetRole || 'Campus Placement Candidate')}</span>
          </div>
          <div class="compact-contact-line">
            ${[
              p.phone ? `📱 ${escapeHtml(p.phone)}` : null,
              p.email ? `✉️ ${escapeHtml(p.email)}` : null,
              p.linkedin ? `<a href="${escapeHtml(p.linkedin)}" target="_blank">LinkedIn</a>` : null,
              p.github ? `<a href="${escapeHtml(p.github)}" target="_blank">GitHub</a>` : null,
            ].filter(Boolean).join(' • ')}
          </div>
        </header>

        <!-- Education (High Density) -->
        ${sec.education && edu.length > 0 ? `
          <section class="resume-section compact-section">
            <h2 class="section-title compact-title">EDUCATION</h2>
            <div class="compact-entries">
              ${edu.map(ed => `
                <div class="compact-entry">
                  <div class="compact-entry-row">
                    <strong>${escapeHtml(ed.institution || '')}</strong>
                    <span>${escapeHtml(ed.passingYear || '')}</span>
                  </div>
                  <div class="compact-entry-sub">
                    <span>${escapeHtml(ed.degree || '')} in ${escapeHtml(ed.fieldOfStudy || '')}</span>
                    ${ed.cgpa ? `<strong> | CGPA: ${escapeHtml(ed.cgpa)}</strong>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Technical Skills (Dense) -->
        ${sec.skills && skills.length > 0 ? `
          <section class="resume-section compact-section">
            <h2 class="section-title compact-title">TECHNICAL SKILLS</h2>
            <div class="compact-skills-list">
              ${skills.map(cat => `
                <div class="compact-skill-row">
                  <span class="compact-skill-cat">${escapeHtml(cat.category)}:</span>
                  <span class="compact-skill-vals">${(cat.skills || []).map(s => escapeHtml(s)).join(', ')}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Projects -->
        ${sec.projects && projs.length > 0 ? `
          <section class="resume-section compact-section">
            <h2 class="section-title compact-title">KEY PROJECTS</h2>
            <div class="compact-entries">
              ${projs.map(pr => `
                <div class="compact-entry">
                  <div class="compact-entry-row">
                    <strong>${escapeHtml(pr.title || '')}</strong>
                    ${pr.techStack && pr.techStack.length > 0 ? `<span class="compact-stack">[${pr.techStack.join(', ')}]</span>` : ''}
                    <span class="compact-links">
                      ${pr.githubUrl ? `<a href="${escapeHtml(pr.githubUrl)}" target="_blank">Code</a>` : ''}
                      ${pr.liveUrl ? `<a href="${escapeHtml(pr.liveUrl)}" target="_blank">Demo</a>` : ''}
                    </span>
                  </div>
                  ${pr.bullets && pr.bullets.length > 0 ? `
                    <ul class="compact-bullets">
                      ${pr.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}
                    </ul>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Experience -->
        ${sec.experience && exp.length > 0 ? `
          <section class="resume-section compact-section">
            <h2 class="section-title compact-title">EXPERIENCE &amp; INTERNSHIPS</h2>
            <div class="compact-entries">
              ${exp.map(e => `
                <div class="compact-entry">
                  <div class="compact-entry-row">
                    <strong>${escapeHtml(e.company || '')}</strong> — <em>${escapeHtml(e.role || '')}</em>
                    <span>${escapeHtml(e.startDate || '')} – ${e.current ? 'Present' : escapeHtml(e.endDate || '')}</span>
                  </div>
                  ${e.bullets && e.bullets.length > 0 ? `
                    <ul class="compact-bullets">
                      ${e.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}
                    </ul>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Achievements & Certifications -->
        ${((sec.achievements && ach.length > 0) || (sec.certifications && certs.length > 0)) ? `
          <section class="resume-section compact-section">
            <h2 class="section-title compact-title">ACHIEVEMENTS &amp; CERTIFICATIONS</h2>
            <ul class="compact-bullets">
              ${ach.map(a => `<li><strong>${escapeHtml(a.title)}:</strong> ${escapeHtml(a.description || '')}</li>`).join('')}
              ${certs.map(c => `<li><strong>${escapeHtml(c.name)}</strong> — ${escapeHtml(c.issuer || '')}</li>`).join('')}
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
  window.ResumeTemplates.compact = renderCompact;
})();
