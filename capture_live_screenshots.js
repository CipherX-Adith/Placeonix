const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const SCREENSHOT_DIR = path.join(__dirname, 'real_screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function loginAndCapture() {
  console.log('Launching headless Chrome...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 2 },
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // Helper to log in via API directly inside page context
  async function apiLogin(email, password, targetUrl) {
    await page.goto('http://localhost:5000/login', { waitUntil: 'networkidle2' });
    const success = await page.evaluate(async (em, pw) => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: em, password: pw })
        });
        const data = await res.json();
        if (data.success && data.token) {
          localStorage.setItem('placeonix_token', data.token);
          localStorage.setItem('placeonix_user', JSON.stringify(data.user));
          localStorage.setItem('placeonix_last_active', Date.now().toString());
          return true;
        }
        return false;
      } catch (e) {
        return false;
      }
    }, email, password);

    if (success) {
      await page.goto(`http://localhost:5000/${targetUrl}`, { waitUntil: 'networkidle2' });
      await new Promise(r => setTimeout(r, 2000));
    } else {
      console.error(`Failed API login for ${email}`);
    }
  }

  // 1. Landing Page
  console.log('1. Capturing Landing Page...');
  await page.goto('http://localhost:5000/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01_landing_hero.png') });

  // 2. Student Dashboard Views (Rahul Sharma)
  console.log('2. Logging in as Student (Rahul Sharma)...');
  await apiLogin('rahul.sharma@placeonix.edu', 'student123', 'student-dashboard');
  console.log('Capturing Student Dashboard Overview...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02_student_dashboard.png') });

  console.log('Capturing Student Discover / Jobs Feed...');
  await page.evaluate(() => window.navigateTo('discover'));
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03_student_jobs_feed.png') });

  console.log('Capturing Student Pro Pass & Prep Arena...');
  await page.evaluate(() => window.navigateTo('preparation'));
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04_student_pro_pass.png') });

  console.log('Capturing Student AI Resume Studio...');
  await page.evaluate(() => window.navigateTo('resume-studio'));
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '05_student_resume_studio.png') });

  console.log('Capturing Student Applications Tracker...');
  await page.evaluate(() => window.navigateTo('applications'));
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06_student_applications.png') });

  // 3. Recruiter Dashboard Views (Google India)
  console.log('3. Logging in as Recruiter (Google India)...');
  await apiLogin('recruiter.google@placeonix.com', 'recruiter123', 'recruiter-dashboard');
  console.log('Capturing Recruiter Dashboard...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07_recruiter_dashboard.png') });

  console.log('Capturing Recruiter Applicant Review...');
  await page.evaluate(() => {
    const appTab = document.querySelector('[data-tab="applicants"], #nav-applicants');
    if (appTab) appTab.click();
  });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '08_recruiter_applicants.png') });

  // 4. Admin Placement Analytics Views (TPO Admin)
  console.log('4. Logging in as Admin (TPO Cell)...');
  await apiLogin('admin@placeonix.edu', 'admin123', 'admin-dashboard');
  console.log('Capturing Admin Placement Analytics...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '09_admin_dashboard.png') });

  console.log('Capturing Admin Company Verification Console...');
  await page.evaluate(() => {
    const compTab = document.querySelector('[data-tab="companies"], #nav-companies');
    if (compTab) compTab.click();
  });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, '10_admin_companies.png') });

  console.log('All real server screenshots captured successfully!');
  await browser.close();
}

loginAndCapture().catch(err => {
  console.error('Error capturing screenshots:', err);
  process.exit(1);
});
