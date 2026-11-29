const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const StudentProfile = require('./models/StudentProfile');
const RecruiterProfile = require('./models/RecruiterProfile');
const Company = require('./models/Company');
const Job = require('./models/Job');
const Application = require('./models/Application');
const RecruitmentDrive = require('./models/RecruitmentDrive');
const Notification = require('./models/Notification');

dotenv.config();

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/placeonix';
    console.log(`Connecting to MongoDB at: ${mongoUri}...`);
    await mongoose.connect(mongoUri);

    console.log('🔄 Resetting and seeding fresh Placeonix demo jobs and applications...');

    // Clear existing collections for clean seeding
    await User.deleteMany();
    await StudentProfile.deleteMany();
    await RecruiterProfile.deleteMany();
    await Company.deleteMany();
    await Job.deleteMany();
    await Application.deleteMany();
    await RecruitmentDrive.deleteMany();
    await Notification.deleteMany();

    // ── 1. CREATE PLACEMENT ADMIN ─────────────────────────────
    const admin = await User.create({
      name: 'Dr. Placement Officer',
      email: 'admin@placeonix.edu',
      password: 'admin123',
      role: 'admin',
      isActive: true,
      college: 'Placeonix Institute of Technology',
      designation: 'Head of Training & Placement',
    });

    // ── 2. CREATE 8 TOP COMPANIES ─────────────────────────────
    // ── 2. CREATE 18 TOP GLOBAL COMPANIES ─────────────────────
    const googleCompany = await Company.create({
      name: 'Google India',
      website: 'https://careers.google.com',
      industry: 'Internet & Cloud Technology',
      description: 'Global technology leader specializing in search, cloud computing, artificial intelligence, and operating systems.',
      location: 'Bengaluru / Hyderabad',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const amazonCompany = await Company.create({
      name: 'Amazon Web Services (AWS)',
      website: 'https://amazon.jobs',
      industry: 'E-Commerce & Cloud Infrastructure',
      description: 'The world\'s most comprehensive cloud platform offering distributed computing, database scaling, and logistics.',
      location: 'Bengaluru / Hyderabad / Chennai',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const msftCompany = await Company.create({
      name: 'Microsoft IDC',
      website: 'https://careers.microsoft.com',
      industry: 'Software & Cloud Services',
      description: 'Global developer of software, Azure cloud infrastructure, AI models, and enterprise platforms.',
      location: 'Hyderabad / Noida / Bengaluru',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const gsCompany = await Company.create({
      name: 'Goldman Sachs',
      website: 'https://goldmansachs.com/careers',
      industry: 'Investment Banking & FinTech',
      description: 'Leading global financial institution building high-frequency quantitative systems and financial APIs.',
      location: 'Bengaluru / Hyderabad',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const tcsCompany = await Company.create({
      name: 'Tata Consultancy Services (TCS)',
      website: 'https://www.tcs.com/careers',
      industry: 'IT Services & Digital Transformation',
      description: 'Global IT leader hiring for TCS Prime (9 LPA), TCS Digital (7 LPA), and TCS Ninja cohorts.',
      location: 'Pan India (Mumbai / Pune / Chennai / Delhi)',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const wiproCompany = await Company.create({
      name: 'Wipro Technologies',
      website: 'https://careers.wipro.com',
      industry: 'Enterprise Software & Cloud',
      description: 'Leading global information technology, consulting, and business process services company.',
      location: 'Bengaluru / Pune / Hyderabad',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const infosysCompany = await Company.create({
      name: 'Infosys Limited',
      website: 'https://www.infosys.com/careers',
      industry: 'Digital Services & Consulting',
      description: 'Pioneering next-generation digital services hiring Specialist Programmers (SP) and Digital Specialists (DSE).',
      location: 'Bengaluru / Mysuru / Pune / Hyderabad',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const uberCompany = await Company.create({
      name: 'Uber Technologies',
      website: 'https://uber.com/careers',
      industry: 'Mobility & Distributed Logistics',
      description: 'Transforming global transportation and delivery with real-time distributed routing algorithms.',
      location: 'Bengaluru / Hyderabad',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const adobeCompany = await Company.create({
      name: 'Adobe Systems',
      website: 'https://adobe.com/careers',
      industry: 'Digital Media & Generative AI',
      description: 'Pioneers in digital creativity, Document Cloud, and Firefly Generative AI engineering.',
      location: 'Noida / Bengaluru',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const oracleCompany = await Company.create({
      name: 'Oracle Cloud Infrastructure (OCI)',
      website: 'https://oracle.com/careers',
      industry: 'Enterprise Database & Cloud',
      description: 'Building next-generation autonomous databases and high-performance hyperscale cloud infrastructure.',
      location: 'Bengaluru / Hyderabad / Pune',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const ciscoCompany = await Company.create({
      name: 'Cisco Systems',
      website: 'https://cisco.com/careers',
      industry: 'Networking & Cybersecurity',
      description: 'Global leader in networking, zero-trust cybersecurity, and edge IoT computing systems.',
      location: 'Bengaluru / Chennai',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const salesforceCompany = await Company.create({
      name: 'Salesforce',
      website: 'https://salesforce.com/careers',
      industry: 'Enterprise SaaS & Cloud',
      description: 'World\'s #1 CRM platform powering digital transformation with real-time customer data clouds.',
      location: 'Hyderabad / Bengaluru',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const nvidiaCompany = await Company.create({
      name: 'NVIDIA India',
      website: 'https://nvidia.com/careers',
      industry: 'Accelerated Computing & AI Hardware',
      description: 'World leader in GPU computing, CUDA parallel architecture, and deep neural acceleration.',
      location: 'Bengaluru / Pune / Hyderabad',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const qualcommCompany = await Company.create({
      name: 'Qualcomm India',
      website: 'https://qualcomm.com/careers',
      industry: 'Semiconductor & Wireless Tech',
      description: 'Pioneering 5G/6G modem firmware, Snapdragon SoC architectures, and edge neural processors.',
      location: 'Hyderabad / Bengaluru / Chennai',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const morganStanleyCompany = await Company.create({
      name: 'Morgan Stanley',
      website: 'https://morganstanley.com/careers',
      industry: 'Global Investment Banking Tech',
      description: 'Architecting ultra-low latency algorithmic execution platforms and risk compute clusters.',
      location: 'Mumbai / Bengaluru',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const flipkartCompany = await Company.create({
      name: 'Flipkart & Walmart Global Tech',
      website: 'https://flipkartcareers.com',
      industry: 'E-Commerce & Supply Chain Tech',
      description: 'India\'s leading digital marketplace with hyper-scale supply chain fulfillment tech.',
      location: 'Bengaluru, Karnataka',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const paypalCompany = await Company.create({
      name: 'PayPal India',
      website: 'https://paypal.com/careers',
      industry: 'Digital Payments & Financial Platforms',
      description: 'Global payment technology leader processing trillions of dollars in secure transactions worldwide.',
      location: 'Bengaluru / Chennai',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const cognizantCompany = await Company.create({
      name: 'Cognizant Technology Solutions',
      website: 'https://cognizant.com/careers',
      industry: 'IT Consulting & Enterprise Tech',
      description: 'Global technology consultancy hiring for GenC Next, GenC Elevate, and Cloud transformation tracks.',
      location: 'Chennai / Bengaluru / Kochi / Pune / Kolkata',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    const ltCompany = await Company.create({
      name: 'Larsen & Toubro (L&T Technology Services)',
      website: 'https://ltts.com/careers',
      industry: 'Engineering R&D & Industrial IoT',
      description: 'Specialized ER&D powerhouse engineering smart mobility, industrial automation, and digital twins.',
      location: 'Bengaluru / Mysuru / Mumbai / Vadodara / Chennai',
      verifiedStatus: 'verified',
      createdBy: admin._id,
    });

    // ── 3. CREATE RECRUITERS ──────────────────────────────────
    const googleRecruiter = await User.create({
      name: 'Sarah Jenkins',
      email: 'recruiter.google@placeonix.com',
      password: 'recruiter123',
      role: 'recruiter',
      isActive: true,
      college: 'Google India',
    });
    await RecruiterProfile.create({
      user: googleRecruiter._id,
      company: googleCompany._id,
      designation: 'University Talent Acquisition Lead',
      phone: '+91 98765 43210',
    });

    const amazonRecruiter = await User.create({
      name: 'Ananya Sen',
      email: 'recruiter.amazon@placeonix.com',
      password: 'recruiter123',
      role: 'recruiter',
      isActive: true,
      college: 'Amazon Web Services (AWS)',
    });
    await RecruiterProfile.create({
      user: amazonRecruiter._id,
      company: amazonCompany._id,
      designation: 'Campus Hiring Manager',
      phone: '+91 98765 43212',
    });

    const msftRecruiter = await User.create({
      name: 'Vikram Malhotra',
      email: 'recruiter.msft@placeonix.com',
      password: 'recruiter123',
      role: 'recruiter',
      isActive: true,
      college: 'Microsoft IDC',
    });
    await RecruiterProfile.create({
      user: msftRecruiter._id,
      company: msftCompany._id,
      designation: 'Senior Technical Recruiter',
      phone: '+91 98765 43211',
    });

    const tcsRecruiter = await User.create({
      name: 'Pooja Deshmukh',
      email: 'recruiter.tcs@placeonix.com',
      password: 'recruiter123',
      role: 'recruiter',
      isActive: true,
      college: 'Tata Consultancy Services',
    });
    await RecruiterProfile.create({
      user: tcsRecruiter._id,
      company: tcsCompany._id,
      designation: 'National Campus Recruitment Lead',
      phone: '+91 98765 43215',
    });

    const gsRecruiter = await User.create({
      name: 'Rohan Joshi',
      email: 'recruiter.gs@placeonix.com',
      password: 'recruiter123',
      role: 'recruiter',
      isActive: true,
      college: 'Goldman Sachs',
    });
    await RecruiterProfile.create({
      user: gsRecruiter._id,
      company: gsCompany._id,
      designation: 'Engineering Recruitment Lead',
      phone: '+91 98765 43213',
    });

    // ── 4. CREATE CAMPUS RECRUITMENT DRIVES ────────────────────
    const driveGoogle = await RecruitmentDrive.create({
      title: 'Google India – SDE & Cloud Campus Drive 2026',
      description: 'Flagship on-campus recruitment drive by Google India for Software Development Engineers and Cloud Platform roles.',
      academicYear: '2025-2026',
      company: googleCompany._id,
      venue: 'Campus Tech Auditorium & Online Labs',
      location: 'Placeonix Main Campus / Hybrid',
      startDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // in 3 days
      endDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
      eligibleBranches: [
        'Computer Science and Engineering',
        'Information Technology',
        'Artificial Intelligence & Data Science',
      ],
      minCgpa: 7.5,
      coordinatorName: 'Dr. Placement Officer (Head of Placements)',
      createdBy: admin._id,
      status: 'upcoming',
    });

    const driveAmazon = await RecruitmentDrive.create({
      title: 'Amazon AWS – National Campus Code Challenge',
      description: 'National recruitment drive for Amazon Web Services (AWS) SDE-1, Cloud Solutions, and Systems Engineering.',
      academicYear: '2025-2026',
      company: amazonCompany._id,
      venue: 'Online Assessment Labs & CS Dept Block',
      location: 'Online Assessment / Hybrid',
      startDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), // in 6 days
      endDate: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000),
      eligibleBranches: [
        'Computer Science and Engineering',
        'Information Technology',
        'Electronics and Communication Engineering',
        'Artificial Intelligence & Data Science',
      ],
      minCgpa: 7.0,
      coordinatorName: 'Prof. Ananya Sen (Coordinator)',
      createdBy: admin._id,
      status: 'upcoming',
    });

    const driveMsft = await RecruitmentDrive.create({
      title: 'Microsoft IDC – Azure Systems On-Campus Drive',
      description: 'On-campus placement drive for Microsoft India Development Center (IDC) - Core Cloud & Systems Engineer roles.',
      academicYear: '2025-2026',
      company: msftCompany._id,
      venue: 'CS Dept Block A – Smart Seminar Hall',
      location: 'Placeonix Engineering Campus',
      startDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), // in 12 days
      endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      eligibleBranches: [
        'Computer Science and Engineering',
        'Information Technology',
        'Artificial Intelligence & Data Science',
      ],
      minCgpa: 7.0,
      coordinatorName: 'Placement Cell',
      createdBy: admin._id,
      status: 'upcoming',
    });

    const driveGs = await RecruitmentDrive.create({
      title: 'Goldman Sachs – Quant & FinTech Engineering Drive',
      description: 'Campus hiring drive by Goldman Sachs for Quantitative Tech, Low-latency Systems, and Risk Analytics.',
      academicYear: '2025-2026',
      company: gsCompany._id,
      venue: 'Placement Seminar Hall 2',
      location: 'Placeonix Campus',
      startDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000), // in 18 days
      endDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
      eligibleBranches: [
        'Computer Science and Engineering',
        'Information Technology',
        'Artificial Intelligence & Data Science',
      ],
      minCgpa: 7.8,
      coordinatorName: 'Placement Cell',
      createdBy: admin._id,
      status: 'upcoming',
    });

    const driveTcs = await RecruitmentDrive.create({
      title: 'TCS National Qualifier Drive (Prime & Digital)',
      description: 'Comprehensive NQT on-campus interviews for TCS Prime (9 LPA) and TCS Digital (7 LPA) tracks.',
      academicYear: '2025-2026',
      company: tcsCompany._id,
      venue: 'Central Computing Facility (CCF Labs)',
      location: 'Placeonix Campus',
      startDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000), // in 25 days
      endDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000),
      eligibleBranches: [
        'Computer Science and Engineering',
        'Information Technology',
        'Electronics and Communication Engineering',
        'Artificial Intelligence & Data Science',
      ],
      minCgpa: 6.5,
      coordinatorName: 'Placement Cell',
      createdBy: admin._id,
      status: 'upcoming',
    });

    // ── 5. CREATE 40 DIVERSE & RICH JOB OFFERS ─────────────────
    const jobs = await Job.create([
      // 1. Google SDE-1
      {
        title: 'Associate Software Development Engineer (SDE-1)',
        company: googleCompany._id,
        postedBy: googleRecruiter._id,
        drive: driveGoogle._id,
        role: 'Software Development Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Hyderabad',
        packageCtc: '24 - 32 LPA',
        description: 'Architect distributed cloud services, high-throughput storage engines, and user-facing AI applications at Google.',
        requirements: [
          'Proficiency in Data Structures, Algorithms, and Object-Oriented Design.',
          'Hands-on knowledge of Python, Java, Go, or C++.',
          'Strong problem-solving mindset and collaborative communication.',
        ],
        skillsRequired: ['C++', 'Java', 'Python', 'Algorithms', 'Distributed Systems', 'Data Structures'],
        minCgpa: 7.5,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-15'),
        status: 'active',
      },
      // 2. Amazon AWS SDE
      {
        title: 'Software Development Engineer – AWS Cloud Services',
        company: amazonCompany._id,
        postedBy: amazonRecruiter._id,
        drive: driveAmazon._id,
        role: 'Software Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Hyderabad / Chennai',
        packageCtc: '28 - 44 LPA',
        description: 'Build core AWS cloud platforms, scalable microservices, and asynchronous event streams serving millions of global requests.',
        requirements: [
          'Strong foundation in core CS subjects (OS, DBMS, Computer Networks).',
          'Proficiency in Java, C++, or Python with concurrent multithreading.',
          'Knowledge of DynamoDB, S3, or distributed queues.',
        ],
        skillsRequired: ['Java', 'AWS', 'Distributed Systems', 'Data Structures', 'System Design', 'SQL'],
        minCgpa: 7.0,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication Engineering', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-11-30'),
        status: 'active',
      },
      // 3. Microsoft Azure Cloud
      {
        title: 'Cloud Infrastructure & Azure Systems Engineer',
        company: msftCompany._id,
        postedBy: msftRecruiter._id,
        drive: driveMsft._id,
        role: 'Cloud Systems Engineer',
        jobType: 'Full-time',
        location: 'Hyderabad / Bengaluru / Noida',
        packageCtc: '22 - 28 LPA',
        description: 'Design and deploy resilient Azure cloud microservices, virtual network backbones, and enterprise container infrastructure.',
        requirements: [
          'Hands-on understanding of cloud infrastructure, Kubernetes, and Linux internals.',
          'Proficiency in C#, Java, Python, or Go.',
        ],
        skillsRequired: ['Azure', 'Kubernetes', 'Docker', 'Linux', 'Python', 'Networking', 'C#'],
        minCgpa: 7.0,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-05'),
        status: 'active',
      },
      // 4. Goldman Sachs Quant
      {
        title: 'Quantitative Tech & FinTech Analyst',
        company: gsCompany._id,
        postedBy: gsRecruiter._id,
        drive: driveGs._id,
        role: 'Quantitative Developer',
        jobType: 'Full-time',
        location: 'Bengaluru / Hyderabad',
        packageCtc: '24 - 30 LPA',
        description: 'Develop low-latency algorithmic trading infrastructure, risk analytics engines, and real-time financial market pipelines.',
        requirements: [
          'Strong mathematical and algorithmic reasoning.',
          'Proficiency in C++, Java, or Python for high-performance computing.',
        ],
        skillsRequired: ['C++', 'Python', 'Algorithms', 'SQL', 'Data Analysis', 'Data Structures'],
        minCgpa: 7.8,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-11-25'),
        status: 'active',
      },
      // 5. TCS Digital / Prime
      {
        title: 'TCS Digital / Prime Graduate Software Engineer',
        company: tcsCompany._id,
        postedBy: tcsRecruiter._id,
        drive: driveTcs._id,
        role: 'Digital Specialist Engineer',
        jobType: 'Full-time',
        location: 'Pan India (Bengaluru / Pune / Mumbai / Chennai)',
        packageCtc: '7.0 - 9.0 LPA',
        description: 'High-growth career tracks for TCS Prime and Digital cadres working on AI/ML, Cloud Solutions, and Full Stack Web systems.',
        requirements: [
          'Cleared TCS NQT Cognitive + Advanced Coding assessments.',
          'Sound knowledge of Web Technologies (React, Node.js, Java) or Data Analytics.',
        ],
        skillsRequired: ['Java', 'Python', 'JavaScript', 'SQL', 'React', 'Data Structures'],
        minCgpa: 6.5,
        maxBacklogs: 1,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication Engineering', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-28'),
        status: 'active',
      },
      // 6. Wipro Turbo
      {
        title: 'Wipro Turbo Graduate Engineer Trainee',
        company: wiproCompany._id,
        postedBy: tcsRecruiter._id,
        drive: driveTcs._id,
        role: 'Full Stack Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Pune / Hyderabad',
        packageCtc: '6.5 - 8.5 LPA',
        description: 'Accelerated engineering cadre working on enterprise digital transformation, cloud migrations, and full-stack API platforms.',
        requirements: [
          'Proficiency in Java, Python, or Modern JavaScript.',
          'Strong problem solving and database design skills.',
        ],
        skillsRequired: ['Java', 'Spring Boot', 'React', 'MySQL', 'JavaScript'],
        minCgpa: 6.0,
        maxBacklogs: 1,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication Engineering', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-20'),
        status: 'active',
      },
      // 7. Infosys Specialist Programmer
      {
        title: 'Specialist Programmer (SP) – High-End Engineering',
        company: infosysCompany._id,
        postedBy: tcsRecruiter._id,
        drive: driveTcs._id,
        role: 'Specialist Programmer',
        jobType: 'Full-time',
        location: 'Bengaluru / Mysuru / Hyderabad',
        packageCtc: '9.5 - 12.0 LPA',
        description: 'Elite programming role responsible for building core frameworks, deep-tech algorithms, and scalable microservices architectures.',
        requirements: [
          'Exceptional DSA and competitive programming skills (HackWithInfy finalist).',
          'Proficiency in C++, Java, or Python.',
        ],
        skillsRequired: ['Algorithms', 'Data Structures', 'C++', 'Java', 'Python', 'Dynamic Programming'],
        minCgpa: 7.0,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-10'),
        status: 'active',
      },
      // 8. Uber Distributed Systems
      {
        title: 'Distributed Systems & Mobility Backend Engineer',
        company: uberCompany._id,
        postedBy: googleRecruiter._id,
        drive: driveGoogle._id,
        role: 'Backend Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Hyderabad',
        packageCtc: '26 - 36 LPA',
        description: 'Build real-time dispatch systems, geospatial matching engines, and high-frequency payment gateways handling millions of trips daily.',
        requirements: [
          'Hands-on proficiency with Go, Java, or Node.js.',
          'Deep knowledge of Redis, Kafka, and distributed consistency models.',
        ],
        skillsRequired: ['Go', 'Java', 'Kafka', 'Redis', 'Distributed Systems', 'Microservices'],
        minCgpa: 7.5,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-22'),
        status: 'active',
      },
      // 9. Google Full Stack Web
      {
        title: 'Full Stack Web Platform Engineer',
        company: googleCompany._id,
        postedBy: googleRecruiter._id,
        drive: driveGoogle._id,
        role: 'Full Stack Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru, Karnataka',
        packageCtc: '20 - 26 LPA',
        description: 'Develop rich, responsive, and accessible web experiences using React, TypeScript, and modern GraphQL microservices.',
        requirements: [
          'Expertise in JavaScript / TypeScript, React, and Node.js.',
          'Familiarity with state management, REST/GraphQL APIs, and web performance tuning.',
        ],
        skillsRequired: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'GraphQL', 'CSS'],
        minCgpa: 7.0,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-18'),
        status: 'active',
      },
      // 10. Amazon Computer Vision Intern
      {
        title: 'Machine Learning & Computer Vision Research Intern',
        company: amazonCompany._id,
        postedBy: amazonRecruiter._id,
        drive: driveAmazon._id,
        role: 'AI / ML Engineer',
        jobType: 'Internship + PPO',
        location: 'Bengaluru (Hybrid)',
        packageCtc: '60,000/mo (PPO: 24 LPA)',
        description: 'Work with Amazon Robotics and Computer Vision scientists on automated visual inspection and deep neural inference.',
        requirements: [
          'Experience with PyTorch, OpenCV, and Transformer architectures.',
          'Strong Python coding fundamentals and mathematical grounding.',
        ],
        skillsRequired: ['Python', 'PyTorch', 'Computer Vision', 'Machine Learning', 'Deep Learning'],
        minCgpa: 7.5,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-12'),
        status: 'active',
      },
      // 11. NVIDIA CUDA & Deep Learning
      {
        title: 'CUDA High-Performance Computing & GPU Systems Engineer',
        company: nvidiaCompany._id,
        postedBy: googleRecruiter._id,
        drive: driveGoogle._id,
        role: 'AI / ML Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Pune',
        packageCtc: '28 - 38 LPA',
        description: 'Accelerate deep neural networks, transformer architectures, and TensorRT kernels on cutting-edge Blackwell & Hopper GPUs.',
        requirements: [
          'Proficiency in C++, CUDA, and GPU memory hierarchies.',
          'Deep understanding of linear algebra and neural acceleration.',
        ],
        skillsRequired: ['C++', 'CUDA', 'Python', 'Deep Learning', 'PyTorch', 'Algorithms'],
        minCgpa: 8.0,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Electronics and Communication Engineering', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-30'),
        status: 'active',
      },
      // 12. Adobe Creative Cloud
      {
        title: 'Creative Cloud Web & Generative Graphics Engineer',
        company: adobeCompany._id,
        postedBy: googleRecruiter._id,
        drive: driveGoogle._id,
        role: 'Frontend Developer',
        jobType: 'Full-time',
        location: 'Noida / Bengaluru',
        packageCtc: '24 - 34 LPA',
        description: 'Build WebAssembly rendering pipelines, real-time canvas editors, and Firefly AI creative tools.',
        requirements: [
          'Expertise in modern JavaScript, TypeScript, WebAssembly, or WebGL.',
          'Knowledge of UI algorithms and reactive design systems.',
        ],
        skillsRequired: ['JavaScript', 'TypeScript', 'React', 'WebGL', 'CSS3', 'Data Structures'],
        minCgpa: 7.5,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-24'),
        status: 'active',
      },
      // 13. Oracle Cloud Infrastructure
      {
        title: 'Autonomous Cloud Storage & Kernel Developer',
        company: oracleCompany._id,
        postedBy: msftRecruiter._id,
        drive: driveMsft._id,
        role: 'Cloud Systems Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Hyderabad',
        packageCtc: '18 - 24 LPA',
        description: 'Develop low-level Linux block storage drivers, NVMe-over-Fabrics engines, and distributed transaction logs.',
        requirements: [
          'Strong C/C++ programming and operating system fundamentals.',
          'Familiarity with concurrency, mutexes, and file systems.',
        ],
        skillsRequired: ['C', 'C++', 'Linux', 'Operating Systems', 'Data Structures', 'Distributed Systems'],
        minCgpa: 7.0,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication Engineering'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-14'),
        status: 'active',
      },
      // 14. Cisco Network Security
      {
        title: 'Network Security & Software-Defined Networking Engineer',
        company: ciscoCompany._id,
        postedBy: msftRecruiter._id,
        drive: driveMsft._id,
        role: 'Security & Network Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Chennai',
        packageCtc: '16 - 22 LPA',
        description: 'Design next-generation zero-trust network packet inspection engines, firewalls, and SD-WAN routing algorithms.',
        requirements: [
          'Sound knowledge of TCP/IP, OSI Layers, and Cryptography protocols.',
          'Coding in Python, C, or Go.',
        ],
        skillsRequired: ['Networking', 'Python', 'C', 'Linux', 'Security', 'Data Structures'],
        minCgpa: 6.8,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication Engineering', 'Electrical and Electronics Engineering'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-26'),
        status: 'active',
      },
      // 15. Qualcomm 5G Wireless Firmware
      {
        title: '5G Modem & Embedded Wireless Firmware Engineer',
        company: qualcommCompany._id,
        postedBy: amazonRecruiter._id,
        drive: driveAmazon._id,
        role: 'Embedded Systems Engineer',
        jobType: 'Full-time',
        location: 'Hyderabad / Bengaluru / Chennai',
        packageCtc: '18 - 25 LPA',
        description: 'Architect real-time physical layer modem code, DSP algorithms, and RF control firmware for Snapdragon 5G chips.',
        requirements: [
          'Strong background in Embedded C, Microcontrollers, and Digital Signal Processing.',
          'Understanding of RTOS and low-power hardware constraints.',
        ],
        skillsRequired: ['Embedded C', 'C++', 'Microcontrollers', 'IoT', 'Linux', 'Algorithms'],
        minCgpa: 7.0,
        maxBacklogs: 0,
        eligibleBranches: ['Electronics and Communication Engineering', 'Electrical and Electronics Engineering', 'Computer Science and Engineering'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-22'),
        status: 'active',
      },
      // 16. Salesforce Enterprise SaaS
      {
        title: 'Enterprise Platform & Microservices Engineer',
        company: salesforceCompany._id,
        postedBy: msftRecruiter._id,
        drive: driveMsft._id,
        role: 'Software Engineer',
        jobType: 'Full-time',
        location: 'Hyderabad / Bengaluru',
        packageCtc: '22 - 30 LPA',
        description: 'Build multi-tenant cloud platforms, asynchronous messaging pipelines, and high-availability database replication.',
        requirements: [
          'Strong proficiency in Java, Spring Boot, or Node.js.',
          'Experience with relational and NoSQL databases.',
        ],
        skillsRequired: ['Java', 'Spring Boot', 'SQL', 'REST APIs', 'System Design', 'Microservices'],
        minCgpa: 7.2,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-16'),
        status: 'active',
      },
      // 17. Morgan Stanley Algorithmic Trading
      {
        title: 'Technology Analyst – Algorithmic Trading & Risk Analytics',
        company: morganStanleyCompany._id,
        postedBy: gsRecruiter._id,
        drive: driveGs._id,
        role: 'Quantitative Developer',
        jobType: 'Full-time',
        location: 'Mumbai / Bengaluru',
        packageCtc: '22 - 28 LPA',
        description: 'Build ultra-low latency order routing systems, risk compute grids, and distributed market data feed handlers.',
        requirements: [
          'Excellent problem solving and multithreading fundamentals.',
          'Fluency in Java or C++ with memory profiling experience.',
        ],
        skillsRequired: ['Java', 'C++', 'Algorithms', 'SQL', 'Data Structures', 'Distributed Systems'],
        minCgpa: 7.5,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science', 'Electronics and Communication Engineering'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-20'),
        status: 'active',
      },
      // 18. Flipkart E-Commerce Platform
      {
        title: 'Supply Chain & High-Throughput Inventory Engineer',
        company: flipkartCompany._id,
        postedBy: googleRecruiter._id,
        drive: driveGoogle._id,
        role: 'Backend Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru, Karnataka',
        packageCtc: '20 - 28 LPA',
        description: 'Engineer high-concurrency order processing engines handling 50,000+ RPS during Big Billion Days sales events.',
        requirements: [
          'Proficiency in Java, Go, or Python with asynchronous event architectures.',
          'Deep knowledge of Kafka, Redis, and MySQL sharding.',
        ],
        skillsRequired: ['Java', 'Kafka', 'Redis', 'MySQL', 'Distributed Systems', 'System Design'],
        minCgpa: 7.0,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-25'),
        status: 'active',
      },
      // 19. PayPal Payments Risk & Fraud
      {
        title: 'Real-Time Payments Gateway & ML Risk Engineer',
        company: paypalCompany._id,
        postedBy: gsRecruiter._id,
        drive: driveGs._id,
        role: 'Software Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Chennai',
        packageCtc: '22 - 30 LPA',
        description: 'Design zero-downtime global payment ledgers and sub-millisecond fraud detection inference pipelines.',
        requirements: [
          'Hands-on Java, Python, or Go development.',
          'Experience with high-volume transactional ACID systems.',
        ],
        skillsRequired: ['Java', 'Python', 'SQL', 'Machine Learning', 'Microservices', 'REST APIs'],
        minCgpa: 7.2,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-19'),
        status: 'active',
      },
      // 20. Cognizant GenC Next
      {
        title: 'GenC Next High-Performance Cloud & Full Stack Developer',
        company: cognizantCompany._id,
        postedBy: tcsRecruiter._id,
        drive: driveTcs._id,
        role: 'Full Stack Engineer',
        jobType: 'Full-time',
        location: 'Chennai / Bengaluru / Kochi / Pune',
        packageCtc: '7.5 - 9.2 LPA',
        description: 'High-cadre engineering stream working on enterprise microservices, cloud migrations, and full-stack web applications.',
        requirements: [
          'Proficiency in Java, Python, or Modern JavaScript with frameworks (React/Angular).',
          'Good aptitude and database querying skills.',
        ],
        skillsRequired: ['Java', 'Python', 'React', 'SQL', 'JavaScript', 'Spring Boot'],
        minCgpa: 6.5,
        maxBacklogs: 1,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication Engineering', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-29'),
        status: 'active',
      },
      // 21. Cognizant GenC Elevate
      {
        title: 'GenC Elevate Digital Specialist Trainee',
        company: cognizantCompany._id,
        postedBy: tcsRecruiter._id,
        drive: driveTcs._id,
        role: 'Associate Software Engineer',
        jobType: 'Full-time',
        location: 'Kochi / Chennai / Bengaluru / Hyderabad / Pune',
        packageCtc: '5.5 - 6.8 LPA',
        description: 'Accelerated development track in Cloud Engineering, Data Analytics, and Full Stack application support.',
        requirements: [
          'Basic coding skills in Python, Java, or C++.',
          'Strong analytical thinking and eager learner.',
        ],
        skillsRequired: ['Java', 'Python', 'SQL', 'HTML5', 'CSS3', 'Data Structures'],
        minCgpa: 6.0,
        maxBacklogs: 1,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication Engineering', 'Electrical and Electronics Engineering', 'Mechanical Engineering', 'Civil Engineering', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-31'),
        status: 'active',
      },
      // 22. L&T Technology Services Embedded IoT
      {
        title: 'Smart Mobility & Embedded IoT Firmware Engineer',
        company: ltCompany._id,
        postedBy: amazonRecruiter._id,
        drive: driveAmazon._id,
        role: 'Embedded Systems Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Mysuru / Chennai',
        packageCtc: '6.5 - 8.5 LPA',
        description: 'Develop connected vehicle telemetry firmware, AUTOSAR compliant microcontrollers, and edge sensor pipelines.',
        requirements: [
          'Strong understanding of C/C++, Embedded systems, CAN protocols, and Microcontrollers.',
        ],
        skillsRequired: ['Embedded C', 'C++', 'Microcontrollers', 'IoT', 'Linux'],
        minCgpa: 6.5,
        maxBacklogs: 1,
        eligibleBranches: ['Electronics and Communication Engineering', 'Electrical and Electronics Engineering', 'Mechanical Engineering', 'Computer Science and Engineering'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-23'),
        status: 'active',
      },
      // 23. L&T Smart Infrastructure (Civil/Mech/EEE)
      {
        title: 'Smart City Automation & Digital Twin Systems Analyst',
        company: ltCompany._id,
        postedBy: tcsRecruiter._id,
        drive: driveTcs._id,
        role: 'Systems Analyst',
        jobType: 'Full-time',
        location: 'Mumbai / Chennai / Vadodara',
        packageCtc: '6.0 - 7.5 LPA',
        description: 'Implement smart grid IoT telemetry, structural health monitoring sensors, and infrastructure automation software.',
        requirements: [
          'Knowledge of Python or MATLAB, basic sensor interfaces, and data visualization.',
        ],
        skillsRequired: ['Python', 'SQL', 'IoT', 'Data Analysis', 'AutoCAD'],
        minCgpa: 6.0,
        maxBacklogs: 2,
        eligibleBranches: ['Civil Engineering', 'Mechanical Engineering', 'Electrical and Electronics Engineering', 'Electronics and Communication Engineering'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-27'),
        status: 'active',
      },
      // 24. Infosys Digital Specialist (DSE)
      {
        title: 'Digital Specialist Engineer (DSE) – Cloud & AI Labs',
        company: infosysCompany._id,
        postedBy: tcsRecruiter._id,
        drive: driveTcs._id,
        role: 'Digital Specialist Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Pune / Hyderabad / Mysuru',
        packageCtc: '6.5 - 8.0 LPA',
        description: 'Build enterprise cloud microservices and generative AI enterprise integrations.',
        requirements: [
          'Good algorithmic problem solving and database design skills.',
        ],
        skillsRequired: ['Java', 'Python', 'React', 'SQL', 'Data Structures', 'Spring Boot'],
        minCgpa: 6.5,
        maxBacklogs: 1,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication Engineering', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-22'),
        status: 'active',
      },
      // 25. Microsoft Security Defender
      {
        title: 'Security Research & Cloud Threat Intelligence Engineer',
        company: msftCompany._id,
        postedBy: msftRecruiter._id,
        drive: driveMsft._id,
        role: 'Security Engineer',
        jobType: 'Full-time',
        location: 'Hyderabad / Bengaluru / Noida',
        packageCtc: '20 - 27 LPA',
        description: 'Analyze telemetry at scale to detect zero-day exploits, secure cloud identity systems, and build automated threat response engines.',
        requirements: [
          'Understanding of cybersecurity concepts, reverse engineering, or network forensics.',
          'Python, C#, or C++ coding ability.',
        ],
        skillsRequired: ['Python', 'Security', 'Networking', 'Linux', 'C#', 'Operating Systems'],
        minCgpa: 7.2,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-17'),
        status: 'active',
      },
      // 26. Google Site Reliability Engineer (SRE)
      {
        title: 'Site Reliability & Distributed Systems Engineer (SRE)',
        company: googleCompany._id,
        postedBy: googleRecruiter._id,
        drive: driveGoogle._id,
        role: 'Site Reliability Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Hyderabad',
        packageCtc: '22 - 30 LPA',
        description: 'Ensure 99.999% availability for Google Search, YouTube, and Cloud infrastructure using automated fault-tolerant architectures.',
        requirements: [
          'Deep knowledge of Linux internals, network debugging, and distributed systems.',
          'Proficiency in Python, Go, or C++ with system scripting.',
        ],
        skillsRequired: ['Linux', 'Go', 'Python', 'Networking', 'Kubernetes', 'Docker', 'Distributed Systems'],
        minCgpa: 7.5,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-16'),
        status: 'active',
      },
      // 27. Amazon DevOps & Cloud Support
      {
        title: 'Cloud Support Associate & DevOps Engineer',
        company: amazonCompany._id,
        postedBy: amazonRecruiter._id,
        drive: driveAmazon._id,
        role: 'DevOps Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Hyderabad / Chennai',
        packageCtc: '14 - 18 LPA',
        description: 'Provide deep technical support, automate CI/CD release pipelines, and optimize container clusters across AWS infrastructure.',
        requirements: [
          'Hands-on Linux troubleshooting, shell scripting, and basic cloud networking.',
          'Python, Bash, or Java proficiency.',
        ],
        skillsRequired: ['AWS', 'Linux', 'Docker', 'Python', 'Networking', 'CI/CD'],
        minCgpa: 6.8,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication Engineering', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-11'),
        status: 'active',
      },
      // 28. TCS Ninja Systems Engineer
      {
        title: 'TCS Ninja Graduate Trainee Software Engineer',
        company: tcsCompany._id,
        postedBy: tcsRecruiter._id,
        drive: driveTcs._id,
        role: 'Software Engineer',
        jobType: 'Full-time',
        location: 'Pan India (All Major Cities)',
        packageCtc: '3.6 - 4.5 LPA',
        description: 'Entry-level engineering track in application maintenance, modern web testing, and enterprise IT operations.',
        requirements: [
          'Cleared TCS NQT Cognitive Foundation assessment.',
          'Basic programming in C, C++, Java, or Python.',
        ],
        skillsRequired: ['C', 'Java', 'Python', 'SQL', 'HTML', 'CSS'],
        minCgpa: 6.0,
        maxBacklogs: 1,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication Engineering', 'Electrical and Electronics Engineering', 'Mechanical Engineering', 'Civil Engineering', 'Artificial Intelligence & Data Science', 'Other'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-31'),
        status: 'active',
      },
      // 29. Wipro Elite Cloud & DevOps
      {
        title: 'Wipro Elite Cloud & Infrastructure Trainee',
        company: wiproCompany._id,
        postedBy: tcsRecruiter._id,
        drive: driveTcs._id,
        role: 'Cloud Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Pune / Hyderabad / Chennai',
        packageCtc: '4.5 - 6.0 LPA',
        description: 'Manage virtual server migrations, cloud database administration, and automated test pipelines.',
        requirements: [
          'Foundational knowledge of Linux, Networking, and Databases.',
        ],
        skillsRequired: ['Linux', 'Python', 'SQL', 'Docker', 'Git'],
        minCgpa: 6.0,
        maxBacklogs: 1,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Electronics and Communication Engineering', 'Electrical and Electronics Engineering', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-25'),
        status: 'active',
      },
      // 30. Uber Mobile & React Native Engineer
      {
        title: 'Geospatial Mobile Platform Engineer (React Native & Android)',
        company: uberCompany._id,
        postedBy: googleRecruiter._id,
        drive: driveGoogle._id,
        role: 'Mobile App Developer',
        jobType: 'Full-time',
        location: 'Bengaluru / Hyderabad',
        packageCtc: '22 - 29 LPA',
        description: 'Develop low-latency offline-first mobile apps and live turn-by-turn routing visuals for millions of riders.',
        requirements: [
          'Experience in React Native, Kotlin, or Swift.',
          'Deep understanding of mobile lifecycle, UI threading, and memory optimization.',
        ],
        skillsRequired: ['React', 'JavaScript', 'TypeScript', 'Mobile App Development', 'Data Structures'],
        minCgpa: 7.2,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-21'),
        status: 'active',
      },
      // 31. Adobe Machine Learning Scientist
      {
        title: 'Applied AI & Generative Diffusion Scientist',
        company: adobeCompany._id,
        postedBy: googleRecruiter._id,
        drive: driveGoogle._id,
        role: 'AI / ML Engineer',
        jobType: 'Full-time',
        location: 'Noida / Bengaluru',
        packageCtc: '26 - 36 LPA',
        description: 'Research and deploy latent diffusion models, neural style transfer, and real-time multimodal vector search for Adobe Firefly.',
        requirements: [
          'Experience with PyTorch, Diffusion models, Transformers, and GPU acceleration.',
          'Strong mathematics background (Linear Algebra, Calculus, Probability).',
        ],
        skillsRequired: ['Python', 'PyTorch', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP'],
        minCgpa: 8.0,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-28'),
        status: 'active',
      },
      // 32. Flipkart Data Platform Engineer
      {
        title: 'Data Platform & Real-Time Analytics Engineer (Spark & Flink)',
        company: flipkartCompany._id,
        postedBy: googleRecruiter._id,
        drive: driveGoogle._id,
        role: 'Data Scientist',
        jobType: 'Full-time',
        location: 'Bengaluru, Karnataka',
        packageCtc: '19 - 26 LPA',
        description: 'Scale streaming data lakes processing petabytes of user clicks and transactional events daily using Apache Spark and Kafka.',
        requirements: [
          'Strong proficiency in Python, Scala, or Java with distributed data processing frameworks.',
          'Advanced SQL and database optimization skills.',
        ],
        skillsRequired: ['Python', 'Java', 'SQL', 'Kafka', 'Data Science', 'Distributed Systems'],
        minCgpa: 7.0,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-26'),
        status: 'active',
      },
      // 33. Oracle Database Cloud Engine Developer
      {
        title: 'Autonomous Database Core Engine Developer (C++ / SQL)',
        company: oracleCompany._id,
        postedBy: msftRecruiter._id,
        drive: driveMsft._id,
        role: 'Software Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru / Hyderabad / Pune',
        packageCtc: '18 - 25 LPA',
        description: 'Work on core database query optimizer, distributed lock managers, and in-memory columnar execution engines.',
        requirements: [
          'Mastery of C++, Data Structures, Algorithms, and RDBMS internals.',
        ],
        skillsRequired: ['C++', 'SQL', 'DBMS', 'Algorithms', 'Data Structures', 'Operating Systems'],
        minCgpa: 7.5,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-15'),
        status: 'active',
      },
      // 34. Cisco IoT & Edge Embedded Systems
      {
        title: 'Edge Gateway Firmware & Industrial IoT Systems Engineer',
        company: ciscoCompany._id,
        postedBy: msftRecruiter._id,
        drive: driveMsft._id,
        role: 'Embedded Systems Engineer',
        jobType: 'Full-time',
        location: 'Bengaluru, Karnataka',
        packageCtc: '15 - 21 LPA',
        description: 'Develop low-power sensor networking firmware, LoRaWAN / Zigbee protocols, and edge Linux container runtime.',
        requirements: [
          'Firmware development in Embedded C/C++ with hardware debugging.',
        ],
        skillsRequired: ['Embedded C', 'C++', 'IoT', 'Linux', 'Networking', 'Microcontrollers'],
        minCgpa: 6.8,
        maxBacklogs: 0,
        eligibleBranches: ['Electronics and Communication Engineering', 'Electrical and Electronics Engineering', 'Computer Science and Engineering'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-24'),
        status: 'active',
      },
      // 35. Morgan Stanley Cybersecurity Threat Hunter
      {
        title: 'Enterprise Cyber Security & Application Security Analyst',
        company: morganStanleyCompany._id,
        postedBy: gsRecruiter._id,
        drive: driveGs._id,
        role: 'Cybersecurity Analyst',
        jobType: 'Full-time',
        location: 'Mumbai / Bengaluru',
        packageCtc: '18 - 24 LPA',
        description: 'Conduct static/dynamic vulnerability scans, secure financial cryptographic pipelines, and hunt advanced persistent threats.',
        requirements: [
          'Understanding of OWASP Top 10, penetration testing, and security fundamentals.',
          'Python or Java scripting ability.',
        ],
        skillsRequired: ['Security', 'Python', 'Linux', 'Networking', 'SQL', 'REST APIs'],
        minCgpa: 7.0,
        maxBacklogs: 0,
        eligibleBranches: ['Computer Science and Engineering', 'Information Technology', 'Artificial Intelligence & Data Science'],
        eligiblePassingYears: [2026],
        deadline: new Date('2026-12-22'),
        status: 'active',
      },
    ]);

    // ── 6. CREATE 8 DIVERSE STUDENTS ──────────────────────────
    const studentData = [
      {
        name: 'Rahul Sharma',
        email: 'rahul.sharma@placeonix.edu',
        rollNo: '22CS045',
        phone: '+91 98450 11223',
        branch: 'Computer Science and Engineering',
        cgpa: 8.85,
        passingYear: 2026,
        backlogs: 0,
        skills: ['JavaScript', 'Node.js', 'React', 'Data Structures', 'MongoDB', 'Python', 'AWS', 'Java', 'Algorithms'],
        linkedin: 'https://linkedin.com/in/rahulsharma',
        github: 'https://github.com/rahulsharma',
        bio: 'Passionate full-stack & systems developer with strong foundations in DSA, distributed backends, and cloud microservices.',
        subscription: {
          isPro: true,
          plan: 'season_pass',
          activatedAt: new Date('2026-08-01'),
          expiresAt: new Date('2027-02-01'),
          grantedBy: 'admin',
        },
      },
      {
        name: 'Sneha Reddy',
        email: 'sneha.reddy@placeonix.edu',
        rollNo: '22AI012',
        phone: '+91 98450 44556',
        branch: 'Artificial Intelligence & Data Science',
        cgpa: 9.25,
        passingYear: 2026,
        backlogs: 0,
        skills: ['PyTorch', 'TensorFlow', 'Deep Learning', 'Computer Vision', 'Python', 'NLP', 'Docker'],
        linkedin: 'https://linkedin.com/in/snehareddy',
        github: 'https://github.com/snehareddy',
        bio: 'Gold medalist candidate with research background in Computer Vision, Transformer models, and deep neural architecture design.',
        subscription: { isPro: true, plan: 'lifetime', grantedBy: 'admin' },
      },
      {
        name: 'Priya Patel',
        email: 'priya.patel@placeonix.edu',
        rollNo: '22IT018',
        phone: '+91 98450 22334',
        branch: 'Information Technology',
        cgpa: 8.40,
        passingYear: 2026,
        backlogs: 0,
        skills: ['Python', 'SQL', 'Machine Learning', 'Data Analysis', 'Pandas', 'Tableau'],
        linkedin: 'https://linkedin.com/in/priyapatel',
        github: 'https://github.com/priyapatel',
        bio: 'AI/ML enthusiast focused on predictive analytics, statistical modelling, and natural language processing applications.',
        subscription: { isPro: false, plan: 'none' },
      },
      {
        name: 'Ankit Verma',
        email: 'ankit.verma@placeonix.edu',
        rollNo: '22CS089',
        phone: '+91 98450 55667',
        branch: 'Computer Science and Engineering',
        cgpa: 7.80,
        passingYear: 2026,
        backlogs: 0,
        skills: ['Java', 'Spring Boot', 'Microservices', 'MySQL', 'Docker', 'Kafka', 'System Design'],
        linkedin: 'https://linkedin.com/in/ankitverma',
        github: 'https://github.com/ankitverma',
        bio: 'Backend specialist dedicated to high-availability Java enterprise architectures and asynchronous event-driven systems.',
        subscription: { isPro: true, plan: 'season_pass', grantedBy: 'payment' },
      },
      {
        name: 'Divya Nair',
        email: 'divya.nair@placeonix.edu',
        rollNo: '22CS104',
        phone: '+91 98450 66778',
        branch: 'Computer Science and Engineering',
        cgpa: 8.60,
        passingYear: 2026,
        backlogs: 0,
        skills: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'GraphQL', 'Redux', 'Jest'],
        linkedin: 'https://linkedin.com/in/divyanair',
        github: 'https://github.com/divyanair',
        bio: 'Frontend engineer crafting pixel-perfect, accessible, and high-performance modern web experiences.',
        subscription: { isPro: false, plan: 'none' },
      },
      {
        name: 'Karan Singh',
        email: 'karan.singh@placeonix.edu',
        rollNo: '22IT054',
        phone: '+91 98450 77889',
        branch: 'Information Technology',
        cgpa: 7.45,
        passingYear: 2026,
        backlogs: 0,
        skills: ['Go', 'Kubernetes', 'Cloud Infrastructure', 'Linux', 'CI/CD', 'AWS', 'Terraform'],
        linkedin: 'https://linkedin.com/in/karansingh',
        github: 'https://github.com/karansingh',
        bio: 'DevOps & Site Reliability engineer passionate about automating deployment pipelines and container cluster orchestration.',
        subscription: { isPro: false, plan: 'none' },
      },
      {
        name: 'Arjun Kumar',
        email: 'arjun.kumar@placeonix.edu',
        rollNo: '22EC062',
        phone: '+91 98450 33445',
        branch: 'Electronics and Communication Engineering',
        cgpa: 7.20,
        passingYear: 2026,
        backlogs: 0,
        skills: ['Embedded C', 'IoT', 'Python', 'Verilog', 'Microcontrollers', 'C++'],
        linkedin: 'https://linkedin.com/in/arjunkumar',
        github: 'https://github.com/arjunkumar',
        bio: 'ECE undergraduate with hands-on expertise in IoT hardware-software systems, embedded firmware, and microcontroller programming.',
        subscription: { isPro: false, plan: 'none' },
      },
      {
        name: 'Ritu Gupta',
        email: 'ritu.gupta@placeonix.edu',
        rollNo: '22AI031',
        phone: '+91 98450 88990',
        branch: 'Artificial Intelligence & Data Science',
        cgpa: 8.10,
        passingYear: 2026,
        backlogs: 0,
        skills: ['Data Science', 'PowerBI', 'Tableau', 'SQL', 'Statistics', 'Python', 'Machine Learning'],
        linkedin: 'https://linkedin.com/in/ritugupta',
        github: 'https://github.com/ritugupta',
        bio: 'Data Analyst turning complex data into actionable operational insights through intuitive dashboards and predictive models.',
        subscription: { isPro: false, plan: 'none' },
      },
    ];

    const studentUsers = [];
    const studentProfiles = [];

    for (const s of studentData) {
      const u = await User.create({
        name: s.name,
        email: s.email,
        password: 'student123',
        role: 'student',
        isActive: true,
        college: 'Placeonix Institute of Technology',
        subscription: s.subscription || { isPro: false, plan: 'none' },
      });
      const p = await StudentProfile.create({
        user: u._id,
        rollNo: s.rollNo,
        phone: s.phone,
        branch: s.branch,
        cgpa: s.cgpa,
        passingYear: s.passingYear,
        backlogs: s.backlogs,
        skills: s.skills,
        linkedin: s.linkedin,
        github: s.github,
        bio: s.bio,
        isProfileComplete: true,
      });
      studentUsers.push(u);
      studentProfiles.push(p);
    }

    const rahul = studentUsers[0];
    const rahulProfile = studentProfiles[0];

    // ── 7. CREATE REALISTIC APPLICATIONS FOR RAHUL SHARMA & PEERS ──
    // 1. Rahul Sharma -> Google SDE-1 (Selected / Offer Extended 🎉)
    await Application.create({
      job: jobs[0]._id,
      student: rahul._id,
      studentProfile: rahulProfile._id,
      status: 'selected',
      appliedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      feedback: 'Outstanding performance across DSA, System Design & Googleyness rounds. Formal offer extended at 28 LPA! 🎉',
    });

    // 2. Rahul Sharma -> Amazon AWS SDE (Interview Scheduled)
    await Application.create({
      job: jobs[1]._id,
      student: rahul._id,
      studentProfile: rahulProfile._id,
      status: 'interview',
      appliedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      interviewDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      interviewMode: 'Amazon Chime Video Conference (Technical Round 2)',
      feedback: 'Online assessment passed with 100% testcases. Round 2: Data Structures & Concurrency scheduled.',
    });

    // 3. Rahul Sharma -> Microsoft Azure Cloud Systems (Interview Scheduled)
    await Application.create({
      job: jobs[2]._id,
      student: rahul._id,
      studentProfile: rahulProfile._id,
      status: 'interview',
      appliedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      interviewDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
      interviewMode: 'Microsoft Teams Live Meeting',
      feedback: 'Shortlisted for Architecture & Systems deep-dive interview with Principal Azure Architect.',
    });

    // 4. Rahul Sharma -> Goldman Sachs Quantitative Analyst (Shortlisted)
    await Application.create({
      job: jobs[3]._id,
      student: rahul._id,
      studentProfile: rahulProfile._id,
      status: 'shortlisted',
      appliedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      feedback: 'Resume shortlisted based on high CGPA & algorithm expertise. Online assessment link dispatched.',
    });

    // 5. Rahul Sharma -> TCS Digital / Prime (Shortlisted)
    await Application.create({
      job: jobs[4]._id,
      student: rahul._id,
      studentProfile: rahulProfile._id,
      status: 'shortlisted',
      appliedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      feedback: 'Cleared TCS NQT Advanced Coding round. Shortlisted for Prime Cadre (9.0 LPA) Technical interview.',
    });

    // 6. Rahul Sharma -> Uber Distributed Systems (Applied / Under Review)
    await Application.create({
      job: jobs[7]._id,
      student: rahul._id,
      studentProfile: rahulProfile._id,
      status: 'under_review',
      appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      feedback: 'Application under active review by university campus recruiter.',
    });

    // 7. Rahul Sharma -> Wipro Turbo (Applied)
    await Application.create({
      job: jobs[5]._id,
      student: rahul._id,
      studentProfile: rahulProfile._id,
      status: 'applied',
      appliedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    });

    // Applications for other students to populate recruiter & admin analytics:
    // Sneha Reddy -> Goldman Sachs (Selected)
    await Application.create({
      job: jobs[3]._id,
      student: studentUsers[1]._id,
      studentProfile: studentProfiles[1]._id,
      status: 'selected',
      appliedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
      feedback: 'Exceptional mathematical and deep-learning capability. Offer confirmed at 30 LPA!',
    });

    // Ankit Verma -> Amazon AWS (Interview)
    await Application.create({
      job: jobs[1]._id,
      student: studentUsers[3]._id,
      studentProfile: studentProfiles[3]._id,
      status: 'interview',
      appliedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      interviewDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      interviewMode: 'Amazon Chime',
      feedback: 'Backend Java round scheduled.',
    });

    // Divya Nair -> Google Full Stack Web (Shortlisted)
    await Application.create({
      job: jobs[8]._id,
      student: studentUsers[4]._id,
      studentProfile: studentProfiles[4]._id,
      status: 'shortlisted',
      appliedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      feedback: 'Strong React & TypeScript portfolio shortlisted.',
    });

    // ── 8. CREATE REALISTIC NOTIFICATIONS FOR RAHUL SHARMA ─────
    await Notification.create([
      {
        recipient: rahul._id,
        title: '🌟 Placement Offer Confirmed!',
        message: 'Congratulations Rahul! Google India has confirmed your selection for Associate SDE-1 (28 LPA).',
        type: 'application_update',
        link: '/student-dashboard.html?page=applications',
        isRead: false,
      },
      {
        recipient: rahul._id,
        title: '📅 Interview Scheduled: Amazon AWS',
        message: 'Amazon AWS scheduled your Technical Round 2 video interview for this week.',
        type: 'application_update',
        link: '/student-dashboard.html?page=applications',
        isRead: false,
      },
      {
        recipient: rahul._id,
        title: '👑 Placement Pro Pass Active',
        message: 'Your account has active Placeonix Placement Pro Pass access to all 500+ LeetCode DSA problems and 2025/2026 drive archives.',
        type: 'system',
        link: '/student-dashboard.html?page=preparation',
        isRead: true,
      },
      {
        recipient: rahul._id,
        title: '🎯 Application Shortlisted: Goldman Sachs',
        message: 'Your profile has been shortlisted for Quantitative & FinTech Analyst at Goldman Sachs.',
        type: 'application_update',
        link: '/student-dashboard.html?page=applications',
        isRead: true,
      },
    ]);

    console.log(`
  =======================================================
  ✅ PLACEONIX DATABASE SEEDED WITH NEW JOB OFFERS & DATA!
  =======================================================
  📊 Fresh Data Summary:
     • 1 Placement Administrator (admin@placeonix.edu)
     • 8 Global Partner Companies (Google, AWS, Microsoft, TCS, Wipro, Infosys, Goldman Sachs, Uber)
     • 5 Active Recruiter Accounts
     • 10 High-Tier Job Offers (₹6.5 LPA to ₹44 LPA)
     • 8 Student Profiles with CGPA, Skills, & Pro subscriptions
     • 10 Applications (Rahul Sharma has 1 Selected Offer, 2 Interviews, 2 Shortlisted, 2 Applied)
     • 4 Notifications

  🔑 Demo Credentials to Test:
  -------------------------------------------------------
  🎓 STUDENT (Rahul Sharma):
     • Email:    rahul.sharma@placeonix.edu (or simply: student)
     • Password: student123 (or Student@123)

  👑 ADMIN (Dr. Placement Officer):
     • Email:    admin@placeonix.edu (or simply: admin)
     • Password: admin123 (or Admin@123)

  🏢 RECRUITER (Sarah Jenkins - Google):
     • Email:    recruiter.google@placeonix.com (or simply: recruiter)
     • Password: recruiter123 (or Recruiter@123)
  =======================================================
    `);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedData();
