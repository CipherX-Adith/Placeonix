const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    sourceType: {
      type: String,
      enum: ['studio', 'uploaded'],
      default: 'studio',
    },
    fileUrl: { type: String, trim: true, default: '' },
    originalFileName: { type: String, trim: true, default: '' },
    sourceResume: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume', default: null },
    title: {
      type: String,
      required: [true, 'Resume title is required'],
      trim: true,
      default: 'General Resume',
    },
    targetRole: {
      type: String,
      trim: true,
      default: 'Software Engineer',
    },
    templateId: {
      type: String,
      enum: ['modern', 'minimal', 'technical', 'executive', 'academic', 'compact'],
      default: 'modern',
    },
    status: {
      type: String,
      enum: ['draft', 'active', 'archived'],
      default: 'active',
    },
    version: {
      type: Number,
      default: 1,
    },
    accentColor: {
      type: String,
      default: '#2563eb', // Indigo / Brand blue
    },
    isPrimary: {
      type: Boolean,
      default: false,
    },
    // Allows toggling which sections are displayed in this specific resume
    selectedSections: {
      summary: { type: Boolean, default: true },
      education: { type: Boolean, default: true },
      skills: { type: Boolean, default: true },
      projects: { type: Boolean, default: true },
      experience: { type: Boolean, default: true },
      achievements: { type: Boolean, default: true },
      certifications: { type: Boolean, default: true },
      leadership: { type: Boolean, default: false },
    },
    personalInfo: {
      fullName: { type: String, trim: true, default: '' },
      email: { type: String, trim: true, default: '' },
      phone: { type: String, trim: true, default: '' },
      location: { type: String, trim: true, default: '' },
      linkedin: { type: String, trim: true, default: '' },
      github: { type: String, trim: true, default: '' },
      portfolio: { type: String, trim: true, default: '' },
      summary: { type: String, trim: true, default: '' },
    },
    education: [
      {
        institution: { type: String, trim: true, default: '' },
        degree: { type: String, trim: true, default: '' },
        fieldOfStudy: { type: String, trim: true, default: '' },
        cgpa: { type: String, trim: true, default: '' },
        passingYear: { type: String, trim: true, default: '' },
        coursework: { type: String, trim: true, default: '' },
      },
    ],
    skillsCategorized: [
      {
        category: { type: String, trim: true, default: 'Technical Skills' },
        skills: [{ type: String, trim: true }],
      },
    ],
    projects: [
      {
        title: { type: String, trim: true, default: '' },
        role: { type: String, trim: true, default: '' },
        techStack: [{ type: String, trim: true }],
        description: { type: String, trim: true, default: '' },
        bullets: [{ type: String, trim: true }],
        liveUrl: { type: String, trim: true, default: '' },
        githubUrl: { type: String, trim: true, default: '' },
      },
    ],
    experience: [
      {
        company: { type: String, trim: true, default: '' },
        role: { type: String, trim: true, default: '' },
        location: { type: String, trim: true, default: '' },
        startDate: { type: String, trim: true, default: '' },
        endDate: { type: String, trim: true, default: '' },
        current: { type: Boolean, default: false },
        bullets: [{ type: String, trim: true }],
      },
    ],
    achievements: [
      {
        title: { type: String, trim: true, default: '' },
        organization: { type: String, trim: true, default: '' },
        date: { type: String, trim: true, default: '' },
        description: { type: String, trim: true, default: '' },
        category: {
          type: String,
          enum: ['hackathon', 'certification', 'award', 'publication', 'coding', 'other'],
          default: 'award',
        },
      },
    ],
    certifications: [
      {
        name: { type: String, trim: true, default: '' },
        issuer: { type: String, trim: true, default: '' },
        issueDate: { type: String, trim: true, default: '' },
        credentialUrl: { type: String, trim: true, default: '' },
      },
    ],
    leadership: [
      {
        role: { type: String, trim: true, default: '' },
        organization: { type: String, trim: true, default: '' },
        description: { type: String, trim: true, default: '' },
      },
    ],
    healthScore: {
      overall: { type: Number, default: 0 },
      atsScore: { type: Number, default: 0 },
      contentQuality: { type: Number, default: 0 },
      completeness: { type: Number, default: 0 },
      suggestions: [{ type: String }],
    },
    lastOptimizedJob: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
