/**
 * Placeonix Resume Studio — Technical Template
 * Emphasizes developer tools, code repositories, architecture, and technology badges
 */
(function () {
  function renderTechnical(data) {
    const p = data.personalInfo || {};
    const edu = Array.isArray(data.education) ? data.education : [];
    const skills = Array.isArray(data.skillsCategorized) ? data.skillsCategorized : [];
    const projs = Array.isArray(data.projects) ? data.projects : [];
    const exp = Array.isArray(data.experience) ? data.experience : [];
    const ach = Array.isArray(data.achievements) ? data.achievements : [];
    const certs = Array.isArray(data.certifications) ? data.certifications : [];
    const sec = data.selectedSections || {};
    const accent = data.accentColor || '#0284c7';

    return `
      <div class="resume-sheet technical-template" style="--resume-accent: ${accent};">
        <!-- Header -->
        <header class="resume-header tech-header">
          <div class="tech-header-top">
            <h1 class="tech-name">&lt;${escapeHtml(p.fullName || 'Your Name')}&gt;</h1>
            <span class="tech-badge-role">${escapeHtml(data.targetRole || 'Full Stack Engineer')}</span>
          </div>
          <div class="tech-links-row">
            ${p.email ? `<span>✉️ ${escapeHtml(p.email)}</span>` : ''}
            ${p.phone ? `<span>📞 ${escapeHtml(p.phone)}</span>` : ''}
            ${p.github ? `<span>🐙 <a href="${escapeHtml(p.github)}" target="_blank">${escapeHtml(p.github.replace('https://',''))}</a></span>` : ''}
            ${p.linkedin ? `<span>💼 <a href="${escapeHtml(p.linkedin)}" target="_blank">LinkedIn</a></span>` : ''}
            ${p.portfolio ? `<span>🔗 <a href="${escapeHtml(p.portfolio)}" target="_blank">Portfolio</a></span>` : ''}
          </div>
        </header>

        <!-- Technical Skills First -->
        ${sec.skills && skills.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title tech-title"><code>[01]</code> Technical Skills &amp; Stack</h2>
            <div class="tech-skills-matrix">
              ${skills.map(cat => `
                <div class="tech-skill-row">
                  <span class="tech-cat-tag">&lt;${escapeHtml(cat.category)}/&gt;</span>
                  <div class="tech-pills-wrap">
                    ${(cat.skills || []).map(s => `<span class="tech-pill">${escapeHtml(s)}</span>`).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Projects -->
        ${sec.projects && projs.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title tech-title"><code>[02]</code> Software Projects &amp; Open Source</h2>
            <div class="section-entries">
              ${projs.map(pr => `
                <div class="resume-entry tech-entry">
                  <div class="entry-header">
                    <span class="tech-entry-title">${escapeHtml(pr.title || 'Project')}</span>
                    <div class="tech-repo-links">
                      ${pr.githubUrl ? `<a href="${escapeHtml(pr.githubUrl)}" target="_blank">git repo ↗</a>` : ''}
                      ${pr.liveUrl ? `<a href="${escapeHtml(pr.liveUrl)}" target="_blank">live app ↗</a>` : ''}
                    </div>
                  </div>
                  ${pr.techStack && pr.techStack.length > 0 ? `
                    <div class="tech-stack-line">
                      <strong>Stack:</strong> ${pr.techStack.map(t => `<code class="tech-chip-code">${escapeHtml(t)}</code>`).join(' ')}
                    </div>
                  ` : ''}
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

        <!-- Experience -->
        ${sec.experience && exp.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title tech-title"><code>[03]</code> Work &amp; Internship Experience</h2>
            <div class="section-entries">
              ${exp.map(e => `
                <div class="resume-entry tech-entry">
                  <div class="entry-header">
                    <span class="entry-title">${escapeHtml(e.role || 'Role')} — <em>${escapeHtml(e.company || '')}</em></span>
                    <span class="entry-dates">${escapeHtml(e.startDate || '')} – ${e.current ? 'Present' : escapeHtml(e.endDate || '')}</span>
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

        <!-- Education -->
        ${sec.education && edu.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title tech-title"><code>[04]</code> Education</h2>
            <div class="section-entries">
              ${edu.map(ed => `
                <div class="resume-entry tech-entry">
                  <div class="entry-header">
                    <span class="entry-title">${escapeHtml(ed.degree || 'B.Tech')}${ed.fieldOfStudy ? ` in ${escapeHtml(ed.fieldOfStudy)}` : ''}</span>
                    <span class="entry-dates">${escapeHtml(ed.passingYear || '')}</span>
                  </div>
                  <div class="entry-sub">
                    <span>${escapeHtml(ed.institution || '')}</span>
                    ${ed.cgpa ? ` · <strong>CGPA: ${escapeHtml(ed.cgpa)}</strong>` : ''}
                  </div>
                  ${ed.coursework ? `<div class="entry-coursework">Coursework: ${escapeHtml(ed.coursework)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Achievements -->
        ${((sec.achievements && ach.length > 0) || (sec.certifications && certs.length > 0)) ? `
          <section class="resume-section">
            <h2 class="section-title tech-title"><code>[05]</code> Competitions &amp; Certifications</h2>
            <ul class="entry-bullets">
              ${ach.map(a => `<li><strong>${escapeHtml(a.title)}:</strong> ${escapeHtml(a.description || '')}</li>`).join('')}
              ${certs.map(c => `<li><strong>${escapeHtml(c.name)}:</strong> ${escapeHtml(c.issuer || '')}</li>`).join('')}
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
  window.ResumeTemplates.technical = renderTechnical;
})();
