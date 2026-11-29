const mongoose = require('mongoose');
const Resume = require('../models/Resume');
const StudentProfile = require('../models/StudentProfile');
const Job = require('../models/Job');
const User = require('../models/User');
const {
  enhanceBullet,
  evaluateResumeHealth,
  optimizeForJob,
  tailorForCustomRole,
  ROLE_PROFILES,
} = require('../utils/aiResumeStudio');

/**
 * @desc    Get all resumes for the logged-in student
 * @route   GET /api/resumes
 * @access  Private (Student only)
 */
exports.getResumes = async (req, res, next) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id });
    if (profile?.resumeUrl?.startsWith('/uploads/')) {
      let uploaded = await Resume.findOne({ student: req.user._id, fileUrl: profile.resumeUrl });
      if (!uploaded) {
        const hasPrimary = await Resume.exists({ student: req.user._id, isPrimary: true });
        uploaded = await Resume.create({
          student: req.user._id,
          sourceType: 'uploaded',
          title: profile.resumeOriginalName || 'Uploaded Resume',
          targetRole: profile.preferences?.roles?.[0] || 'General Resume',
          fileUrl: profile.resumeUrl,
          originalFileName: profile.resumeOriginalName || '',
          isPrimary: !hasPrimary,
          personalInfo: {
            fullName: req.user.name || '',
            email: req.user.email || '',
            phone: profile.phone || '',
            linkedin: profile.linkedin || '',
            github: profile.github || '',
            summary: profile.bio || '',
          },
          education: profile.college || profile.cgpa ? [{
            institution: profile.college || '',
            fieldOfStudy: profile.branch || '',
            cgpa: profile.cgpa ? `${profile.cgpa} / 10` : '',
            passingYear: profile.passingYear ? String(profile.passingYear) : '',
          }] : [],
          skillsCategorized: profile.skills?.length ? [{ category: 'Skills from profile', skills: profile.skills }] : [],
        });
        if (!hasPrimary) {
          profile.primaryResume = uploaded._id;
          await profile.save();
        }
      }
    }
    const resumes = await Resume.find({ student: req.user._id }).sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: resumes.length,
      data: resumes,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Get single resume by ID
 * @route   GET /api/resumes/:id
 * @access  Private (Student & Recruiters via Application)
 */
exports.getResumeById = async (req, res, next) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found',
      });
    }

    // Students can only view their own resumes; recruiters/admins can view if authorized
    if (req.user.role === 'student' && resume.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this resume',
      });
    }

    res.status(200).json({
      success: true,
      data: resume,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Create new resume (with optional "Build from Profile" auto-population)
 * @route   POST /api/resumes
 * @access  Private (Student)
 */
exports.createResume = async (req, res, next) => {
  try {
    const {
      title = 'General Resume',
      targetRole = 'Software Engineer',
      templateId = 'modern',
      accentColor = '#2563eb',
      fromProfile = false,
      customData = {},
    } = req.body;

    let resumeData = {
      student: req.user._id,
      title,
      targetRole,
      templateId,
      accentColor,
      status: 'active',
      version: 1,
      selectedSections: {
        summary: true,
        education: true,
        skills: true,
        projects: true,
        experience: true,
        achievements: true,
        certifications: true,
        leadership: false,
      },
      personalInfo: {
        fullName: req.user.name || '',
        email: req.user.email || '',
        phone: '',
        location: '',
        linkedin: '',
        github: '',
        portfolio: '',
        summary: '',
      },
      education: [],
      skillsCategorized: [],
      projects: [],
      experience: [],
      achievements: [],
      certifications: [],
      leadership: [],
    };

    // Auto-populate from Master Student Profile if requested
    if (fromProfile) {
      const profile = await StudentProfile.findOne({ user: req.user._id });
      if (profile) {
        resumeData.personalInfo.phone = profile.phone || '';
        resumeData.personalInfo.linkedin = profile.linkedin || '';
        resumeData.personalInfo.github = profile.github || '';
        resumeData.personalInfo.summary = profile.bio || '';

        if (profile.college || profile.cgpa) {
          resumeData.education.push({
            institution: profile.college || '',
            degree: '',
            fieldOfStudy: profile.branch || '',
            cgpa: profile.cgpa ? `${profile.cgpa} / 10` : '',
            passingYear: profile.passingYear ? String(profile.passingYear) : '',
            coursework: '',
          });
        }

        // Categorize master profile skills intelligently
        const masterSkills = Array.isArray(profile.skills) ? profile.skills : [];
        const languages = [];
        const frameworks = [];
        const toolsAndDb = [];

        const langKeywords = ['java', 'python', 'c++', 'c', 'javascript', 'typescript', 'go', 'rust', 'ruby', 'php', 'swift', 'kotlin', 'c#'];
        const frameKeywords = ['react', 'node', 'express', 'spring', 'django', 'flask', 'next', 'vue', 'angular', 'bootstrap', 'tailwind'];

        masterSkills.forEach((sk) => {
          const sLower = sk.toLowerCase().trim();
          if (langKeywords.some((k) => sLower.includes(k))) {
            languages.push(sk);
          } else if (frameKeywords.some((k) => sLower.includes(k))) {
            frameworks.push(sk);
          } else {
            toolsAndDb.push(sk);
          }
        });

        resumeData.skillsCategorized = [
          ...(languages.length ? [{ category: 'Programming Languages', skills: languages }] : []),
          ...(frameworks.length ? [{ category: 'Frameworks & Web Technologies', skills: frameworks }] : []),
          ...(toolsAndDb.length ? [{ category: 'Databases & Tools', skills: toolsAndDb }] : []),
        ];
      }
    } else if (customData && Object.keys(customData).length > 0) {
      resumeData = { ...resumeData, ...customData };
    }

    // Compute initial Placeonix Resume Health score
    resumeData.healthScore = evaluateResumeHealth(resumeData);

    const resume = await Resume.create(resumeData);

    res.status(201).json({
      success: true,
      message: 'Resume created successfully in Placeonix Resume Studio',
      data: resume,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Update resume details and recalculate health score
 * @route   PUT /api/resumes/:id
 * @access  Private (Student)
 */
exports.updateResume = async (req, res, next) => {
  try {
    let resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found',
      });
    }

    if (resume.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this resume',
      });
    }

    // Merge updates
    const updates = { ...req.body };
    delete updates._id;
    delete updates.student;

    // Increment version
    updates.version = (resume.version || 1) + 1;

    // Recalculate health
    const mergedData = { ...resume.toObject(), ...updates };
    updates.healthScore = evaluateResumeHealth(mergedData);

    resume = await Resume.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Resume saved and evaluated',
      data: resume,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Delete resume
 * @route   DELETE /api/resumes/:id
 * @access  Private (Student)
 */
exports.deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found',
      });
    }

    if (resume.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this resume',
      });
    }

    await resume.deleteOne();
    if (resume.isPrimary) {
      const replacement = await Resume.findOne({ student: req.user._id, status: 'active' }).sort({ updatedAt: -1 });
      await Resume.updateMany({ student: req.user._id }, { $set: { isPrimary: false } });
      if (replacement) {
        replacement.isPrimary = true;
        await replacement.save();
        await StudentProfile.findOneAndUpdate({ user: req.user._id }, {
          primaryResume: replacement._id,
          resumeUrl: replacement.sourceType === 'uploaded' ? replacement.fileUrl : `/api/resumes/${replacement._id}/view`,
          resumeOriginalName: replacement.sourceType === 'uploaded' ? replacement.originalFileName : `${replacement.title || 'Resume'}.pdf`,
        });
      } else {
        await StudentProfile.findOneAndUpdate({ user: req.user._id, primaryResume: resume._id }, {
          $set: { primaryResume: null, resumeUrl: '', resumeOriginalName: '' },
        });
      }
    }

    res.status(200).json({
      success: true,
      message: 'Resume removed successfully',
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Duplicate an existing resume for a new target role
 * @route   POST /api/resumes/:id/duplicate
 * @access  Private (Student)
 */
exports.duplicateResume = async (req, res, next) => {
  try {
    const original = await Resume.findById(req.params.id);

    if (!original) {
      return res.status(404).json({
        success: false,
        message: 'Original resume not found',
      });
    }

    if (original.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    const copyData = original.toObject();
    delete copyData._id;
    delete copyData.createdAt;
    delete copyData.updatedAt;

    copyData.title = req.body.title || `${original.title} (Copy)`;
    copyData.targetRole = req.body.targetRole || original.targetRole;
    copyData.templateId = req.body.templateId || original.templateId;
    copyData.sourceType = 'studio';
    copyData.fileUrl = '';
    copyData.originalFileName = '';
    copyData.sourceResume = original._id;
    copyData.isPrimary = false;
    copyData.version = 1;
    if (req.body.jobId && mongoose.Types.ObjectId.isValid(req.body.jobId)) {
      const job = await Job.findById(req.body.jobId).select('_id');
      if (job) copyData.lastOptimizedJob = job._id;
    }
    copyData.healthScore = evaluateResumeHealth(copyData);

    const newResume = await Resume.create(copyData);

    res.status(201).json({
      success: true,
      message: 'Resume duplicated successfully',
      data: newResume,
    });
  } catch (err) {
    next(err);
  }
};

exports.createEditableCopy = async (req, res, next) => {
  try {
    const source = await Resume.findOne({ _id: req.params.id, student: req.user._id, sourceType: 'uploaded' });
    if (!source) return res.status(404).json({ success: false, message: 'Uploaded profile resume not found' });

    const copy = source.toObject();
    delete copy._id;
    delete copy.createdAt;
    delete copy.updatedAt;
    copy.sourceType = 'studio';
    copy.sourceResume = source._id;
    copy.fileUrl = '';
    copy.originalFileName = '';
    copy.isPrimary = false;
    copy.status = 'active';
    copy.version = 1;
    copy.title = req.body.title || `${source.title || 'Uploaded Resume'} — Editable Copy`;
    copy.targetRole = req.body.targetRole || source.targetRole || 'General Resume';
    copy.healthScore = evaluateResumeHealth(copy);
    const resume = await Resume.create(copy);
    res.status(201).json({ success: true, message: 'Editable studio copy created. Your uploaded original is unchanged.', data: resume });
  } catch (err) { next(err); }
};

exports.setPrimaryResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, student: req.user._id, status: 'active' });
    if (!resume) return res.status(404).json({ success: false, message: 'Resume not found or archived' });

    await Resume.updateMany({ student: req.user._id }, { $set: { isPrimary: false } });
    resume.isPrimary = true;
    await resume.save();
    const profile = await StudentProfile.findOneAndUpdate(
      { user: req.user._id },
      { $set: {
        primaryResume: resume._id,
        resumeUrl: resume.sourceType === 'uploaded' ? resume.fileUrl : `/api/resumes/${resume._id}/view`,
        resumeOriginalName: resume.sourceType === 'uploaded' ? resume.originalFileName : `${resume.title || 'Resume'}.pdf`,
      } },
      { new: true }
    );

    res.status(200).json({ success: true, message: 'Profile resume updated. New applications will use this resume by default.', data: resume, profile });
  } catch (err) { next(err); }
};

/**
 * @desc    AI Action-Verb & Fact-Grounded Bullet Enhancer
 * @route   POST /api/resumes/enhance-bullet
 * @access  Private (Student)
 */
exports.enhanceBulletPoint = async (req, res, next) => {
  try {
    const { rawInput, context = {} } = req.body;

    if (!rawInput) {
      return res.status(400).json({
        success: false,
        message: 'Input text is required for AI enhancement.',
      });
    }

    const result = enhanceBullet(rawInput, context);

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Optimize Resume against a Target Placeonix Job
 * @route   POST /api/resumes/:id/optimize/:jobId
 * @access  Private (Student)
 */
exports.optimizeResumeAgainstJob = async (req, res, next) => {
  try {
    const [resume, job] = await Promise.all([
      Resume.findById(req.params.id),
      Job.findById(req.params.jobId).populate('company', 'name location'),
    ]);

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }
    if (!job) {
      return res.status(404).json({ success: false, message: 'Target Job not found' });
    }

    if (resume.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const optimization = optimizeForJob(resume, job);

    // Track last optimized job on resume
    resume.lastOptimizedJob = job._id;
    await resume.save();

    res.status(200).json(optimization);
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Import/Populate structured resume data from Student Master Profile
 * @route   GET /api/resumes/import-from-profile
 * @access  Private (Student)
 */
exports.importFromProfile = async (req, res, next) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id });
    const user = req.user;

    const resumeData = {
      title: 'Profile Master Resume',
      targetRole: profile?.preferences?.roles?.[0] || 'Software Development Engineer',
      templateId: 'modern',
      accentColor: '#2563eb',
      personalInfo: {
        fullName: user.name || '',
        email: user.email || '',
        phone: profile?.phone || '',
        location: profile?.preferences?.locations?.[0] || 'India',
        linkedin: profile?.linkedin || '',
        github: profile?.github || '',
        portfolio: '',
      summary: profile?.bio || '',
      },
      education: [],
      skillsCategorized: [],
      projects: [],
      experience: [],
      achievements: [],
      certifications: [],
      leadership: [],
    };

    // Education
    if (profile?.college || profile?.cgpa) {
      resumeData.education.push({
        institution: profile.college || '',
        degree: '',
        fieldOfStudy: profile.branch || '',
        cgpa: profile.cgpa ? `${profile.cgpa} / 10` : '',
        passingYear: profile.passingYear ? String(profile.passingYear) : '',
        coursework: '',
      });
    }

    // Categorize skills intelligently
    const masterSkills = Array.isArray(profile?.skills) ? profile.skills : [];
    const languages = [];
    const frameworks = [];
    const toolsAndDb = [];

    const langKeywords = ['java', 'python', 'c++', 'c', 'javascript', 'typescript', 'go', 'rust', 'ruby', 'php', 'swift', 'kotlin', 'c#', 'sql', 'html', 'css'];
    const frameKeywords = ['react', 'node', 'express', 'spring', 'django', 'flask', 'next', 'vue', 'angular', 'bootstrap', 'tailwind', 'redux'];

    masterSkills.forEach((sk) => {
      const sLower = sk.toLowerCase().trim();
      if (langKeywords.some((k) => sLower === k || sLower.includes(k))) {
        languages.push(sk);
      } else if (frameKeywords.some((k) => sLower.includes(k))) {
        frameworks.push(sk);
      } else {
        toolsAndDb.push(sk);
      }
    });

    resumeData.skillsCategorized = [
      ...(languages.length ? [{ category: 'Programming Languages', skills: languages }] : []),
      ...(frameworks.length ? [{ category: 'Frameworks & Web Technologies', skills: frameworks }] : []),
      ...(toolsAndDb.length ? [{ category: 'Databases & Cloud Tools', skills: toolsAndDb }] : []),
    ];

    res.status(200).json({
      success: true,
      message: 'Profile data retrieved successfully for Resume Studio',
      data: resumeData,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Tailor Active Resume for a specific Target Job Title / Custom Requirements
 * @route   POST /api/resumes/:id/tailor-for-role
 * @access  Private (Student)
 */
exports.tailorResumeForRole = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, student: req.user._id });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    const { targetRole, customJobDescription = '', jobSkills = [] } = req.body;

    const tailoringResult = tailorForCustomRole(resume, targetRole, customJobDescription, jobSkills);

    res.status(200).json(tailoringResult);
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Sync and Upload Resume directly into Student Master Profile
 * @route   POST /api/resumes/:id/sync-to-profile
 * @access  Private (Student)
 */
exports.syncResumeToProfile = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, student: req.user._id });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    const updateData = {};
    const syncedFields = [];

    // Set this resume as Primary / Active
    await Resume.updateMany({ student: req.user._id }, { $set: { isPrimary: false } });
    resume.isPrimary = true;
    resume.sourceType = 'studio';
    resume.fileUrl = '';
    resume.originalFileName = '';
    await resume.save();

    // 1. Name & Contact
    if (resume.personalInfo?.fullName) {
      await User.findByIdAndUpdate(req.user._id, { name: resume.personalInfo.fullName.trim() });
      syncedFields.push('Full Name');
    }
    if (resume.personalInfo?.phone) {
      updateData.phone = resume.personalInfo.phone.trim();
      syncedFields.push('Phone Number');
    }
    if (resume.personalInfo?.linkedin) {
      updateData.linkedin = resume.personalInfo.linkedin.trim();
      syncedFields.push('LinkedIn Profile');
    }
    if (resume.personalInfo?.github) {
      updateData.github = resume.personalInfo.github.trim();
      syncedFields.push('GitHub Profile');
    }

    // 2. Summary / Bio
    const bioText = resume.personalInfo?.summary || resume.summary || '';
    if (bioText) {
      updateData.bio = bioText.trim();
      syncedFields.push('Professional Bio');
    }

    // 3. Education
    if (Array.isArray(resume.education) && resume.education.length > 0) {
      const primaryEdu = resume.education[0];
      if (primaryEdu.institution) {
        updateData.college = primaryEdu.institution.trim();
        syncedFields.push('College / University');
      }
      if (primaryEdu.cgpa || primaryEdu.gpa) {
        const rawGpa = (primaryEdu.cgpa || primaryEdu.gpa || '').toString().replace(/[^0-9.]/g, '');
        const numGpa = parseFloat(rawGpa);
        if (!isNaN(numGpa) && numGpa > 0) {
          updateData.cgpa = numGpa > 10 ? +(numGpa / 10).toFixed(2) : +numGpa.toFixed(2);
          syncedFields.push('CGPA');
        }
      }
      if (primaryEdu.passingYear || primaryEdu.graduationYear) {
        const rawYear = (primaryEdu.passingYear || primaryEdu.graduationYear || '').toString();
        const year = parseInt(rawYear, 10);
        if (!isNaN(year) && year >= 2020 && year <= 2035) {
          updateData.passingYear = year;
          syncedFields.push('Passing Year');
        }
      }

      // Branch matching
      const branchCandidate = (primaryEdu.fieldOfStudy || primaryEdu.degree || '').toLowerCase();
      const validBranches = [
        'Computer Science and Engineering',
        'Information Technology',
        'Electronics and Communication Engineering',
        'Electrical and Electronics Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Artificial Intelligence & Data Science',
      ];
      for (const vb of validBranches) {
        const vbl = vb.toLowerCase();
        if (
          branchCandidate.includes(vbl) ||
          (branchCandidate.includes('computer') && vb.includes('Computer Science')) ||
          ((branchCandidate.includes('ai') || branchCandidate.includes('artificial')) && vb.includes('Artificial Intelligence')) ||
          ((branchCandidate.includes('electronics') || branchCandidate.includes('ece')) && vb.includes('Electronics and Communication')) ||
          ((branchCandidate.includes('mechanical') || branchCandidate.includes('mech')) && vb.includes('Mechanical')) ||
          ((branchCandidate.includes('it') || branchCandidate.includes('information tech')) && vb.includes('Information Technology')) ||
          (branchCandidate.includes('civil') && vb.includes('Civil'))
        ) {
          updateData.branch = vb;
          syncedFields.push('Branch');
          break;
        }
      }
    }

    // 4. Skills Aggregation
    const gatheredSkills = new Set();
    if (Array.isArray(resume.skillsCategorized)) {
      resume.skillsCategorized.forEach(cat => {
        if (Array.isArray(cat.skills)) {
          cat.skills.forEach(s => {
            if (typeof s === 'string' && s.trim()) gatheredSkills.add(s.trim());
          });
        }
      });
    }
    if (resume.skills && typeof resume.skills === 'object') {
      const catKeys = ['languages', 'frameworks', 'tools', 'databases', 'core'];
      catKeys.forEach(k => {
        if (Array.isArray(resume.skills[k])) {
          resume.skills[k].forEach(s => {
            if (typeof s === 'string' && s.trim()) gatheredSkills.add(s.trim());
          });
        }
      });
    }
    if (Array.isArray(resume.projects)) {
      resume.projects.forEach(p => {
        const stack = p.techStack || p.technologies || [];
        if (Array.isArray(stack)) {
          stack.forEach(t => {
            if (typeof t === 'string' && t.trim()) gatheredSkills.add(t.trim());
          });
        }
      });
    }
    if (gatheredSkills.size > 0) {
      updateData.skills = Array.from(gatheredSkills);
      syncedFields.push(`${gatheredSkills.size} Technical Skills`);
    }

    // 5. Target Role / Preferences
    if (resume.targetRole) {
      updateData['preferences.roles'] = [resume.targetRole.trim()];
      syncedFields.push('Target Role');
    }
    if (resume.personalInfo?.location) {
      updateData['preferences.locations'] = [resume.personalInfo.location.trim()];
    }

    // 6. Direct Resume Attachment to Profile for Job Applications
    const resumeViewUrl = `/api/resumes/${resume._id}/view`;
    updateData.resumeUrl = resumeViewUrl;
    updateData.resumeOriginalName = `${resume.title || 'Studio-Resume'}.pdf`;
    updateData.primaryResume = resume._id;
    syncedFields.push('Active Profile Resume & Viewable Link');

    // Update profile
    const existingProfile = await StudentProfile.findOne({ user: req.user._id });
    const rollNo = updateData.rollNo || existingProfile?.rollNo;
    const phone = updateData.phone || existingProfile?.phone;
    const branch = updateData.branch || existingProfile?.branch;
    const cgpa = updateData.cgpa || existingProfile?.cgpa;
    const passingYear = updateData.passingYear || existingProfile?.passingYear;
    updateData.isProfileComplete = Boolean(rollNo && phone && branch && cgpa && passingYear);

    const updatedProfile = await StudentProfile.findOneAndUpdate(
      { user: req.user._id },
      { $set: updateData },
      { new: true, upsert: true, runValidators: true }
    ).populate('user', 'name email role');

    res.status(200).json({
      success: true,
      message: `Successfully uploaded and synced "${resume.title}" directly to your Master Profile!`,
      syncedFields,
      resumeUrl: resumeViewUrl,
      profile: updatedProfile,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Render Full-Fidelity Printable/Viewable HTML of Resume for Recruiters & Students
 * @route   GET /api/resumes/:id/view
 * @access  Public / Authorized
 */
exports.viewResumeRendered = async (req, res, next) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).send('<h2>Resume not found</h2>');
    }

    const p = resume.personalInfo || {};
    const accent = resume.accentColor || '#2563eb';

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(resume.title || 'Resume')} – ${escapeHtml(p.fullName || 'Candidate')}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root { --accent: ${accent}; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', -apple-system, sans-serif; color: #1e293b; background: #f8fafc; padding: 30px 16px; line-height: 1.5; }
    .resume-sheet { max-width: 850px; margin: 0 auto; background: #ffffff; padding: 44px 48px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); }
    .header-top { border-bottom: 2px solid var(--accent); padding-bottom: 16px; margin-bottom: 24px; }
    .full-name { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 28px; font-weight: 800; color: #0f172a; margin-bottom: 4px; }
    .target-role { font-size: 16px; font-weight: 600; color: var(--accent); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px; }
    .contact-row { display: flex; flex-wrap: wrap; gap: 14px; font-size: 13px; color: #475569; }
    .contact-row a { color: var(--accent); text-decoration: none; font-weight: 500; }
    .section-block { margin-bottom: 22px; }
    .section-title { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 700; color: #0f172a; text-transform: uppercase; letter-spacing: 0.8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 12px; }
    .summary-text { font-size: 13.5px; color: #334155; line-height: 1.6; }
    .edu-item, .proj-item, .exp-item { margin-bottom: 14px; }
    .item-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 3px; }
    .item-title { font-weight: 700; font-size: 14px; color: #0f172a; }
    .item-meta { font-size: 12.5px; color: #64748b; font-weight: 500; }
    .item-sub { font-size: 13px; color: var(--accent); font-weight: 600; margin-bottom: 5px; }
    .item-bullets { padding-left: 18px; font-size: 13px; color: #334155; margin-top: 5px; }
    .item-bullets li { margin-bottom: 4px; line-height: 1.5; }
    .skill-cat-row { margin-bottom: 8px; font-size: 13px; }
    .skill-cat-label { font-weight: 700; color: #0f172a; display: inline-block; width: 170px; }
    .skill-tags { display: inline-flex; flex-wrap: wrap; gap: 6px; }
    .skill-pill { background: #f1f5f9; padding: 2px 8px; border-radius: 4px; font-size: 12px; font-weight: 500; color: #334155; }
    .action-bar { max-width: 850px; margin: 0 auto 16px auto; display: flex; justify-content: space-between; align-items: center; }
    .print-btn { background: var(--accent); color: #ffffff; border: none; padding: 8px 18px; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 13px; }
    @media print {
      body { background: #ffffff; padding: 0; }
      .action-bar { display: none; }
      .resume-sheet { box-shadow: none; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="action-bar">
    <span style="font-size:13px;color:#64748b;">✨ Placeonix Resume Studio Live View</span>
    <button class="print-btn" onclick="window.print()">🖨️ Print / Save as PDF</button>
  </div>
  <div class="resume-sheet">
    <div class="header-top">
      <h1 class="full-name">${escapeHtml(p.fullName || 'Student Candidate')}</h1>
      <div class="target-role">${escapeHtml(resume.targetRole || 'Software Engineer')}</div>
      <div class="contact-row">
        ${p.email ? `<span>✉️ ${escapeHtml(p.email)}</span>` : ''}
        ${p.phone ? `<span>📞 ${escapeHtml(p.phone)}</span>` : ''}
        ${p.location ? `<span>📍 ${escapeHtml(p.location)}</span>` : ''}
        ${p.linkedin ? `<a href="${escapeHtml(p.linkedin)}" target="_blank">🔗 LinkedIn</a>` : ''}
        ${p.github ? `<a href="${escapeHtml(p.github)}" target="_blank">🐙 GitHub</a>` : ''}
      </div>
    </div>

    ${p.summary ? `
    <div class="section-block">
      <div class="section-title">Professional Summary</div>
      <p class="summary-text">${escapeHtml(p.summary)}</p>
    </div>` : ''}

    ${Array.isArray(resume.skillsCategorized) && resume.skillsCategorized.length > 0 ? `
    <div class="section-block">
      <div class="section-title">Technical Skills</div>
      ${resume.skillsCategorized.map(sc => `
        <div class="skill-cat-row">
          <span class="skill-cat-label">${escapeHtml(sc.category)}:</span>
          <div class="skill-tags">
            ${(sc.skills || []).map(s => `<span class="skill-pill">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>
      `).join('')}
    </div>` : ''}

    ${Array.isArray(resume.projects) && resume.projects.length > 0 ? `
    <div class="section-block">
      <div class="section-title">Technical Projects</div>
      ${resume.projects.map(proj => `
        <div class="proj-item">
          <div class="item-header">
            <div class="item-title">${escapeHtml(proj.title)} ${proj.role ? `<span style="font-weight:400;color:#64748b;">| ${escapeHtml(proj.role)}</span>` : ''}</div>
            <div class="item-meta">${Array.isArray(proj.techStack) ? proj.techStack.join(', ') : ''}</div>
          </div>
          ${proj.description ? `<p style="font-size:13px;color:#475569;margin-bottom:4px;">${escapeHtml(proj.description)}</p>` : ''}
          ${Array.isArray(proj.bullets) && proj.bullets.length > 0 ? `
          <ul class="item-bullets">
            ${proj.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}
          </ul>` : ''}
        </div>
      `).join('')}
    </div>` : ''}

    ${Array.isArray(resume.education) && resume.education.length > 0 ? `
    <div class="section-block">
      <div class="section-title">Education</div>
      ${resume.education.map(edu => `
        <div class="edu-item">
          <div class="item-header">
            <div class="item-title">${escapeHtml(edu.institution)}</div>
            <div class="item-meta">${escapeHtml(edu.passingYear || '')}</div>
          </div>
          <div class="item-sub">${escapeHtml(edu.degree || '')} ${edu.fieldOfStudy ? `– ${escapeHtml(edu.fieldOfStudy)}` : ''}</div>
          ${edu.cgpa ? `<div style="font-size:12.5px;color:#334155;"><strong>CGPA:</strong> ${escapeHtml(edu.cgpa)}</div>` : ''}
        </div>
      `).join('')}
    </div>` : ''}
  </div>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html');
    res.status(200).send(html);
  } catch (err) {
    next(err);
  }
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
