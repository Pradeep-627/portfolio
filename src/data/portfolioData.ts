export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  image: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  affiliation?: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const PROFILE = {
  name: 'PRADEEP CHE',
  heroTitle: 'PRADEEP',
  displayName: 'Pradeep Che',
  greeting: 'PORTFOLIO',
  headline: 'Software Engineer',
  heroBio:
    'I build practical AI, Computer Vision, and AWS cloud applications using Python, Machine Learning, and modern web technologies.',
  summary:
    'B.E. Computer Science Engineering student focused on building practical software across AI, Computer Vision, Web Development, and AWS Cloud Computing. Passionate about clean engineering, rapid prototyping, and delivering reliable solutions.',
  email: 'pradeepc62007@gmail.com',
  phone: '8220039595',
  formattedPhone: '+91 8220039595',
  linkedin: 'https://www.linkedin.com/in/pradeepc6',
  linkedinLabel: 'linkedin.com/in/pradeepc6',
  github: 'https://github.com/Pradeep-627',
  githubLabel: 'github.com/Pradeep-627',
  location: 'Chennai, India',
  languages: ['English', 'Tamil'],
  resumePath: '/Pradeep_Che_Resume.pdf',
};

export const CORE_SKILLS: string[] = [
  'Python',
  'Machine Learning',
  'Computer Vision (OpenCV · YOLO)',
  'AWS Cloud',
  'React & TypeScript',
  'FastAPI',
  'SQL & MySQL',
  'Git',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages & Data',
    items: ['Python', 'Java', 'C', 'SQL', 'Pandas', 'NumPy'],
  },
  {
    title: 'AI & Computer Vision',
    items: ['Machine Learning', 'OpenCV', 'YOLOv8', 'EasyOCR'],
  },
  {
    title: 'Cloud & Serverless (AWS)',
    items: ['EC2 & VPC', 'S3 & CloudFront', 'AWS Lambda', 'API Gateway', 'RDS & IAM'],
  },
  {
    title: 'Web, Backend & Tooling',
    items: ['React & Next.js', 'FastAPI', 'MySQL', 'Git & GitHub', 'Linux'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'legilens-ai',
    title: 'LegiLens AI',
    category: 'AI & Legal Tech',
    summary:
      'AI-powered legal document analyzer designed to identify unfair, risky, and potentially illegal clauses in contracts.',
    highlights: [
      'Detects risky and potentially non-compliant contract clauses automatically.',
      'Generates fairness scores and simplified, plain-language legal explanations.',
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Python', 'FastAPI'],
    githubUrl: 'https://github.com/Pradeep-627',
    image: '/projects/legilens.png',
  },
  {
    id: 'ecopath',
    title: 'EcoPath',
    category: 'Sustainability & Data',
    summary:
      'Real-time carbon-aware navigation system recommending cleaner, low-emission routes using air quality (AQI) and road network data.',
    highlights: [
      'Combines live AQI metrics with road network information for greener routing.',
      'Compares the fastest route against an eco-friendly route with estimated CO₂ savings.',
    ],
    technologies: ['Python', 'AQI Data', 'Road Network Data'],
    githubUrl: 'https://github.com/Pradeep-627',
    image: '/projects/ecopath.png',
  },
  {
    id: 'anpr-vehicle-tracking',
    title: 'Automatic Number Plate Detection & Vehicle Tracking',
    category: 'Computer Vision',
    summary:
      'Computer vision pipeline that automatically detects vehicles, reads license plates, and logs entry/exit timestamps.',
    highlights: [
      'Detects vehicles and extracts license plate text using YOLO and EasyOCR.',
      'Automates vehicle entry and exit logging with accurate date and time records.',
    ],
    technologies: ['Python', 'OpenCV', 'YOLO', 'EasyOCR'],
    githubUrl: 'https://github.com/Pradeep-627',
    image: '/projects/anpr.png',
  },
  {
    id: 'serverless-file-processing',
    title: 'Serverless File Upload & Processing System',
    category: 'AWS Cloud Architecture',
    summary:
      'Event-driven serverless application for uploading, securing, and automating file processing in the cloud.',
    highlights: [
      'Automated file processing workflows triggered through AWS Lambda.',
      'Integrated API Gateway for request routing and IAM for fine-grained access control.',
    ],
    technologies: ['AWS S3', 'AWS Lambda', 'API Gateway', 'IAM', 'CloudWatch'],
    githubUrl: 'https://github.com/Pradeep-627',
    image: '/projects/serverless.png',
  },
  {
    id: 'cloud-static-hosting',
    title: 'Cloud-Based Static Website Hosting',
    category: 'AWS Cloud Infrastructure',
    summary:
      'Responsive static website deployment architected for fast global content delivery on AWS.',
    highlights: [
      'Configured S3 static website hosting and public access permissions.',
      'Integrated Amazon CloudFront CDN for low-latency content delivery.',
    ],
    technologies: ['AWS S3', 'CloudFront', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Pradeep-627',
    image: '/projects/cloud-hosting.png',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering (B.E.) in Computer Science and Engineering',
    institution: 'Rajalakshmi Institute of Technology, Chennai',
    affiliation: 'Affiliated to Anna University',
    period: 'Expected Graduation: 2028',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Academy Graduate – Cloud Architecting',
    issuer: 'AWS Academy',
  },
  {
    title: 'Automation Developer Associate Training',
    issuer: 'UiPath Academy',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];
