const fs = require('fs');

/**
 * Placeonix Intelligent AI Resume Parser
 * Extracts candidate profile fields from PDF, DOC, DOCX, or text content.
 */

const KNOWN_SKILLS = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C', 'C#', 'PHP', 'Ruby', 'Go', 'Rust', 'Kotlin', 'Swift', 'SQL',
  'HTML', 'HTML5', 'CSS', 'CSS3', 'Sass', 'TailwindCSS', 'Bootstrap',
  'React', 'React.js', 'Next.js', 'Vue.js', 'Angular', 'Svelte', 'Redux',
  'Node.js', 'Express', 'Express.js', 'Nest.js', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'ASP.NET',
  'MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'Redis', 'Firebase', 'Supabase', 'Cassandra', 'DynamoDB',
  'AWS', 'Azure', 'GCP', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'Terraform', 'Linux',
  'Git', 'GitHub', 'GitLab', 'REST APIs', 'GraphQL', 'Microservices', 'WebSockets', 'Kafka', 'RabbitMQ', 'JWT Authentication', 'JWT',
  'Machine Learning', 'Deep Learning', 'Data Science', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'NLP', 'Computer Vision', 'Pandas', 'NumPy',
  'Data Structures', 'Data Structures & Algorithms', 'Algorithms', 'OOP', 'Object-Oriented Programming', 'DBMS', 'Operating Systems', 'System Design', 'Agile', 'Scrum', 'Figma', 'Postman', 'IntelliJ IDEA', 'VS Code', 'IoT', 'ESP32'
];

const BRANCH_MAP = [
  { match: /(data\s*science|artificial\s*intelligence|ai\s*(&|and)?\s*ds|ai\s*(&|and)?\s*ml|machine\s*learning)/i, name: 'Artificial Intelligence & Data Science' },
  { match: /(computer\s*science|cse\b|\bcs\b|software\s*eng)/i, name: 'Computer Science and Engineering' },
  { match: /(information\s*tech|it\b|infotech)/i, name: 'Information Technology' },
  { match: /(electronics.*communication|ece\b|electronics\s*&\s*comm)/i, name: 'Electronics and Communication Engineering' },
  { match: /(electrical|eee\b|electrical\s*&\s*electronics)/i, name: 'Electrical and Electronics Engineering' },
  { match: /(mechanical|mech\b)/i, name: 'Mechanical Engineering' },
  { match: /(civil\b|structural)/i, name: 'Civil Engineering' }
];

async function extractTextFromResume(filePath, mimeType) {
  try {
    const dataBuffer = fs.readFileSync(filePath);

    // DOCX is a ZIP container. Reading it as UTF-8 produces XML fragments and
    // binary bytes, which makes every downstream field heuristic unreliable.
    if (filePath.toLowerCase().endsWith('.docx') || mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const mammoth = require('mammoth');
      const result = await mammoth.extractRawText({ buffer: dataBuffer });
      if (result.value && result.value.trim().length > 10) return result.value;
      return '';
    }

    // 1. Attempt PDF extraction via pdf-parse
    if (filePath.endsWith('.pdf') || mimeType === 'application/pdf') {
      try {
        const pdfModule = require('pdf-parse');

        // Handle class-based PDFParse (pdf-parse v2.x)
        if (pdfModule.PDFParse) {
          const parser = new pdfModule.PDFParse({ data: dataBuffer });
          const res = await parser.getText();
          await parser.destroy();
          if (res && res.text && res.text.trim().length > 10) {
            return res.text;
          }
        }

        // Handle function-based pdf-parse (pdf-parse v1.x)
        if (typeof pdfModule === 'function') {
          const pdfData = await pdfModule(dataBuffer);
          if (pdfData && pdfData.text && pdfData.text.trim().length > 10) {
            return pdfData.text;
          }
        } else if (pdfModule.default && typeof pdfModule.default === 'function') {
          const pdfData = await pdfModule.default(dataBuffer);
          if (pdfData && pdfData.text && pdfData.text.trim().length > 10) {
            return pdfData.text;
          }
        }
      } catch (pdfErr) {
        console.warn('PDF parser module error, trying fallback:', pdfErr.message);
      }
    }

    // Legacy .doc uses a proprietary binary format. Do not feed binary data to
    // the profile parser, because it creates convincing but incorrect values.
    if (filePath.toLowerCase().endsWith('.doc') || mimeType === 'application/msword') {
      return '';
    }

    // Plain-text fallback.
    const rawString = dataBuffer.toString('utf-8');
    const cleaned = rawString.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, ' ');
    return cleaned;
  } catch (err) {
    console.error('Error reading resume file:', err);
    return '';
  }
}

function toTitleCase(str) {
  if (!str) return '';
  return str.toLowerCase().split(' ').map(word => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(' ');
}

function parseResumeText(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    return { extractedFieldsCount: 0, fields: {} };
  }

  const text = rawText.replace(/\r\n/g, '\n').replace(/[\u00a0\u200b]/g, ' ');
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);

  const extracted = {};
  let count = 0;

  // 1. Extract Email
  const emailMatch = text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,7}\b/i);
  if (emailMatch) {
    extracted.email = emailMatch[0].trim().toLowerCase();
    count++;
  }

  // 2. Extract Phone Number (Standard 10-digit Indian/International format)
  const phoneMatch = text.match(/(?:(?:\+91|0)?[ -]?)?[6-9]\d{9}\b|\(?\d{3}\)?[ -]?\d{3}[ -]?\d{4}\b/);
  if (phoneMatch) {
    extracted.phone = phoneMatch[0].replace(/[^0-9+]/g, '').trim();
    count++;
  }

  // 3. Extract Full Name
  // Heuristic: First line of resume (usually name header), ignoring resume labels, pdf headers, or contact details
  for (let i = 0; i < Math.min(lines.length, 6); i++) {
    let line = lines[i];
    // Strip common prefixes
    line = line.replace(/^(name\s*[:\-])\s*/i, '').trim();

    if (
      !/resume|curriculum|vitae|profile|page\s*\d|contact|email|phone|objective|about|summary|skills|education|projects|experience|certifications|declaration|endobj|xref|trailer|stream/i.test(line) &&
      !line.includes('@') &&
      !line.includes('http') &&
      !line.includes('|') &&
      !/\d{4,}/.test(line) &&
      line.length >= 2 &&
      line.length <= 40 &&
      /^[A-Za-z\s.]+$/.test(line)
    ) {
      // If name is in ALL CAPS, convert to clean Title Case (e.g. "ADITH S KUMAR" -> "Adith S Kumar")
      if (line === line.toUpperCase() && line.length > 3) {
        extracted.name = toTitleCase(line);
      } else {
        extracted.name = line.trim();
      }
      count++;
      break;
    }
  }

  // 4. Extract College / University
  const collegeLine = lines.find((line) =>
    /\b(college|university|institute|iit|nit|school of engineering)\b/i.test(line) &&
    !/https?:|linkedin|github/i.test(line)
  );
  if (collegeLine) {
    const collegeName = collegeLine
      .replace(/^(education|institution|university|college)\s*[:|\-–—]\s*/i, '')
      .replace(/\s*\|\s*(b\.?tech|bachelor|master|cgpa|gpa|\d{4}).*$/i, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
    if (collegeName.length >= 6 && collegeName.length <= 100) {
      extracted.college = collegeName;
      count++;
    }
  }

  // 5. Extract Roll / Registration / USN number
  const rollMatch = text.match(/(?:roll\s*(?:no|number)?|reg(?:istration)?\s*(?:no|number)?|usn|student\s*id)[\s:=#-]+([A-Za-z0-9]{5,15})/i) ||
                    text.match(/\b(2[0-4][A-Za-z]{2,4}\d{2,5}|RA\d{10,14}|1[A-Za-z]{2}\d{2}[A-Za-z]{2}\d{3})\b/);
  if (rollMatch) {
    extracted.rollNo = (rollMatch[1] || rollMatch[0]).trim().toUpperCase();
    count++;
  }

  // 6. Extract Branch / Department
  for (const b of BRANCH_MAP) {
    if (b.match.test(text)) {
      extracted.branch = b.name;
      count++;
      break;
    }
  }

  // 7. Extract CGPA / GPA / Percentage
  const cgpaMatch = text.match(/(?:cgpa|gpa|score)[\s:=#-]+(\d{1,2}(?:\.\d{1,2})?)(?:\s*(?:\/|\s*out of\s*)\s*10(?:\.0)?)?/i) ||
                    text.match(/\b([6-9]\.\d{1,2}|10\.0)\s*(?:cgpa|gpa|\/10)\b/i) ||
                    text.match(/(?:percentage|aggregate)[\s:=#-]+(\d{2}(?:\.\d{1,2})?)\s*%/i);
  if (cgpaMatch) {
    let val = parseFloat(cgpaMatch[1] || cgpaMatch[0]);
    if (val > 10 && val <= 100) {
      val = +(val / 9.5).toFixed(2);
    }
    if (val >= 0 && val <= 10) {
      extracted.cgpa = val;
      count++;
    }
  }

  // 8. Extract Passing / Graduation Year
  // Handle start year - Present (e.g., "2024 – Present" -> expected 2028 batch)
  const educationText = lines.filter((line) => /education|b\.?tech|bachelor|master|college|university|institute|cgpa|gpa/i.test(line)).join('\n') || text;
  const startPresentMatch = educationText.match(/(202[0-9])\s*[-–—]\s*(?:present|current|ongoing|now)/i);
  if (startPresentMatch) {
    const startYear = parseInt(startPresentMatch[1], 10);
    extracted.passingYear = startYear + 4;
    count++;
  } else {
    const yearMatch = educationText.match(/(?:graduation|passing|batch|class of|expected)[\s:=#-]+(202[3-9]|2030)\b/i) ||
                      educationText.match(/202[0-9]\s*[-–—]\s*(202[3-9]|2030)/) ||
                      educationText.match(/\b(202[3-9]|2030)\b/);
    if (yearMatch) {
      const numYear = parseInt(yearMatch[1] || yearMatch[0], 10);
      if (numYear >= 2023 && numYear <= 2030) {
        extracted.passingYear = numYear;
        count++;
      }
    }
  }

  // 9. Extract Active Backlogs
  const backlogsMatch = text.match(/(?:backlogs?|arrears?)[\s:=#-]+(\d+)/i) ||
                        text.match(/(?:no\s*active\s*backlogs?|zero\s*backlogs?|nil\s*backlogs?|0\s*backlogs?)/i);
  if (backlogsMatch) {
    const bVal = backlogsMatch[1] ? parseInt(backlogsMatch[1], 10) : 0;
    extracted.backlogs = isNaN(bVal) ? 0 : bVal;
    count++;
  } else {
    extracted.backlogs = 0;
  }

  // 10. Extract Technical Skills
  const foundSkills = new Set();
  for (const skill of KNOWN_SKILLS) {
    const regex = new RegExp(`(^|[^a-zA-Z0-9+#])${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=[^a-zA-Z0-9+#]|$)`, 'i');
    if (regex.test(text)) {
      foundSkills.add(skill);
    }
  }
  if (foundSkills.size > 0) {
    extracted.skills = Array.from(foundSkills);
    count++;
  }

  // 11. Extract LinkedIn & GitHub
  const linkedinMatch = text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/([A-Za-z0-9_/%-]+)/i) ||
                        text.match(/(?:linkedin|linkedin\s*profile)[\s:=|•\-]+(?:https?:\/\/)?(?:www\.)?(?:linkedin\.com\/in\/)?([A-Za-z0-9_-]+)/i);
  if (linkedinMatch) {
    let raw = (linkedinMatch[0] || '').trim().replace(/[,;|]+$/, '');
    if (raw.toLowerCase().includes('linkedin.com/in/')) {
      if (!raw.startsWith('http')) raw = `https://${raw.replace(/^(?:www\.)?/, '')}`;
      extracted.linkedin = raw;
    } else if (linkedinMatch[1]) {
      extracted.linkedin = `https://linkedin.com/in/${linkedinMatch[1].trim()}`;
    }
    count++;
  }

  const githubMatch = text.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9_/%-]+)/i) ||
                      text.match(/(?:github|github\s*profile|git)[\s:=|•\-]+(?:https?:\/\/)?(?:www\.)?(?:github\.com\/)?([A-Za-z0-9_-]+)/i);
  if (githubMatch) {
    let raw = (githubMatch[0] || '').trim().replace(/[,;|]+$/, '');
    if (raw.toLowerCase().includes('github.com/')) {
      if (!raw.startsWith('http')) raw = `https://${raw.replace(/^(?:www\.)?/, '')}`;
      extracted.github = raw;
    } else if (githubMatch[1]) {
      extracted.github = `https://github.com/${githubMatch[1].trim()}`;
    }
    count++;
  }

  // 12. Extract Summary / Bio or synthesize intelligent one
  const summaryMatch = text.match(/(?:summary|professional summary|about me|career objective|objective)[\s:\n]+([\s\S]{40,400}?)(?=\n\s*(?:skills|education|experience|projects|technical|achievements|certifications|$))/i);
  if (summaryMatch && summaryMatch[1]) {
    const cleanBio = summaryMatch[1].replace(/\s+/g, ' ').trim();
    if (cleanBio.length > 25) {
      extracted.bio = cleanBio;
      count++;
    }
  } else if (extracted.skills && extracted.skills.length > 0) {
    const topSkills = extracted.skills.slice(0, 4).join(', ');
    const branchName = extracted.branch || 'Engineering';
    extracted.bio = `Motivated ${branchName} student with strong hands-on expertise in ${topSkills}. Eager to contribute technical knowledge and problem-solving skills in high-impact development teams.`;
    count++;
  }

  // 13. Smart Role & Location Preferences
  const roles = [];
  if (extracted.skills) {
    const s = extracted.skills.map(x => x.toLowerCase());
    if (s.some(x => ['react', 'react.js', 'vue', 'angular', 'html', 'css', 'javascript'].includes(x))) roles.push('Frontend Developer');
    if (s.some(x => ['node.js', 'express', 'django', 'flask', 'spring boot', 'java', 'mongodb', 'postgresql', 'mysql'].includes(x))) roles.push('Backend Developer');
    if (roles.includes('Frontend Developer') && roles.includes('Backend Developer')) roles.push('Full Stack Engineer');
    if (s.some(x => ['machine learning', 'deep learning', 'tensorflow', 'pytorch', 'scikit-learn', 'data science', 'nlp', 'computer vision'].includes(x))) roles.push('AI/ML Engineer');
  }
  if (roles.length === 0) roles.push('Software Engineer', 'Graduate Engineer Trainee');

  extracted.prefRoles = roles;
  extracted.prefLocations = ['Bengaluru', 'Hyderabad', 'Pune', 'Remote', 'Chennai', 'Kochi'];
  extracted.prefJobTypes = ['Full-time', 'Internship'];

  return {
    success: true,
    extractedFieldsCount: count,
    fields: extracted,
  };
}

module.exports = {
  extractTextFromResume,
  parseResumeText,
};
