/**
 * Placeonix Resume Studio — Academic Template
 * Specialized for graduate programs, research roles, technical publications, and coursework
 */
(function () {
  function renderAcademic(data) {
    const p = data.personalInfo || {};
    const edu = Array.isArray(data.education) ? data.education : [];
    const skills = Array.isArray(data.skillsCategorized) ? data.skillsCategorized : [];
    const projs = Array.isArray(data.projects) ? data.projects : [];
    const exp = Array.isArray(data.experience) ? data.experience : [];
    const ach = Array.isArray(data.achievements) ? data.achievements : [];
    const certs = Array.isArray(data.certifications) ? data.certifications : [];
    const sec = data.selectedSections || {};
    const accent = data.accentColor || '#4338ca';

    return `
      <div class="resume-sheet academic-template" style="--resume-accent: ${accent};">
        <!-- Header -->
        <header class="resume-header academic-header">
          <h1 class="academic-name">${escapeHtml(p.fullName || 'Your Full Name')}</h1>
          <div class="academic-dept">${escapeHtml(edu[0]?.institution || 'Academic Institution')}</div>
          <div class="academic-contact-bar">
            ${p.email ? `<span>Email: <a href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a></span>` : ''}
            ${p.phone ? `<span>Phone: ${escapeHtml(p.phone)}</span>` : ''}
            ${p.linkedin ? `<span>LinkedIn: <a href="${escapeHtml(p.linkedin)}" target="_blank">Profile</a></span>` : ''}
            ${p.github ? `<span>GitHub: <a href="${escapeHtml(p.github)}" target="_blank">Repositories</a></span>` : ''}
          </div>
        </header>

        <!-- Education (Forefront) -->
        ${sec.education && edu.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title academic-title">Education &amp; Scholastic Credentials</h2>
            <div class="section-entries">
              ${edu.map(ed => `
                <div class="resume-entry academic-entry">
                  <div class="entry-header">
                    <strong>${escapeHtml(ed.degree || '')} in ${escapeHtml(ed.fieldOfStudy || '')}</strong>
                    <span>${escapeHtml(ed.passingYear || '')}</span>
                  </div>
                  <div class="entry-sub">
                    <span>${escapeHtml(ed.institution || '')}</span>
                    ${ed.cgpa ? `<span> · <strong>Cumulative CGPA: ${escapeHtml(ed.cgpa)}</strong></span>` : ''}
                  </div>
                  ${ed.coursework ? `<div class="entry-coursework"><strong>Curriculum &amp; Coursework:</strong> ${escapeHtml(ed.coursework)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Research & Projects -->
        ${sec.projects && projs.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title academic-title">Research &amp; Technical Projects</h2>
            <div class="section-entries">
              ${projs.map(pr => `
                <div class="resume-entry academic-entry">
                  <div class="entry-header">
                    <strong>${escapeHtml(pr.title || 'Project')}</strong>
                    ${pr.role ? `<em>— ${escapeHtml(pr.role)}</em>` : ''}
                    <div class="entry-links">
                      ${pr.githubUrl ? `<a href="${escapeHtml(pr.githubUrl)}" target="_blank">[Code]</a>` : ''}
                      ${pr.liveUrl ? `<a href="${escapeHtml(pr.liveUrl)}" target="_blank">[Demo]</a>` : ''}
                    </div>
                  </div>
                  ${pr.techStack && pr.techStack.length > 0 ? `<div><small>Technologies: ${pr.techStack.join(', ')}</small></div>` : ''}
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

        <!-- Technical & Scholastic Skills -->
        ${sec.skills && skills.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title academic-title">Methodologies &amp; Technical Proficiencies</h2>
            <div class="academic-skills-list">
              ${skills.map(cat => `
                <div class="academic-skill-item">
                  <strong>${escapeHtml(cat.category)}:</strong> ${(cat.skills || []).map(s => escapeHtml(s)).join(', ')}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Experience / Academic Appointments -->
        ${sec.experience && exp.length > 0 ? `
          <section class="resume-section">
            <h2 class="section-title academic-title">Industry &amp; Research Appointments</h2>
            <div class="section-entries">
              ${exp.map(e => `
                <div class="resume-entry academic-entry">
                  <div class="entry-header">
                    <strong>${escapeHtml(e.role || '')}</strong>, ${escapeHtml(e.company || '')}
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

        <!-- Honors, Publications & Certifications -->
        ${((sec.achievements && ach.length > 0) || (sec.certifications && certs.length > 0)) ? `
          <section class="resume-section">
            <h2 class="section-title academic-title">Honors, Awards &amp; Certifications</h2>
            <ul class="entry-bullets">
              ${ach.map(a => `<li><strong>${escapeHtml(a.title)}</strong> — ${escapeHtml(a.description || '')}${a.organization ? ` (${escapeHtml(a.organization)})` : ''}</li>`).join('')}
              ${certs.map(c => `<li><strong>${escapeHtml(c.name)}</strong> — ${escapeHtml(c.issuer || '')} (${escapeHtml(c.issueDate || '')})</li>`).join('')}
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
  window.ResumeTemplates.academic = renderAcademic;
})();
