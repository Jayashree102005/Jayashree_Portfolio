export const profile = {
  fullName: 'Jayashree Kannan',
  brandHandle: 'jayashree.dev',
  role: 'Full Stack Developer',
  currentRole: 'Web Developer (MERN Stack) at Helios Business Solutions, Chennai',
  location: 'Chennai, Tamil Nadu, India',
  availability: 'Web Developer @ Helios Business Solutions',
  email: 'jayashreelife123@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jayashreekannan05',
  github: 'https://github.com/Jayashree102005',
  heroHeadline: "Hi, I'm Jayashree Kannan.",
  heroSubheadline:
    'A Full Stack Developer who turns designs into clean, user-friendly interfaces and builds end-to-end MERN & full-stack web applications.',
  aboutParagraphs: [
    "I'm a passionate Web Developer who loves turning ideas into modern, responsive, and user-friendly web applications. With a strong foundation in HTML, CSS, JavaScript, React, Tailwind CSS, and Bootstrap, I focus on creating clean and engaging user interfaces. I'm continuously expanding my expertise in Node.js, Express, MongoDB, and PostgreSQL to build scalable full-stack applications.",
    "I enjoy exploring new technologies, solving real-world problems, and transforming creative ideas into practical digital solutions. From designing intuitive interfaces to developing backend functionality and integrating APIs, I strive to create seamless digital experiences. I'm always eager to learn, improve my skills, and take on new challenges that help me grow as a developer.",
  ],
};

export const education = [
  {
    degree: 'Bachelor of Science in Chemistry (UG)',
    institution: "Bharathi Women's College, Chennai",
    year: 'Aug 2022 – Apr 2025',
    grade: 'Grade: 75.8%',
  },
  {
    degree: 'Higher Secondary Schooling',
    institution: 'KBC Govt Girls Hr Secondary School, Redhills',
    year: 'Completed',
  },
];

export const techStack = [
  {
    category: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    category: 'Database',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Supabase'],
  },
  {
    category: 'Services & Auth',
    items: ['Cloudinary', 'JWT', 'Google Authentication'],
  },
  {
    category: 'Deployment',
    items: ['Vercel', 'Render'],
  },
  {
    category: 'CMS',
    items: ['WordPress', 'Elementor'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Antigravity'],
  },
];

export const experience = [
  {
    role: 'Web Developer (MERN Stack)',
    company: 'Helios Business Solutions',
    companyUrl: null,
    type: 'Full-time',
    period: 'Sep 2026 – Dec 2026',
    location: 'Chennai, Tamil Nadu, India',
    summary:
      'Building and maintaining full-stack web applications using the MERN stack (MongoDB, Express, React, and Node.js), delivering clean interfaces and reliable backend integrations.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    role: 'Junior Front-End Developer',
    company: 'Growwpark Technologies Private Limited',
    companyUrl: 'https://www.linkedin.com/company/106699963/',
    type: 'Full-time',
    period: 'Nov 2025 – Jul 2026',
    location: 'Hosur, Tamil Nadu, India · On-site',
    summary:
      'Built responsive, user-friendly frontend interfaces and web pages using modern frontend technologies, focusing on clean layout structure and cross-device responsiveness.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    role: 'Full Stack Developer',
    company: 'ABZENO',
    companyUrl: 'https://www.linkedin.com/company/106411172/',
    type: 'Internship',
    period: 'Aug 2025 – Nov 2025 · 4 mos',
    location: 'Poonamallee, Tamil Nadu, India · Remote',
    summary:
      'Worked on real-time web development projects, contributing to full stack development using HTML, CSS, JavaScript, React, Bootstrap, Node.js, Express, and MongoDB to build responsive, user-friendly web applications.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap', 'Node.js', 'Express', 'MongoDB'],
  },
];

export const projects = [
  {
    id: 'zoven',
    featured: true,
    liveUrl: 'https://zoven-e-commerce.vercel.app/',
    badge: 'Featured Project · E-Commerce',
    title: 'ZOVEN – Full-Stack E-Commerce Website',
    tagline:
      'A full-stack e-commerce platform with customer shopping flows, OTP & Google auth, online payments, and a separate admin dashboard.',
    description:
      'A full-stack e-commerce platform where customers can browse products, register, log in, add items to their cart, manage wishlists and place orders, with a separate admin dashboard to manage products, customers and orders.',
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Supabase',
      'JWT',
      'Google Auth',
      'Cloudinary',
      'Vercel',
      'Render',
    ],
    sections: [
      {
        heading: 'Customer Features',
        items: [
          { label: 'Registration & Login', detail: 'Email OTP verification and Google authentication' },
          { label: 'Product Browsing', detail: 'Search, filter and browse by category' },
          { label: 'Product Details', detail: 'Detailed product pages and categories' },
          { label: 'Cart & Wishlist', detail: 'Save items for later and manage the cart' },
          { label: 'Checkout & Payments', detail: 'Online payments integration' },
          { label: 'Profile & Orders', detail: 'Customer profile and full order history' },
        ],
      },
      {
        heading: 'Admin Features',
        items: [
          { label: 'Separate Admin Login', detail: 'Dedicated, protected admin dashboard' },
          { label: 'Product & Inventory', detail: 'Add, edit and manage products and stock' },
          { label: 'Customer Management', detail: 'View and manage registered customers' },
          { label: 'Orders & Payments', detail: 'Track orders and payment status' },
          { label: 'Sales Overview', detail: 'Quick view of sales and order activity' },
        ],
      },
    ],
    githubUrl: 'https://github.com/Jayashree102005',
  },
  {
    id: 'zenhr',
    featured: true,
    liveUrl: 'https://zen-hr-kel7.vercel.app/',
    badge: 'MERN Stack · HR + CRM',
    title: 'ZenHR – HR + CRM Platform',
    tagline:
      'A full-stack MERN application unifying HR operations, team management, and client tracking with role-based dashboards.',
    description:
      'Instead of using separate tools for attendance, leave requests, payslips, tasks and client records, ZenHR keeps everything in one place. Each user signs in and sees only what their role needs, protected by role-based access control.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Role-Based Access Control'],
    roles: [
      { name: 'Admin', desc: 'Full control and a company-wide overview' },
      { name: 'HR', desc: 'HR operations and employee management' },
      { name: 'Employee', desc: 'Personal attendance, leaves, payslips and tasks' },
    ],
    sections: [
      {
        heading: 'Key Features',
        items: [
          { label: 'Employee Management', detail: 'Add, edit, view and manage the directory' },
          { label: 'HR Management', detail: 'Tools for HR workflows' },
          { label: 'Attendance', detail: 'Check-in/check-out with a live attendance rate' },
          { label: 'Leave Management', detail: 'Apply for and track leave requests' },
          { label: 'Payslips', detail: 'View and manage employee payslips' },
          { label: 'Tasks & Projects', detail: 'Assign and track work across the team' },
          { label: 'Client Management', detail: 'Built-in CRM module' },
          { label: 'Authentication', detail: 'Role-based access control' },
        ],
      },
    ],
    githubUrl: 'https://github.com/Jayashree102005',
  },
  {
    id: 'cardiocare',
    featured: true,
    liveUrl: 'https://client-five-taupe-36.vercel.app/',
    badge: 'MERN Stack · Healthcare',
    title: 'CardioCare – Clinic Appointment Platform',
    tagline:
      'A full-stack MERN application for a cardiology clinic that handles online appointment booking, doctor scheduling, and digital prescriptions with role-based dashboards.',
    description:
      'Instead of managing appointments through phone calls and paper registers, CardioCare keeps booking, scheduling, and prescriptions in one place. Each user signs in and sees only what their role needs, protected by role-based access control.',
    highlights: [
      'Appointment Booking',
      'Doctor Management',
      'Digital Prescriptions',
      'Token System',
    ],
    cardStack: ['MongoDB', 'Express', 'React', 'Node.js', 'Role-Based Access Control'],
    stack: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'Tailwind CSS',
      'JWT',
      'Role-Based Access Control',
    ],
    roles: [
      { name: 'Admin', desc: 'Full control and a clinic-wide overview' },
      { name: 'Doctor', desc: 'Patients, schedule, and prescriptions' },
      { name: 'Patient', desc: 'Appointments, records, and prescriptions' },
    ],
    sections: [
      {
        heading: 'Key Features',
        items: [
          { label: 'Appointment Booking', detail: 'Book by doctor, service, date, and time' },
          { label: 'Token System', detail: 'Automatic daily token number for each booking' },
          { label: 'Doctor Management', detail: 'Add, edit, and remove doctors with auto-created logins' },
          { label: 'Dynamic Scheduling', detail: 'Doctors set their available days and time slots' },
          { label: 'Digital Prescriptions', detail: 'Doctors write prescriptions that patients view online' },
          { label: 'Status Tracking', detail: 'Pending, Accepted, Completed, or Cancelled with a reason' },
          { label: 'Medical Records', detail: 'Visit history with PDF download' },
          { label: 'Authentication', detail: 'Secure login with JWT and encrypted passwords' },
        ],
      },
    ],
    githubUrl: 'https://github.com/Jayashree102005/Clinic-appointment',
  },
];

export const certificates = [
  {
    id: 'intro-front-end',
    title: 'Introduction to Front-End Development',
    issuer: 'United Latino Students Association',
    issued: 'Oct 2025',
    credentialId: 'QW4RH1K9RGG0',
    skill: 'Front-End Development',
    partner: 'Meta',
  },
  {
    id: 'foundations-front-end',
    title: 'Foundations of Coding Front-End',
    issuer: 'United Latino Students Association',
    issued: 'Oct 2025',
    credentialId: 'W25SBDCC5E7Y',
    skill: 'Front-End Development',
    partner: 'Microsoft',
  },
  {
    id: 'getting-started-front-end',
    title: 'Getting Started with Front-End and Web Development',
    issuer: 'United Latino Students Association',
    issued: 'Oct 2025',
    credentialId: 'OCGI5K53R2VH',
    skill: 'Front-End Development',
    partner: 'IBM',
  },
];
