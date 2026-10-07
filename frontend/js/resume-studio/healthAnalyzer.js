/**
 * Placeonix Resume Studio — Health Analyzer
 * Computes & renders Placeonix Resume Health (4 Pillars) & Actionable Fix-it Checklist
 */
(function () {
  function analyzeHealth(data) {
    if (!data) {
      return { overall: 0, atsScore: 0, contentQuality: 0, completeness: 0, suggestions: [] };
    }

    const p = data.personalInfo || {};
    const edu = Array.isArray(data.education) ? data.education : [];
    const skills = Array.isArray(data.skillsCategorized) ? data.skillsCategorized : [];
    const projs = Array.isArray(data.projects) ? data.projects : [];
    const exp = Array.isArray(data.experience) ? data.experience : [];
    const ach = Array.isArray(data.achievements) ? data.achievements : [];
    const certs = Array.isArray(data.certifications) ? data.certifications : [];

    let atsScore = 60;
    let contentScore = 50;
    let compScore = 40;
    const checklist = [];
    const suggestions = [];

    // 1. Personal Info
    if (p.fullName && p.fullName.trim().length > 2) {
      compScore += 10; atsScore += 5;
      checklist.push({ title: 'Full Name provided', ok: true });
    } else {
      checklist.push({ title: 'Full Name missing', ok: false });
      suggestions.push('Add your full name.');
    }

    if (p.email && p.email.includes('@')) {
      compScore += 10; atsScore += 5;
      checklist.push({ title: 'Professional Email added', ok: true });
    } else {
      checklist.push({ title: 'Valid Email missing', ok: false });
      suggestions.push('Add your professional email.');
    }

    if (p.phone && p.phone.trim().length >= 8) {
      compScore += 5; atsScore += 5;
      checklist.push({ title: 'Phone number added', ok: true });
    } else {
      checklist.push({ title: 'Phone number missing', ok: false });
      suggestions.push('Add contact phone number.');
    }

    if (p.linkedin && p.linkedin.includes('linkedin.com')) {
      contentScore += 10; compScore += 5;
      checklist.push({ title: 'LinkedIn profile linked', ok: true });
    } else {
      checklist.push({ title: 'LinkedIn profile missing', ok: false });
      suggestions.push('Add your LinkedIn profile link to improve recruiter discovery.');
    }

    if (p.github && p.github.includes('github.com')) {
      contentScore += 10; compScore += 5;
      checklist.push({ title: 'GitHub profile linked', ok: true });
    } else {
      checklist.push({ title: 'GitHub profile missing', ok: false });
      suggestions.push('Add your GitHub profile or code repository link.');
    }

    if (p.summary && p.summary.trim().length >= 35) {
      contentScore += 10; compScore += 5;
      checklist.push({ title: 'Career Summary included', ok: true });
    } else {
      checklist.push({ title: 'Career Summary missing or short', ok: false });
      suggestions.push('Add a 2-3 line summary targeted at your career goal.');
    }

    // 2. Education
    if (edu.length > 0 && edu[0].institution && edu[0].degree) {
      compScore += 10; atsScore += 10;
      if (edu[0].cgpa) contentScore += 5;
      checklist.push({ title: 'College Education & CGPA listed', ok: true });
    } else {
      checklist.push({ title: 'Education details incomplete', ok: false });
      suggestions.push('Add your college name, degree, branch, and CGPA.');
    }

    // 3. Technical Skills
    const totalSkills = skills.reduce((acc, cat) => acc + (cat.skills ? cat.skills.length : 0), 0);
    if (totalSkills >= 5) {
      compScore += 10; atsScore += 10; contentScore += 10;
      checklist.push({ title: `${totalSkills} Technical Skills categorized`, ok: true });
    } else {
      checklist.push({ title: 'Fewer than 5 Technical Skills listed', ok: false });
      suggestions.push('Add 5+ core skills across languages, frameworks, and databases.');
    }

    // 4. Projects
    if (projs.length >= 2) {
      compScore += 10; contentScore += 15; atsScore += 5;
      let hasBullets = projs.some(pr => pr.bullets && pr.bullets.length > 0);
      checklist.push({ title: `${projs.length} Projects with details`, ok: true });
      if (!hasBullets) {
        suggestions.push('Use the AI Bullet Enhancer on your projects to create professional achievement bullets.');
      }
    } else if (projs.length === 1) {
      compScore += 5; contentScore += 8;
      checklist.push({ title: 'Only 1 Project listed', ok: false });
      suggestions.push('Add at least 2 technical projects to demonstrate hands-on experience.');
    } else {
      checklist.push({ title: 'Projects section empty', ok: false });
      suggestions.push('Add 2+ technical projects.');
    }

    // 5. Experience / Internships / Achievements
    if (exp.length > 0 && exp[0].company) {
      contentScore += 10; compScore += 5;
      checklist.push({ title: 'Internship/Experience listed', ok: true });
    }
    if (ach.length > 0 || certs.length > 0) {
      contentScore += 5; compScore += 5;
      checklist.push({ title: 'Achievements or Certifications added', ok: true });
    }

    // Normalization
    atsScore = Math.min(100, Math.max(30, Math.round(atsScore)));
    contentScore = Math.min(100, Math.max(25, Math.round(contentScore)));
    compScore = Math.min(100, Math.max(20, Math.round(compScore)));
    const overall = Math.round(atsScore * 0.35 + contentScore * 0.40 + compScore * 0.25);

    return {
      overall,
      atsScore,
      contentQuality: contentScore,
      completeness: compScore,
      checklist,
      suggestions: suggestions.slice(0, 4),
    };
  }

  function renderHealthWidget(health) {
    const getBadgeClass = (score) => {
      if (score >= 80) return 'health-high';
      if (score >= 60) return 'health-med';
      return 'health-low';
    };

    return `
      <div class="resume-health-card">
        <div class="health-header">
          <div class="health-title-group">
            <span class="health-kicker">Placeonix Health Indicator</span>
            <h3 class="health-title">Resume Health Score</h3>
          </div>
          <div class="health-score-badge ${getBadgeClass(health.overall)}">
            <span class="score-num">${health.overall}</span>
            <span class="score-denom">/100</span>
          </div>
        </div>

        <div class="health-pillars">
          <div class="pillar-item">
            <div class="pillar-meta">
              <span>ATS Compatibility</span>
              <strong>${health.atsScore}%</strong>
            </div>
            <div class="pillar-bar"><div class="pillar-fill" style="width:${health.atsScore}%;"></div></div>
          </div>
          <div class="pillar-item">
            <div class="pillar-meta">
              <span>Content Quality</span>
              <strong>${health.contentQuality}%</strong>
            </div>
            <div class="pillar-bar"><div class="pillar-fill" style="width:${health.contentQuality}%;"></div></div>
          </div>
          <div class="pillar-item">
            <div class="pillar-meta">
              <span>Completeness</span>
              <strong>${health.completeness}%</strong>
            </div>
            <div class="pillar-bar"><div class="pillar-fill" style="width:${health.completeness}%;"></div></div>
          </div>
        </div>

        ${health.suggestions && health.suggestions.length > 0 ? `
          <div class="health-recommendations">
            <div class="rec-title">⚡ Quick Optimization Tips</div>
            <ul class="rec-list">
              ${health.suggestions.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>
        ` : `
          <div class="health-all-good">
            ✨ Excellent! Your resume structure is well-balanced and optimized.
          </div>
        `}
      </div>
    `;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.HealthAnalyzer = {
    analyze: analyzeHealth,
    renderWidget: renderHealthWidget,
  };
})();
