/**
 * Placeonix Resume Studio — Minimal Template
 * Single-column, highly structured, clean layout optimized for machine readability
 */
(function () {
  function renderMinimal(data) {
    const p = data.personalInfo || {};
    const edu = Array.isArray(data.education) ? data.education : [];
    const skills = Array.isArray(data.skillsCategorized) ? data.skillsCategorized : [];
    const projs = Array.isArray(data.projects) ? data.projects : [];
    const exp = Array.isArray(data.experience) ? data.experience : [];
    const ach = Array.isArray(data.achievements) ? data.achievements : [];
    const certs = Array.isArray(data.certifications) ? data.certifications : [];
    const sec = data.selectedSections || {};

    return `
      <div class="resume-sheet minimal-template">
        <!-- Header -->
        <header class="resume-header minimal-header">
          <h1 class="minimal-name">${escapeHtml(p.fullName || 'Your Full Name')}</h1>
          <div class="minimal-contact-line">
            ${[
              p.email ? `<a href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>` : null,
              p.phone ? escapeHtml(p.phone) : null,
              p.location ? escapeHtml(p.location) : null,
              p.linkedin ? `<a href="${escapeHtml(p.linkedin)}" target="_blank">LinkedIn</a>` : null,
              p.github ? `<a href="${escapeHtml(p.github)}" target="_blank">GitHub</a>` : null,
            ].filter(Boolean).join(' | ')}
          </div>
        </header>

        <!-- Summary -->
        ${sec.summary && p.summary ? `
          <section class="resume-section">
            <h2 class="section-title minimal-title">Summary</h2>
            <p class="summary-text">${escapeHtml(p.summary)}</p>
          </section>
        ` : ''}

        <!-- Education -->
        ${sec.education && edu.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title minimal-title">Education</h2>
            <div class="section-entries">
              ${edu.map(ed => `
                <div class="resume-entry minimal-entry">
                  <div class="entry-header">
                    <strong>${escapeHtml(ed.institution || '')}</strong>
                    <span>${escapeHtml(ed.passingYear || '')}</span>
                  </div>
                  <div class="entry-sub">
                    <span>${escapeHtml(ed.degree || '')}${ed.fieldOfStudy ? `, ${escapeHtml(ed.fieldOfStudy)}` : ''}</span>
                    ${ed.cgpa ? `<span> | CGPA: ${escapeHtml(ed.cgpa)}</span>` : ''}
                  </div>
                  ${ed.coursework ? `<div class="entry-coursework">Coursework: ${escapeHtml(ed.coursework)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Technical Skills -->
        ${sec.skills && skills.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title minimal-title">Technical Skills</h2>
            <div class="skills-categorized-list">
              ${skills.map(cat => `
                <div class="skill-category-row">
                  <strong>${escapeHtml(cat.category)}:</strong>
                  <span>${(cat.skills || []).map(s => escapeHtml(s)).join(', ')}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Experience -->
        ${sec.experience && exp.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title minimal-title">Experience</h2>
            <div class="section-entries">
              ${exp.map(e => `
                <div class="resume-entry minimal-entry">
                  <div class="entry-header">
                    <strong>${escapeHtml(e.company || '')}</strong> — <em>${escapeHtml(e.role || '')}</em>
                    <span>${escapeHtml(e.startDate || '')} – ${e.current ? 'Present' : escapeHtml(e.endDate || '')}</span>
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
            <h2 class="section-title minimal-title">Projects</h2>
            <div class="section-entries">
              ${projs.map(pr => `
                <div class="resume-entry minimal-entry">
                  <div class="entry-header">
                    <strong>${escapeHtml(pr.title || 'Project')}</strong>
                    ${pr.techStack && pr.techStack.length > 0 ? `<span>(${pr.techStack.join(', ')})</span>` : ''}
                    <div class="entry-links">
                      ${pr.githubUrl ? `<a href="${escapeHtml(pr.githubUrl)}" target="_blank">Repo</a>` : ''}
                      ${pr.liveUrl ? `<a href="${escapeHtml(pr.liveUrl)}" target="_blank">Demo</a>` : ''}
                    </div>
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

        <!-- Achievements -->
        ${((sec.achievements && ach.length > 0) || (sec.certifications && certs.length > 0)) ? `
          <section class="resume-section">
            <h2 class="section-title minimal-title">Achievements & Certifications</h2>
            <ul class="entry-bullets">
              ${ach.map(a => `<li><strong>${escapeHtml(a.title)}:</strong> ${escapeHtml(a.description || '')}</li>`).join('')}
              ${certs.map(c => `<li><strong>${escapeHtml(c.name)}:</strong> ${escapeHtml(c.issuer || '')} (${escapeHtml(c.issueDate || '')})</li>`).join('')}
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
  window.ResumeTemplates.minimal = renderMinimal;
})();
