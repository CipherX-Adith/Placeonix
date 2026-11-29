const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getResumes,
  getResumeById,
  createResume,
  updateResume,
  deleteResume,
  duplicateResume,
  enhanceBulletPoint,
  optimizeResumeAgainstJob,
  syncResumeToProfile,
  importFromProfile,
  tailorResumeForRole,
  viewResumeRendered,
  setPrimaryResume,
  createEditableCopy,
} = require('../controllers/resumeController');

// Public / Authorized live view of rendered resume
router.get('/:id/view', viewResumeRendered);

// All subsequent routes require authentication
router.use(protect);

router.get('/import-from-profile', authorize('student'), importFromProfile);

router.route('/')
  .get(authorize('student'), getResumes)
  .post(authorize('student'), createResume);

router.post('/enhance-bullet', authorize('student'), enhanceBulletPoint);

router.route('/:id')
  .get(getResumeById) // Students and recruiters can view via authorized checks
  .put(authorize('student'), updateResume)
  .delete(authorize('student'), deleteResume);

router.post('/:id/duplicate', authorize('student'), duplicateResume);
router.post('/:id/editable-copy', authorize('student'), createEditableCopy);
router.post('/:id/set-primary', authorize('student'), setPrimaryResume);
router.post('/:id/optimize/:jobId', authorize('student'), optimizeResumeAgainstJob);
router.post('/:id/tailor-for-role', authorize('student'), tailorResumeForRole);
router.post('/:id/sync-to-profile', authorize('student'), syncResumeToProfile);

module.exports = router;
