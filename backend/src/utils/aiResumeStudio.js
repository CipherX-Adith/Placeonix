/**
 * Placeonix AI Career Resume Studio Engine
 * 
 * Core Capabilities:
 * 1. Strict Anti-Hallucination Bullet Enhancer (Action Verb & Technical Phrasing)
 * 2. Placeonix Resume Health & ATS Diagnostics Engine (4-Pillar Evaluation)
 * 3. Target Job Optimization & Keyword Gap Analyzer
 */

// Strong Action Verbs Dictionary categorized by domain
const ACTION_VERBS = {
  build: ['Architected', 'Engineered', 'Developed', 'Constructed', 'Implemented', 'Authored'],
  improve: ['Optimized', 'Streamlined', 'Refactored', 'Enhanced', 'Accelerated', 'Elevated'],
  lead: ['Spearheaded', 'Orchestrated', 'Coordinated', 'Guided', 'Directed', 'Pioneered'],
  collaborate: ['Collaborated with cross-functional teams to', 'Partnered with peers to', 'Co-developed with team members to'],
  analyze: ['Analyzed', 'Evaluated', 'Benchmarked', 'Synthesized', 'Audited', 'Diagnosed'],
  design: ['Designed and prototyped', 'Modeled', 'Standardized', 'Formulated', 'Conceptualized'],
  maintain: ['Maintained and deployed', 'Automated', 'Configured', 'Provisioned', 'Administered'],
};

// Common weak opening phrases to replace
const WEAK_OPENERS = [
  /^(worked on|i worked on|responsible for|helped in|helped with|was responsible for|did|created|made|built|handled)\s+/i,
  /^(assisted with|participated in|contributed to|involved in|looked after)\s+/i,
  /^(my project was|this project is|used to|task was to)\s+/i,
];

/**
 * AI Bullet Enhancer
 * Takes raw student description and produces 3 professional, fact-grounded variations without hallucinating numbers.
 * @param {string} rawInput 
 * @param {object} context { role, techStack, projectTitle }
 */
function enhanceBullet(rawInput, context = {}) {
  if (!rawInput || typeof rawInput !== 'string' || !rawInput.trim()) {
    return {
      success: false,
      message: 'Please provide bullet content to enhance.',
    };
  }

  const clean = rawInput.trim();
  const techStack = Array.isArray(context.techStack) ? context.techStack.filter(Boolean) : [];
  const techString = techStack.length > 0 ? techStack.join(', ') : '';

  // Check if original text already has quantitative figures (numbers, %, etc.)
  const hasUserMetrics = /\b\d+(\.\d+)?(%|k|m|x|\+)?\b/i.test(clean);
  const metricMatch = clean.match(/\b\d+(\.\d+)?(%|k|m|x|\+)?\s*(users?|students?|ms|seconds?|req\/s|records?|queries|stars|downloads?)?/i);
  const userMetricText = metricMatch ? metricMatch[0] : '';

  // Clean weak opening phrase
  let stripped = clean;
  WEAK_OPENERS.forEach((rx) => {
    stripped = stripped.replace(rx, '');
  });
  // Lowercase first letter if needed
  if (stripped.length > 0) {
    stripped = stripped.charAt(0).toLowerCase() + stripped.slice(1);
  }
  // Strip trailing period for uniform reconstruction
  stripped = stripped.replace(/\.+$/, '');

  // Extract core domain concepts
  const isWeb = /react|vue|angular|node|express|flask|django|next|web|frontend|backend|fullstack|api/i.test(clean + ' ' + techString);
  const isData = /data|ml|machine learning|ai|python|pandas|sql|analytics|dashboard|model/i.test(clean + ' ' + techString);
  const isMobile = /android|flutter|react native|ios|swift|kotlin|mobile/i.test(clean + ' ' + techString);
  const isCloud = /docker|aws|cloud|kubernetes|ci\/cd|pipeline|devops|azure|gcp/i.test(clean + ' ' + techString);

  // Variant 1: Action & Architecture Focused
  let v1 = '';
  if (isWeb) {
    v1 = `Architected and implemented ${stripped}${techString ? ` leveraging ${techString}` : ''}, adhering to modular component design and clean REST architecture.`;
  } else if (isData) {
    v1 = `Engineered data pipeline and analysis workflow for ${stripped}${techString ? ` utilizing ${techString}` : ''}, ensuring reproducible data processing.`;
  } else if (isMobile) {
    v1 = `Designed and deployed responsive mobile application module for ${stripped}${techString ? ` built with ${techString}` : ''}, optimizing user flow and state lifecycle.`;
  } else if (isCloud) {
    v1 = `Configured and deployed scalable infrastructure workflow for ${stripped}${techString ? ` using ${techString}` : ''}, establishing continuous integration and reliable deployment.`;
  } else {
    v1 = `Engineered and delivered core functionality for ${stripped}${techString ? ` utilizing ${techString}` : ''}, ensuring robust software design patterns.`;
  }

  // Variant 2: Technical & Systems Precision Focused
  let v2 = '';
  if (techStack.length > 0) {
    v2 = `Developed full-stack system capabilities to ${stripped}, integrating ${techString} for efficient data flow and structured backend handling.`;
  } else {
    v2 = `Implemented and standardized application features for ${stripped}, focusing on code maintainability, error handling, and testable design.`;
  }

  // Variant 3: Impact & Delivery Focused (Strictly grounded on student's provided facts)
  let v3 = '';
  if (hasUserMetrics) {
    v3 = `Successfully executed and deployed ${stripped}${techString ? ` with ${techString}` : ''}, achieving verified milestone of ${userMetricText}.`;
  } else {
    v3 = `Spearheaded feature delivery for ${stripped}${techString ? ` utilizing ${techString}` : ''}, streamlining workflow operations and improving platform usability.`;
  }

  // Clean up formatting
  v1 = formatSentence(v1);
  v2 = formatSentence(v2);
  v3 = formatSentence(v3);

  return {
    success: true,
    original: clean,
    hasMetrics: hasUserMetrics,
    metricTip: hasUserMetrics
      ? 'Preserved your verified metric in the bullet points.'
      : 'Tip: If you have measurable details (e.g. user count, load time reduction, tests written), add them for even stronger impact.',
    variations: [
      {
        style: 'Action & Architecture Focused',
        text: v1,
      },
      {
        style: 'Technical Precision & Stack',
        text: v2,
      },
      {
        style: 'Delivery & Usability',
        text: v3,
      },
    ],
  };
}

function formatSentence(str) {
  let s = str.replace(/\s+/g, ' ').trim();
  s = s.charAt(0).toUpperCase() + s.slice(1);
  if (!s.endsWith('.')) s += '.';
  return s;
}

/**
 * Placeonix Resume Health Engine
 * Evaluates 4 pillars: Overall, ATS Compatibility, Content Quality, Completeness.
 * @param {object} resume 
 */
function evaluateResumeHealth(resume) {
  if (!resume) return { overall: 0, atsScore: 0, contentQuality: 0, completeness: 0, suggestions: [] };

  const p = resume.personalInfo || {};
  const edu = Array.isArray(resume.education) ? resume.education : [];
  const skills = Array.isArray(resume.skillsCategorized) ? resume.skillsCategorized : [];
  const projs = Array.isArray(resume.projects) ? resume.projects : [];
  const exp = Array.isArray(resume.experience) ? resume.experience : [];
  const ach = Array.isArray(resume.achievements) ? resume.achievements : [];
  const certs = Array.isArray(resume.certifications) ? resume.certifications : [];

  let atsScore = 60;
  let contentScore = 50;
  let compScore = 40;
  const suggestions = [];

  // --- 1. Contact & Identity Checks ---
  if (p.fullName && p.fullName.length > 2) {
    compScore += 10;
    atsScore += 5;
  } else {
    suggestions.push('Add your full professional name.');
  }

  if (p.email && p.email.includes('@')) {
    compScore += 10;
    atsScore += 5;
  } else {
    suggestions.push('Add a valid professional email address.');
  }

  if (p.phone && p.phone.length >= 8) {
    compScore += 5;
    atsScore += 5;
  } else {
    suggestions.push('Add your contact phone number.');
  }

  if (p.linkedin && (p.linkedin.includes('linkedin.com') || p.linkedin.length > 5)) {
    contentScore += 10;
    compScore += 5;
  } else {
    suggestions.push('Add your LinkedIn profile link to strengthen recruiter discovery.');
  }

  if (p.github && (p.github.includes('github.com') || p.github.length > 3)) {
    contentScore += 10;
    compScore += 5;
  } else {
    suggestions.push('Add your GitHub profile or code portfolio link.');
  }

  if (p.summary && p.summary.length >= 40) {
    contentScore += 10;
    compScore += 5;
  } else {
    suggestions.push('Add a 2-3 line Career Summary tailored to your target role.');
  }

  // --- 2. Education Checks ---
  if (edu.length > 0 && edu[0].institution && edu[0].degree) {
    compScore += 10;
    atsScore += 10;
    if (edu[0].cgpa) contentScore += 5;
  } else {
    suggestions.push('Add your primary college/university education details and CGPA.');
  }

  // --- 3. Technical Skills Checks ---
  const totalSkillsCount = skills.reduce((acc, cat) => acc + (cat.skills ? cat.skills.length : 0), 0);
  if (totalSkillsCount >= 5) {
    compScore += 10;
    atsScore += 10;
    contentScore += 10;
  } else if (totalSkillsCount > 0) {
    compScore += 5;
    suggestions.push('Add at least 5-8 core technical skills across languages, frameworks, and databases.');
  } else {
    suggestions.push('Add a Technical Skills section with categorized programming languages & tools.');
  }

  // --- 4. Projects Checks ---
  if (projs.length >= 2) {
    compScore += 10;
    contentScore += 15;
    atsScore += 5;

    // Check project bullet points
    let hasActionBullets = false;
    projs.forEach((proj) => {
      const bullets = proj.bullets || [];
      if (bullets.length > 0) {
        hasActionBullets = true;
      }
    });

    if (!hasActionBullets) {
      suggestions.push('Use the AI Bullet Enhancer on your projects to add action-oriented achievement bullets.');
    }
  } else if (projs.length === 1) {
    compScore += 5;
    contentScore += 8;
    suggestions.push('Include at least 2 distinct technical projects to showcase breadth of development skills.');
  } else {
    suggestions.push('Add technical projects showcasing hands-on development experience.');
  }

  // --- 5. Experience / Internships ---
  if (exp.length > 0 && exp[0].company) {
    contentScore += 10;
    compScore += 5;
  }

  // --- 6. Certifications & Achievements ---
  if (ach.length > 0 || certs.length > 0) {
    contentScore += 5;
    compScore += 5;
  }

  // Normalize scores to [0, 100]
  atsScore = Math.min(100, Math.max(30, Math.round(atsScore)));
  contentScore = Math.min(100, Math.max(25, Math.round(contentScore)));
  compScore = Math.min(100, Math.max(20, Math.round(compScore)));

  // Weighted overall Placeonix Resume Health
  const overall = Math.round(atsScore * 0.35 + contentScore * 0.40 + compScore * 0.25);

  return {
    overall,
    atsScore,
    contentQuality: contentScore,
    completeness: compScore,
    suggestions: suggestions.slice(0, 5),
  };
}

/**
 * Target Job Optimizer
 * Performs non-fabricating keyword gap analysis and recommendation mapping against a specific Placeonix Job.
 * @param {object} resume 
 * @param {object} job 
 */
function optimizeForJob(resume, job) {
  if (!resume || !job) {
    return {
      success: false,
      message: 'Resume and Job data are required for optimization.',
    };
  }

  const jobTitle = job.title || 'Target Role';
  const companyName = job.company?.name || job.companyName || 'Company';
  const requiredSkills = Array.isArray(job.skillsRequired) ? job.skillsRequired : [];
  const jobDesc = (job.description || '') + ' ' + (job.requirements || '');

  // Extract all resume skills into a normalized array
  const resumeSkills = [];
  if (Array.isArray(resume.skillsCategorized)) {
    resume.skillsCategorized.forEach((cat) => {
      if (Array.isArray(cat.skills)) {
        cat.skills.forEach((s) => s && resumeSkills.push(s.trim()));
      }
    });
  }

  // Extract text from projects and experience to see if skills appear in descriptions
  let projectText = '';
  if (Array.isArray(resume.projects)) {
    resume.projects.forEach((pr) => {
      projectText += ` ${pr.title || ''} ${pr.description || ''} ${(pr.bullets || []).join(' ')} ${(pr.techStack || []).join(' ')}`;
    });
  }
  if (Array.isArray(resume.experience)) {
    resume.experience.forEach((ex) => {
      projectText += ` ${ex.role || ''} ${ex.company || ''} ${(ex.bullets || []).join(' ')}`;
    });
  }

  const matchedSkills = [];
  const presentInProjectsOnly = [];
  const missingSkills = [];

  requiredSkills.forEach((reqSkill) => {
    const rx = new RegExp(`\\b${escapeRegExp(reqSkill)}\\b`, 'i');
    const inSkillsList = resumeSkills.some((s) => s.toLowerCase() === reqSkill.toLowerCase() || rx.test(s));

    if (inSkillsList) {
      matchedSkills.push(reqSkill);
    } else if (rx.test(projectText)) {
      presentInProjectsOnly.push(reqSkill);
    } else {
      missingSkills.push(reqSkill);
    }
  });

  // Calculate Match Score percentage
  let matchPercentage = 100;
  if (requiredSkills.length > 0) {
    const directScore = matchedSkills.length * 1.0;
    const projectScore = presentInProjectsOnly.length * 0.7;
    matchPercentage = Math.round(((directScore + projectScore) / requiredSkills.length) * 100);
  }

  // Generate actionable, non-hallucinating recommendations
  const recommendations = [];

  if (presentInProjectsOnly.length > 0) {
    recommendations.push({
      type: 'highlight_skill',
      title: `Surface existing experience in Skills section`,
      description: `You mentioned ${presentInProjectsOnly.slice(0, 3).join(', ')} in your project experience, but it is not listed in your Technical Skills section. Add it to skills for higher ATS detection.`,
      action: 'add_to_skills',
      skills: presentInProjectsOnly,
    });
  }

  if (missingSkills.length > 0) {
    recommendations.push({
      type: 'skill_gap',
      title: `Key role requirement: ${missingSkills.slice(0, 3).join(', ')}`,
      description: `The job posting specifically looks for ${missingSkills.join(', ')}. If you have coursework, personal projects, or hands-on practice in these areas, make sure to add them. If not, consider learning these topics for campus interviews.`,
      action: 'review_gap',
      skills: missingSkills,
    });
  }

  // Summary alignment check
  const summaryText = resume.personalInfo?.summary || '';
  const roleKeywords = jobTitle.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
  const summaryMatchesRole = roleKeywords.some((w) => summaryText.toLowerCase().includes(w));

  if (!summaryMatchesRole) {
    recommendations.push({
      type: 'summary_alignment',
      title: `Align Career Summary with "${jobTitle}"`,
      description: `Your current summary does not mention target keywords for "${jobTitle}". Consider updating your opening statement to reflect your interest in ${jobTitle} roles at ${companyName}.`,
      action: 'edit_summary',
    });
  }

  return {
    success: true,
    targetJob: {
      id: job._id,
      title: jobTitle,
      company: companyName,
      location: job.location,
      packageCtc: job.packageCtc,
    },
    matchPercentage: Math.min(100, Math.max(0, matchPercentage)),
    matchedSkills,
    presentInProjectsOnly,
    missingSkills,
    totalRequired: requiredSkills.length,
    recommendations,
  };
}

// Role Profiles Dictionary for Intelligent Job Title Tailoring
const ROLE_PROFILES = {
  'full stack developer': {
    title: 'Full Stack Developer',
    summary: 'Proactive Full Stack Developer proficient in designing responsive frontends and robust RESTful backends. Experienced in end-to-end web architecture, database design, and modern JavaScript/TypeScript ecosystems.',
    primarySkills: ['React.js', 'Node.js', 'Express.js', 'JavaScript (ES6+)', 'MongoDB', 'REST APIs', 'SQL', 'Git', 'HTML5/CSS3'],
    recommendedBullets: [
      'Architected and deployed full-stack web applications leveraging React.js for interactive UIs and Node.js/Express for high-performance REST APIs.',
      'Designed and optimized relational and NoSQL database schemas in MongoDB and PostgreSQL, reducing query latency.',
      'Integrated secure JWT authentication and role-based access control across client and server architectures.',
    ],
  },
  'frontend developer': {
    title: 'Frontend Developer',
    summary: 'Detail-oriented Frontend Engineer passionate about crafting pixel-perfect, accessible, and high-performance user interfaces with modern React and CSS architectures.',
    primarySkills: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3/SASS', 'Tailwind CSS', 'Redux / Zustand', 'Responsive Design', 'Web Performance'],
    recommendedBullets: [
      'Engineered reusable, modular UI component systems in React and TypeScript, optimizing client-side rendering performance.',
      'Implemented responsive, mobile-first web designs with modern CSS Grid and Flexbox, ensuring cross-browser accessibility.',
      'Integrated state management and asynchronous data fetching with optimistic UI updates.',
    ],
  },
  'backend developer': {
    title: 'Backend Engineer',
    summary: 'Performance-driven Backend Engineer specializing in scalable microservices, API engineering, distributed data pipelines, and database optimization.',
    primarySkills: ['Node.js', 'Express.js', 'Python', 'Java', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'System Design'],
    recommendedBullets: [
      'Developed and maintained high-throughput RESTful and GraphQL APIs with robust error handling, rate limiting, and input validation.',
      'Engineered scalable database models and indexing strategies, improving query execution efficiency.',
      'Containerized application services using Docker and configured CI/CD deployment pipelines.',
    ],
  },
  'software engineer': {
    title: 'Software Development Engineer',
    summary: 'Versatile Software Engineer with strong foundations in Data Structures, Algorithms, object-oriented design, and building maintainable, high-impact software systems.',
    primarySkills: ['Data Structures & Algorithms', 'Java / C++', 'Python', 'Object-Oriented Programming (OOP)', 'SQL / DBMS', 'Git / GitHub', 'Operating Systems', 'RESTful Services'],
    recommendedBullets: [
      'Engineered core software modules implementing efficient algorithmic solutions with optimized time and space complexity.',
      'Designed and executed comprehensive unit and integration tests ensuring reliable code deployment across environments.',
      'Collaborated in Agile development sprints, conducting code reviews and maintaining architectural documentation.',
    ],
  },
  'data scientist': {
    title: 'Data Scientist & ML Engineer',
    summary: 'Analytical Data Scientist with strong foundational knowledge in machine learning algorithms, statistical modeling, data visualization, and predictive analytics.',
    primarySkills: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'TensorFlow / PyTorch', 'SQL', 'Data Visualization', 'Exploratory Data Analysis', 'Tableau / PowerBI'],
    recommendedBullets: [
      'Developed predictive machine learning models and data preprocessing pipelines utilizing Python, Scikit-Learn, and Pandas.',
      'Performed comprehensive exploratory data analysis (EDA) and feature engineering to uncover actionable quantitative insights.',
      'Created interactive analytical dashboards and visualization suites to communicate statistical findings.',
    ],
  },
  'cloud devops engineer': {
    title: 'Cloud & DevOps Engineer',
    summary: 'Cloud & DevOps enthusiast skilled in containerization, CI/CD automation, cloud infrastructure provisioning, and monitoring reliable production systems.',
    primarySkills: ['Docker', 'Kubernetes', 'AWS (EC2, S3, Lambda)', 'CI/CD (GitHub Actions)', 'Linux/Bash', 'Terraform', 'Nginx', 'Prometheus/Grafana', 'Git'],
    recommendedBullets: [
      'Built automated CI/CD deployment pipelines with GitHub Actions, reducing build and release cycle times.',
      'Containerized multi-tier applications using Docker and configured container orchestration on cloud infrastructure.',
      'Provisioned and managed cloud resources on AWS adhering to security best practices and high availability standards.',
    ],
  },
  'mobile developer': {
    title: 'Mobile Application Developer',
    summary: 'Mobile Developer with hands-on experience building fluid cross-platform iOS & Android applications with clean architecture and responsive UX.',
    primarySkills: ['Flutter', 'React Native', 'Dart', 'JavaScript', 'Mobile UI/UX', 'REST API Integration', 'Firebase', 'State Management', 'App Store / Play Store'],
    recommendedBullets: [
      'Engineered cross-platform mobile applications for iOS and Android using Flutter and React Native with native-level 60fps performance.',
      'Integrated real-time database synchronization, push notifications, and biometric authentication with Firebase.',
      'Structured clean application architecture with reactive state management and offline-first data caching.',
    ],
  },
  'cybersecurity analyst': {
    title: 'Cybersecurity Analyst',
    summary: 'Security-minded technologist knowledgeable in threat identification, vulnerability assessment, network security, and secure software development lifecycle (SSDLC).',
    primarySkills: ['Network Security', 'Wireshark', 'Linux', 'Vulnerability Assessment', 'OWASP Top 10', 'Python Scripting', 'Cryptography', 'SIEM & Log Analysis', 'Ethical Hacking'],
    recommendedBullets: [
      'Conducted vulnerability assessments and security audits aligned with OWASP Top 10 guidelines to identify application security risks.',
      'Analyzed network traffic logs using Wireshark and configured firewall rules to mitigate unauthorized intrusion attempts.',
      'Scripted automated security validation tools in Python to audit system configurations.',
    ],
  },
};

/**
 * Tailor Resume for Custom Target Role / Job Title
 */
function tailorForCustomRole(resume, targetRole = 'Software Engineer', customJobDesc = '', jobSkills = []) {
  const normRole = (targetRole || 'software engineer').toLowerCase().trim();
  
  // Find closest matching role profile
  let matchedProfile = null;
  for (const [key, profile] of Object.entries(ROLE_PROFILES)) {
    if (normRole.includes(key) || key.includes(normRole)) {
      matchedProfile = profile;
      break;
    }
  }

  // Fallback generic role profile
  if (!matchedProfile) {
    const formattedTitle = targetRole.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    matchedProfile = {
      title: formattedTitle,
      summary: `Motivated and results-driven ${formattedTitle} with strong problem-solving skills, modern technical aptitude, and hands-on experience delivering reliable software solutions.`,
      primarySkills: jobSkills.length > 0 ? jobSkills : ['Problem Solving', 'Data Structures', 'Web Technologies', 'REST APIs', 'Git', 'Database Systems'],
      recommendedBullets: [
        `Architected and delivered high-quality software features tailored for ${formattedTitle} requirements.`,
        'Engineered scalable and maintainable solutions adhering to industry best practices and clean code design.',
        'Collaborated with cross-functional teams to diagnose technical challenges and optimize system performance.',
      ],
    };
  }

  // Extract student's current skills
  const currentSkills = [];
  if (Array.isArray(resume.skillsCategorized)) {
    resume.skillsCategorized.forEach(cat => {
      if (Array.isArray(cat.skills)) {
        cat.skills.forEach(s => s && currentSkills.push(s.trim()));
      }
    });
  }

  const targetSkills = jobSkills.length > 0 ? jobSkills : matchedProfile.primarySkills;
  const matchedSkills = [];
  const missingSkills = [];

  targetSkills.forEach(req => {
    const found = currentSkills.some(s => s.toLowerCase().includes(req.toLowerCase()) || req.toLowerCase().includes(s.toLowerCase()));
    if (found) matchedSkills.push(req);
    else missingSkills.push(req);
  });

  const matchScore = targetSkills.length > 0
    ? Math.round((matchedSkills.length / targetSkills.length) * 100)
    : 85;

  return {
    success: true,
    targetRole: matchedProfile.title,
    tailoredSummary: matchedProfile.summary,
    targetSkills,
    matchedSkills,
    missingSkills,
    recommendedBullets: matchedProfile.recommendedBullets,
    matchScore: Math.min(100, Math.max(20, matchScore)),
  };
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

module.exports = {
  enhanceBullet,
  evaluateResumeHealth,
  optimizeForJob,
  tailorForCustomRole,
  ROLE_PROFILES,
};
