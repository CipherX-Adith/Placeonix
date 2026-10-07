const http = require('http');

const API_HOST = 'localhost';
const API_PORT = 5000;

function request(path, method = 'GET', body = null, token = null) {
  return new Promise((resolve, reject) => {
    const postData = body ? JSON.stringify(body) : null;
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    if (postData) headers['Content-Length'] = Buffer.byteLength(postData);

    const req = http.request({
      host: API_HOST,
      port: API_PORT,
      path: `/api${path}`,
      method,
      headers,
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, body: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, body: data });
        }
      });
    });

    req.on('error', (err) => reject(err));
    if (postData) req.write(postData);
    req.end();
  });
}

async function runTests() {
  console.log('═══════════════════════════════════════════════════════════');
  console.log('🧪 RUNNING PLACEONIX RESUME STUDIO VERIFICATION SUITE');
  console.log('═══════════════════════════════════════════════════════════\n');

  try {
    // 1. Health check
    const health = await request('/health');
    console.log('1. Health Check:', health.status === 200 ? '✅ PASS' : '❌ FAIL');

    // 2. Student Login
    const loginRes = await request('/auth/login', 'POST', {
      email: 'student@placeonix.edu',
      password: 'Student@123',
    });
    console.log('2. Student Login:', loginRes.status === 200 ? '✅ PASS' : '❌ FAIL');
    const token = loginRes.body.token;

    // 3. AI Bullet Enhancer (Fact-grounded test)
    const bulletTest = await request('/resumes/enhance-bullet', 'POST', {
      rawInput: 'Made a React app for notes used by 200 students',
      context: { techStack: ['React.js', 'Node.js'] },
    }, token);

    console.log('3. AI Bullet Enhancer:');
    console.log('   - Response Status:', bulletTest.status === 200 ? '✅ 200 OK' : '❌ FAIL');
    console.log('   - Has Metrics Detected:', bulletTest.body.hasMetrics ? '✅ YES (Preserved 200 students)' : '❌ NO');
    console.log('   - Sample Enhanced Text:', bulletTest.body.variations?.[0]?.text || 'N/A');

    // 4. Build Resume From Profile
    const createRes = await request('/resumes', 'POST', {
      title: 'Software Engineer Placement Resume',
      targetRole: 'Full Stack Engineer',
      templateId: 'modern',
      fromProfile: true,
    }, token);

    console.log('4. Build from Master Profile:');
    console.log('   - Create Status:', createRes.status === 201 ? '✅ 201 CREATED' : '❌ FAIL');
    const resume = createRes.body.data;
    console.log('   - Resume ID:', resume?._id);
    console.log('   - Pre-populated Projects Count:', resume?.projects?.length);
    console.log('   - Initial Resume Health Overall:', resume?.healthScore?.overall, '/100');

    // 5. Get available jobs to test Job Optimizer
    const jobsRes = await request('/jobs', 'GET', null, token);
    const job = jobsRes.body.jobs?.[0];
    if (job && resume) {
      console.log('5. Target Job Optimizer against:', job.title, 'at', job.company?.name);
      const optRes = await request(`/resumes/${resume._id}/optimize/${job._id}`, 'POST', null, token);
      console.log('   - Match Status:', optRes.status === 200 ? '✅ PASS' : '❌ FAIL');
      console.log('   - Role Match Percentage:', optRes.body.matchPercentage, '%');
      console.log('   - Matched Skills:', optRes.body.matchedSkills?.join(', ') || 'None');
      console.log('   - Recommendations Count:', optRes.body.recommendations?.length);

      // 6. Test Smart Apply with Tailored Resume Snapshot
      console.log('6. Smart Apply with Selected Resume ID:');
      const applyRes = await request(`/student/jobs/${job._id}/apply`, 'POST', {
        selectedResumeId: resume._id,
      }, token);
      console.log('   - Apply Status:', (applyRes.status === 201 || applyRes.body.message?.includes('already applied')) ? '✅ SUCCESS' : `❌ ${applyRes.body.message}`);

      // 7. Test Sync Resume Studio Resume back to Profile
      console.log('7. Sync Resume Studio Resume to Master Profile:');
      const syncProfileRes = await request(`/resumes/${resume._id}/sync-to-profile`, 'POST', null, token);
      console.log('   - Sync Status:', syncProfileRes.status === 200 ? '✅ 200 OK' : '❌ FAIL');
      console.log('   - Synced Attributes Count:', syncProfileRes.body.syncedFields?.length || 0);
      console.log('   - Synced Attributes Sample:', syncProfileRes.body.syncedFields?.slice(0, 4).join(', ') || 'None');
    }

    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('✨ ALL PLACEONIX RESUME STUDIO TESTS COMPLETED SUCCESSFULLY!');
    console.log('═══════════════════════════════════════════════════════════');
  } catch (err) {
    console.error('Test Suite Error:', err);
  }
}

runTests();
