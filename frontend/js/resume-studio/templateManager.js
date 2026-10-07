/**
 * Placeonix Resume Studio — Template Manager
 */
(function () {
  const TEMPLATES = [
    {
      id: 'modern',
      name: 'Modern Tech',
      badge: 'Recommended for SWE',
      description: 'Clean visual hierarchy with indigo accents and categorized skill pills. Perfect for software engineers.',
      accent: '#2563eb',
    },
    {
      id: 'minimal',
      name: 'Minimal Classic',
      badge: 'Single-Column ATS',
      description: 'Monochrome, single-column layout strictly structured for pristine readability across all hiring scanners.',
      accent: '#18181b',
    },
    {
      id: 'technical',
      name: 'Technical & Systems',
      badge: 'Code & Stack Focused',
      description: 'Monospace touches, dedicated repository links, and tech stack chips for developers and DevOps enthusiasts.',
      accent: '#0284c7',
    },
    {
      id: 'executive',
      name: 'Corporate Executive',
      badge: 'Leadership & Impact',
      description: 'Sophisticated corporate typography and balanced metrics hierarchy for analytics and management roles.',
      accent: '#1e293b',
    },
    {
      id: 'academic',
      name: 'Academic & Research',
      badge: 'Coursework & Research',
      description: 'Places education, university coursework, research initiatives, and publications upfront.',
      accent: '#4338ca',
    },
    {
      id: 'compact',
      name: 'Compact 1-Page',
      badge: 'Fast Campus Screening',
      description: 'High-density, space-optimized layout crafted specifically for on-campus placement drives.',
      accent: '#0f766e',
    },
  ];

  window.TemplateManager = {
    getAllTemplates: () => TEMPLATES,

    getTemplate: (id) => TEMPLATES.find((t) => t.id === id) || TEMPLATES[0],

    renderResume: (data, overrideTemplateId) => {
      if (!data) return '<div class="resume-empty-state">No resume data to display.</div>';
      const templateId = overrideTemplateId || data.templateId || 'modern';
      const renderFn = window.ResumeTemplates && window.ResumeTemplates[templateId];

      if (typeof renderFn === 'function') {
        return renderFn(data);
      }
      if (window.ResumeTemplates && window.ResumeTemplates.modern) {
        return window.ResumeTemplates.modern(data);
      }
      return `<div class="resume-sheet"><p>Error: Template "${templateId}" not loaded.</p></div>`;
    },
  };
})();
