import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MapPin, Briefcase, Clock, DollarSign, CheckCircle, ArrowLeft, Share2 } from 'lucide-react';
import { useState } from 'react';
import { useLocation } from 'wouter';

/**
 * Job Detail Page - Chelmark Staffing Ltd
 * Design: Corporate Minimalism with Strategic Boldness
 * Detailed job information with application form
 */

interface Job {
  id: string;
  title: string;
  sector: 'care' | 'education' | 'fm' | 'security' | 'hospitality';
  sectorLabel: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Temporary' | 'Contract';
  salary: string;
  description: string;
  fullDescription: string;
  requirements: string[];
  benefits: string[];
  responsibilities: string[];
  postedDate: string;
}

const jobListings: Record<string, Job> = {
  'care-001': {
    id: 'care-001',
    title: 'Care Worker - Residential Home',
    sector: 'care',
    sectorLabel: 'Chelmark Care',
    location: 'Birmingham, West Midlands',
    type: 'Full-time',
    salary: '£22,000 - £25,000 per annum',
    description: 'We are seeking compassionate and dedicated Care Workers for a well-established residential care home. You will provide direct care and support to elderly residents, ensuring their dignity and independence.',
    fullDescription: `We are seeking compassionate and dedicated Care Workers for a well-established residential care home in Birmingham. This is an excellent opportunity to join a supportive team and make a meaningful difference in the lives of elderly residents.

You will provide direct care and support to residents, ensuring their dignity, independence, and wellbeing are maintained at all times. Working in a modern, well-resourced facility, you'll be part of a team committed to delivering high-quality care and creating a warm, inclusive environment.

This role offers the chance to develop your skills in a professional setting with ongoing training and support from experienced colleagues. If you're passionate about care and looking for a rewarding career, we'd love to hear from you.`,
    requirements: [
      'Level 2 or 3 Health and Social Care qualification',
      'DBS clearance (or willingness to obtain)',
      'Experience in care settings (minimum 1 year)',
      'Excellent communication and interpersonal skills',
      'Ability to work shifts including weekends and bank holidays',
      'Physical fitness and ability to assist with personal care',
      'Compassionate and patient approach to care',
      'Commitment to safeguarding and dignity in care',
    ],
    responsibilities: [
      'Provide personal care assistance including washing, dressing, and toileting',
      'Support residents with medication reminders and health monitoring',
      'Assist with meal preparation and dining support',
      'Maintain accurate records and report to senior staff',
      'Participate in activities and social engagement programs',
      'Maintain a clean and safe environment',
      'Respond to resident requests and concerns promptly',
      'Work collaboratively with the care team',
    ],
    benefits: [
      'Competitive salary with annual pay reviews',
      'Comprehensive training and development programs',
      'Occupational pension scheme',
      'Staff discounts on products and services',
      'Supportive and inclusive workplace culture',
      'Opportunities for career progression',
      'Access to employee wellbeing programs',
      'Flexible shift patterns where possible',
    ],
    postedDate: '2025-11-20',
  },
  'care-002': {
    id: 'care-002',
    title: 'Registered Nurse - Hospital',
    sector: 'care',
    sectorLabel: 'Chelmark Care',
    location: 'London, Greater London',
    type: 'Full-time',
    salary: '£28,000 - £35,000 per annum',
    description: 'Join our team as a Registered Nurse in a busy NHS hospital. Provide high-quality patient care, work collaboratively with healthcare teams, and make a real difference in patients\' lives.',
    fullDescription: `We are recruiting Registered Nurses for a busy NHS hospital in London. This is an exciting opportunity to work in a dynamic healthcare environment where you'll deliver high-quality patient care and contribute to positive patient outcomes.

As a Registered Nurse, you'll work as part of a multidisciplinary team, providing compassionate care to patients across various specialties. You'll be responsible for assessing patient needs, planning and delivering care, and collaborating with doctors, therapists, and other healthcare professionals.

This role offers exposure to diverse clinical experiences, ongoing professional development, and the opportunity to work in a supportive environment where your contribution is valued.`,
    requirements: [
      'NMC (Nursing and Midwifery Council) registration',
      'Relevant nursing qualification (RN or equivalent)',
      'Minimum 2 years experience in hospital settings',
      'Strong clinical knowledge and assessment skills',
      'Ability to manage multiple patients and priorities',
      'Excellent communication and teamwork skills',
      'Commitment to continuing professional development',
      'DBS clearance',
    ],
    responsibilities: [
      'Assess and monitor patient health status',
      'Plan and deliver individualized patient care',
      'Administer medications and treatments as prescribed',
      'Maintain accurate and timely patient records',
      'Collaborate with multidisciplinary teams',
      'Provide emotional support to patients and families',
      'Ensure infection control and safety protocols',
      'Participate in ward rounds and clinical meetings',
    ],
    benefits: [
      'Competitive NHS salary with progression',
      'Comprehensive pension scheme',
      'Professional development and training',
      'Flexible working arrangements',
      'Staff health and wellbeing programs',
      'Access to staff facilities',
      'Supportive team environment',
      'Career advancement opportunities',
    ],
    postedDate: '2025-11-22',
  },
  'education-001': {
    id: 'education-001',
    title: 'Primary School Teacher',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Manchester, Greater Manchester',
    type: 'Full-time',
    salary: '£26,000 - £32,000 per annum',
    description: 'Seeking an enthusiastic Primary School Teacher to deliver engaging lessons across Key Stage 1 or 2. Create a positive learning environment and inspire young minds.',
    fullDescription: `We are seeking an enthusiastic and dedicated Primary School Teacher for a well-regarded primary school in Manchester. This is an excellent opportunity to join a supportive school community and inspire young learners.

You will deliver engaging, well-planned lessons across Key Stage 1 or 2, creating a positive and inclusive learning environment where all children can thrive. Working collaboratively with colleagues, you'll contribute to the school's mission of educational excellence and personal development.

The school values creativity, innovation, and a child-centered approach to teaching. If you're passionate about education and committed to making a difference in children's lives, we'd like to hear from you.`,
    requirements: [
      'Qualified Teacher Status (QTS) or equivalent',
      'DBS clearance (or willingness to obtain)',
      'Minimum 2 years teaching experience',
      'Subject expertise in core subjects (English, Maths, Science)',
      'Strong classroom management skills',
      'Passion for education and child development',
      'Excellent communication skills',
      'Ability to work collaboratively',
    ],
    responsibilities: [
      'Plan and deliver high-quality lessons',
      'Assess and monitor student progress',
      'Create a positive and inclusive classroom environment',
      'Maintain detailed records and reports',
      'Communicate with parents and carers',
      'Participate in school events and activities',
      'Contribute to school development initiatives',
      'Safeguard student wellbeing and safety',
    ],
    benefits: [
      'Competitive salary on the main pay scale',
      'Defined benefit pension scheme',
      'Professional development opportunities',
      'School holidays and flexible working',
      'Supportive school culture',
      'Access to staff facilities',
      'Career progression opportunities',
      'Collaborative and inclusive environment',
    ],
    postedDate: '2025-11-21',
  },
  'education-002': {
    id: 'education-002',
    title: 'Teaching Assistant - Secondary School',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Leeds, West Yorkshire',
    type: 'Full-time',
    salary: '£18,000 - £21,000 per annum',
    description: 'Support secondary school students in their learning journey. Work with teachers to deliver lessons, provide one-on-one support, and help create an inclusive classroom environment.',
    fullDescription: `We are recruiting Teaching Assistants for a thriving secondary school in Leeds. This is a rewarding opportunity to support student learning and contribute to a positive school environment.

As a Teaching Assistant, you'll work alongside teachers to deliver lessons, provide targeted support to students who need additional help, and contribute to creating an inclusive classroom. You'll have the opportunity to develop your skills and knowledge while making a real difference in young people's lives.

This role is ideal for someone passionate about education and committed to supporting student success.`,
    requirements: [
      'Level 2 or 3 qualification (or equivalent experience)',
      'DBS clearance (or willingness to obtain)',
      'Experience working with young people',
      'Good communication and interpersonal skills',
      'Patience, empathy, and a positive attitude',
      'Ability to follow instructions and work as part of a team',
      'Basic IT skills',
      'Commitment to safeguarding',
    ],
    responsibilities: [
      'Support teachers in lesson delivery',
      'Provide one-on-one or small group support to students',
      'Help manage classroom behavior and routines',
      'Prepare learning materials and resources',
      'Monitor and record student progress',
      'Assist with school events and activities',
      'Support students with special educational needs',
      'Maintain confidentiality and professional standards',
    ],
    benefits: [
      'Competitive hourly rate',
      'Pension scheme eligibility',
      'Training and development opportunities',
      'School holidays',
      'Supportive school culture',
      'Career progression to teacher training',
      'Access to staff facilities',
      'Inclusive and welcoming environment',
    ],
    postedDate: '2025-11-19',
  },
  'fm-001': {
    id: 'fm-001',
    title: 'Facilities Manager - Corporate Office',
    sector: 'fm',
    sectorLabel: 'Chelmark FM',
    location: 'London, Greater London',
    type: 'Full-time',
    salary: '£32,000 - £40,000 per annum',
    description: 'Manage all aspects of facilities operations for a large corporate office. Oversee maintenance, cleaning, security, and vendor management to ensure a safe and efficient workplace.',
    fullDescription: `We are seeking an experienced Facilities Manager for a large corporate office in London. This is a key role responsible for managing all aspects of facilities operations to ensure a safe, efficient, and welcoming workplace.

You will oversee maintenance, cleaning, security, and vendor management, working with internal teams and external contractors. Your role will be crucial in maintaining building standards, managing budgets, and ensuring compliance with health and safety regulations.

This is an excellent opportunity for an experienced facilities professional to lead operations in a dynamic corporate environment.`,
    requirements: [
      'Facilities Management qualification or equivalent experience (5+ years)',
      'Strong organizational and project management skills',
      'Experience with budget management and cost control',
      'Knowledge of health and safety regulations',
      'Leadership and team management experience',
      'Excellent communication skills',
      'Problem-solving and decision-making abilities',
      'Proficiency with facilities management software',
    ],
    responsibilities: [
      'Oversee daily facilities operations',
      'Manage maintenance and repair schedules',
      'Supervise cleaning and housekeeping staff',
      'Manage vendor relationships and contracts',
      'Monitor and control facilities budgets',
      'Ensure compliance with health and safety standards',
      'Respond to facilities issues and emergencies',
      'Plan and implement facilities improvements',
    ],
    benefits: [
      'Competitive salary with performance bonuses',
      'Company car allowance',
      'Comprehensive pension scheme',
      'Professional development opportunities',
      'Health and wellbeing programs',
      'Flexible working arrangements',
      'Career progression opportunities',
      'Supportive management team',
    ],
    postedDate: '2025-11-22',
  },
  'fm-002': {
    id: 'fm-002',
    title: 'Cleaner - Commercial Building',
    sector: 'fm',
    sectorLabel: 'Chelmark FM',
    location: 'Bristol, South West',
    type: 'Part-time',
    salary: '£11.50 - £13.00 per hour',
    description: 'Join our cleaning team for a commercial office building. Maintain high standards of cleanliness in office spaces, restrooms, and common areas.',
    fullDescription: `We are recruiting Cleaners for a commercial office building in Bristol. This is an ideal opportunity for someone who takes pride in maintaining clean and hygienic environments.

You will be responsible for cleaning office spaces, restrooms, and common areas to the highest standards. Working as part of a cleaning team, you'll ensure the building is always welcoming and well-maintained.

This role offers flexible part-time hours, making it suitable for those seeking work-life balance.`,
    requirements: [
      'Experience in commercial cleaning',
      'Attention to detail and high standards',
      'Reliability and punctuality',
      'Physical fitness and stamina',
      'Ability to work independently and as part of a team',
      'Good communication skills',
      'Basic health and safety knowledge',
      'Flexibility with scheduling',
    ],
    responsibilities: [
      'Clean and maintain office spaces',
      'Clean and sanitize restrooms',
      'Empty bins and dispose of waste appropriately',
      'Maintain cleaning equipment and supplies',
      'Report maintenance issues',
      'Follow health and safety protocols',
      'Work efficiently to meet schedules',
      'Maintain professional appearance',
    ],
    benefits: [
      'Competitive hourly rate',
      'Flexible part-time hours',
      'Training and support provided',
      'Friendly team environment',
      'Potential for additional hours',
      'Uniform and equipment provided',
      'Opportunities for advancement',
      'Inclusive workplace culture',
    ],
    postedDate: '2025-11-20',
  },
  'security-001': {
    id: 'security-001',
    title: 'Security Guard - Corporate Building',
    sector: 'security',
    sectorLabel: 'Chelmark Security',
    location: 'London, Greater London',
    type: 'Full-time',
    salary: '£24,000 - £28,000 per annum',
    description: 'Provide professional security services for a prestigious corporate building. Monitor access, conduct patrols, respond to incidents, and maintain a safe environment.',
    fullDescription: `We are recruiting Security Guards for a prestigious corporate building in London. This is an excellent opportunity to work in a professional security role where you'll make a real difference in maintaining safety and security.

You will monitor building access, conduct regular patrols, respond to security incidents, and maintain detailed records. Working as part of a security team, you'll ensure the building and its occupants remain safe and secure at all times.

This role requires professionalism, vigilance, and excellent communication skills.`,
    requirements: [
      'SIA Door Supervisor or Security Guard license',
      'DBS clearance',
      'Physical fitness and good health',
      'Excellent communication and interpersonal skills',
      'Ability to remain calm under pressure',
      'Strong observational and problem-solving skills',
      'Professional appearance and demeanor',
      'Ability to work shifts including nights and weekends',
    ],
    responsibilities: [
      'Monitor building access and entry points',
      'Conduct regular security patrols',
      'Respond to security incidents and alarms',
      'Maintain detailed incident reports',
      'Check credentials and visitor identification',
      'Enforce security policies and procedures',
      'Communicate with emergency services when needed',
      'Maintain professional standards at all times',
    ],
    benefits: [
      'Competitive salary with shift allowances',
      'Uniform and equipment provided',
      'Training and development opportunities',
      'Pension scheme',
      'Health and wellbeing programs',
      'Supportive team environment',
      'Career progression opportunities',
      'Flexible shift patterns',
    ],
    postedDate: '2025-11-21',
  },
  'security-002': {
    id: 'security-002',
    title: 'Event Security Staff',
    sector: 'security',
    sectorLabel: 'Chelmark Security',
    location: 'Various UK Locations',
    type: 'Temporary',
    salary: '£12.50 - £15.00 per hour',
    description: 'Join our team for high-profile events and conferences. Provide security, manage crowds, and ensure attendee safety at major venues.',
    fullDescription: `We are recruiting Event Security Staff for high-profile events and conferences across the UK. This is a dynamic role perfect for those seeking flexible, varied work in the security industry.

You will provide professional security services at major events, managing crowds, checking credentials, and ensuring attendee safety. Working as part of a security team, you'll gain valuable experience in event management and security.

This temporary role offers flexibility and the opportunity to work at prestigious venues and events.`,
    requirements: [
      'SIA license (preferred but not essential)',
      'Experience in event or crowd management',
      'Physical fitness and good health',
      'Professional appearance and demeanor',
      'Excellent communication skills',
      'Team player mentality',
      'Ability to work in fast-paced environments',
      'Flexibility with scheduling',
    ],
    responsibilities: [
      'Provide security at event entrances',
      'Check credentials and manage access',
      'Monitor crowd behavior and manage queues',
      'Respond to security concerns',
      'Communicate with event organizers',
      'Maintain professional standards',
      'Assist with emergency procedures',
      'Report incidents and concerns',
    ],
    benefits: [
      'Competitive hourly rate',
      'Flexible scheduling',
      'Variety of event experiences',
      'Training and support provided',
      'Potential for regular assignments',
      'Team environment',
      'Professional development',
      'Opportunities for advancement',
    ],
    postedDate: '2025-11-18',
  },
  'hospitality-001': {
    id: 'hospitality-001',
    title: 'Chef - Fine Dining Restaurant',
    sector: 'hospitality',
    sectorLabel: 'Chelmark Hospitality',
    location: 'London, Greater London',
    type: 'Full-time',
    salary: '£28,000 - £36,000 per annum',
    description: 'Lead our kitchen team in a prestigious fine dining establishment. Create exceptional dishes, manage food costs, and maintain the highest culinary standards.',
    fullDescription: `We are seeking an experienced Chef for a prestigious fine dining restaurant in London. This is an exciting opportunity to lead a kitchen team and showcase your culinary expertise in a world-class establishment.

You will create exceptional dishes, manage kitchen operations, control food costs, and maintain the highest standards of food quality and presentation. Working with a talented team, you'll contribute to the restaurant's reputation for culinary excellence.

This role is ideal for a passionate, creative chef looking to advance their career in fine dining.`,
    requirements: [
      'Culinary qualification or equivalent experience (5+ years)',
      'Leadership and kitchen management experience',
      'Extensive knowledge of fine dining cuisine',
      'Food safety and hygiene certification',
      'Creative and innovative approach to cooking',
      'Strong organizational and time management skills',
      'Excellent communication abilities',
      'Passion for food and culinary excellence',
    ],
    responsibilities: [
      'Lead and manage the kitchen team',
      'Plan menus and create new dishes',
      'Ensure food quality and presentation standards',
      'Manage food costs and inventory',
      'Train and develop kitchen staff',
      'Maintain health and safety standards',
      'Coordinate with front-of-house staff',
      'Oversee kitchen operations and efficiency',
    ],
    benefits: [
      'Competitive salary with performance bonuses',
      'Staff meals provided',
      'Professional development opportunities',
      'Pension scheme',
      'Health and wellbeing programs',
      'Supportive management team',
      'Career advancement opportunities',
      'Collaborative team environment',
    ],
    postedDate: '2025-11-22',
  },
  'hospitality-002': {
    id: 'hospitality-002',
    title: 'Hotel Housekeeper',
    sector: 'hospitality',
    sectorLabel: 'Chelmark Hospitality',
    location: 'Edinburgh, Scotland',
    type: 'Full-time',
    salary: '£19,000 - £22,000 per annum',
    description: 'Maintain the highest standards of cleanliness and comfort in a luxury hotel. Prepare rooms, handle guest requests, and contribute to exceptional guest experiences.',
    fullDescription: `We are recruiting Hotel Housekeepers for a luxury hotel in Edinburgh. This is an excellent opportunity to work in a prestigious hospitality environment and contribute to exceptional guest experiences.

You will maintain the highest standards of cleanliness and comfort in guest rooms and public areas. Your attention to detail and guest service orientation will be crucial in ensuring guests enjoy their stay and want to return.

This role offers the opportunity to work in a supportive, professional environment in one of the UK's most beautiful cities.`,
    requirements: [
      'Experience in hotel housekeeping or similar role',
      'Attention to detail and high standards',
      'Physical fitness and stamina',
      'Guest service orientation',
      'Reliability and punctuality',
      'Good communication skills',
      'Ability to work as part of a team',
      'Flexibility with shift patterns',
    ],
    responsibilities: [
      'Clean and prepare guest rooms to high standards',
      'Clean and maintain public areas',
      'Handle guest requests and concerns',
      'Report maintenance issues',
      'Maintain inventory of cleaning supplies',
      'Follow health and safety protocols',
      'Maintain professional appearance',
      'Contribute to guest satisfaction',
    ],
    benefits: [
      'Competitive salary',
      'Staff accommodation available',
      'Comprehensive training program',
      'Staff discounts on hotel services',
      'Pension scheme',
      'Health and wellbeing programs',
      'Career progression opportunities',
      'Supportive team environment',
    ],
    postedDate: '2025-11-19',
  },
};

export default function JobDetail() {
  const [location] = useLocation();
  const jobId = location.split('/').pop();
  const job = jobId ? jobListings[jobId] : null;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    resume: '',
    coverLetter: '',
    experience: '',
  });

  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvFileName, setCvFileName] = useState('');
  const [cvError, setCvError] = useState('');

  const [captchaToken, setCaptchaToken] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!job) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white">
          <div className="container text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Job Not Found</h1>
            <p className="text-lg text-gray-300 mb-8">
              The job listing you're looking for doesn't exist or has been removed.
            </p>
            <a href="/jobs" className="btn-secondary inline-block">
              Back to Job Listings
            </a>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (!allowedTypes.includes(file.type)) {
      setCvError('Please upload a PDF, Word document, or text file');
      setCvFile(null);
      setCvFileName('');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setCvError('File size must be less than 5MB');
      setCvFile(null);
      setCvFileName('');
      return;
    }

    setCvFile(file);
    setCvFileName(file.name);
    setCvError('');
  };

  const handleCaptchaChange = (token: string) => {
    setCaptchaToken(token);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate CAPTCHA
    if (!captchaToken) {
      setError('Please complete the CAPTCHA verification');
      return;
    }

    // Validate CV file
    if (!cvFile) {
      setError('Please upload your CV');
      return;
    }

    console.log('Application submitted:', { jobId, ...formData, cvFile: cvFile.name, captcha: captchaToken });
    setSubmitted(true);
    setError('');
    setTimeout(() => {
      setFormData({ fullName: '', email: '', phone: '', resume: '', coverLetter: '', experience: '' });
      setCvFile(null);
      setCvFileName('');
      setCvError('');
      setCaptchaToken('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Back Button */}
      <div className="bg-[#F2F3F5] border-b border-gray-200">
        <div className="container py-4">
          <a href="/jobs" className="flex items-center gap-2 text-[#0A1F44] hover:text-[#C1121F] font-semibold transition-colors">
            <ArrowLeft size={18} />
            Back to Job Listings
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12 md:py-16 bg-white border-b border-gray-200">
        <div className="container">
          <div className="flex items-start justify-between gap-6 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-block px-3 py-1 bg-[#0A1F44] text-white text-xs font-semibold rounded-sm">
                  {job.sectorLabel.split(' ')[1]}
                </div>
                <div className="inline-block px-3 py-1 bg-[#F2F3F5] text-[#0A1F44] text-xs font-semibold rounded-sm">
                  {job.type}
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-4">
                {job.title}
              </h1>
              <div className="flex flex-wrap gap-6 text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-[#C1121F]" />
                  {job.location}
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign size={18} className="text-[#C1121F]" />
                  {job.salary}
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-[#C1121F]" />
                  Posted {new Date(job.postedDate).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              </div>
            </div>
            <button className="hidden md:flex items-center gap-2 px-4 py-2 border border-[#0A1F44] text-[#0A1F44] font-semibold rounded-sm hover:bg-[#0A1F44] hover:text-white transition-colors">
              <Share2 size={18} />
              Share
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Description */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-[#0A1F44] mb-6">About the Role</h2>
                <div className="prose prose-sm max-w-none text-gray-700 space-y-4">
                  {job.fullDescription.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Responsibilities */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-[#0A1F44] mb-6">Key Responsibilities</h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-[#C1121F] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-[#0A1F44] mb-6">Requirements</h2>
                <ul className="space-y-3">
                  {job.requirements.map((requirement, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-[#C1121F] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="text-3xl font-bold text-[#0A1F44] mb-6">What We Offer</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {job.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-[#F2F3F5] rounded-sm">
                      <CheckCircle size={20} className="text-[#C1121F] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar - Application Form */}
            <div className="lg:col-span-1">
              <div className="bg-[#F2F3F5] p-8 rounded-sm sticky top-24">
                <h3 className="text-2xl font-bold text-[#0A1F44] mb-6">Apply Now</h3>

                {submitted ? (
                  <div className="text-center py-8">
                    <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
                      <CheckCircle size={32} className="text-green-600" />
                    </div>
                    <h4 className="text-lg font-bold text-green-600 mb-2">Application Submitted!</h4>
                    <p className="text-gray-600 text-sm">
                      Thank you for your interest. We'll review your application and contact you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C1121F] focus:border-transparent"
                        placeholder="Your name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C1121F] focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C1121F] focus:border-transparent"
                        placeholder="0121 269 0130"
                      />
                    </div>

                    {/* Experience */}
                    <div>
                      <label htmlFor="experience" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Relevant Experience *
                      </label>
                      <textarea
                        id="experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C1121F] focus:border-transparent resize-none text-sm"
                        placeholder="Tell us about your relevant experience..."
                      />
                    </div>

                    {/* Cover Letter */}
                    <div>
                      <label htmlFor="coverLetter" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Cover Letter
                      </label>
                      <textarea
                        id="coverLetter"
                        name="coverLetter"
                        value={formData.coverLetter}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C1121F] focus:border-transparent resize-none text-sm"
                        placeholder="Optional: Tell us why you're interested in this role..."
                      />
                    </div>

                    {/* Resume/CV Upload */}
                    <div>
                      <label htmlFor="cvUpload" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Upload Your CV/Resume *
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          id="cvUpload"
                          onChange={handleCVUpload}
                          accept=".pdf,.doc,.docx,.txt"
                          className="hidden"
                        />
                        <label htmlFor="cvUpload" className="flex items-center justify-center w-full px-4 py-8 border-2 border-dashed border-gray-300 rounded-sm bg-gray-50 cursor-pointer hover:bg-gray-100 hover:border-[#C1121F] transition-colors">
                          <div className="text-center">
                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                              <path d="M28 8H12a4 4 0 00-4 4v20a4 4 0 004 4h24a4 4 0 004-4V20m-8-12l-4-4m0 0l-4 4m4-4v12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <p className="mt-2 text-sm text-gray-600">
                              <span className="font-semibold text-[#C1121F]">Click to upload</span> or drag and drop
                            </p>
                            <p className="text-xs text-gray-500 mt-1">PDF, Word, or TXT (Max 5MB)</p>
                          </div>
                        </label>
                      </div>
                      {cvFileName && (
                        <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-sm flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-sm text-green-700 font-semibold">{cvFileName}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setCvFile(null);
                              setCvFileName('');
                              const input = document.getElementById('cvUpload') as HTMLInputElement;
                              if (input) input.value = '';
                            }}
                            className="text-red-600 hover:text-red-800 font-semibold text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      )}
                      {cvError && (
                        <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-sm">
                          <p className="text-sm text-red-700">{cvError}</p>
                        </div>
                      )}
                    </div>

                    {/* CAPTCHA Verification */}
                    <div className="bg-white p-3 rounded-sm border-2 border-gray-300">
                      <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Verification *
                      </label>
                      <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-sm border border-gray-300">
                        <input
                          type="checkbox"
                          id="jobCaptcha"
                          checked={captchaToken !== ''}
                          onChange={(e) => handleCaptchaChange(e.target.checked ? 'verified' : '')}
                          className="w-5 h-5 cursor-pointer accent-[#C1121F]"
                        />
                        <label htmlFor="jobCaptcha" className="text-xs text-gray-700 cursor-pointer flex-1">
                          I'm not a robot
                        </label>
                      </div>
                    </div>

                    {error && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-sm text-red-700 text-sm text-center">
                        {error}
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full btn-secondary"
                    >
                      Submit Application
                    </button>

                    <p className="text-xs text-gray-600 text-center">
                      By applying, you agree to our terms and conditions.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Jobs */}
      <section className="py-16 md:py-24 bg-[#F2F3F5]">
        <div className="container">
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-12 text-center">Similar Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.values(jobListings)
              .filter(j => j.sector === job.sector && j.id !== job.id)
              .slice(0, 3)
              .map(similarJob => (
                <a
                  key={similarJob.id}
                  href={`/job/${similarJob.id}`}
                  className="bg-white p-6 rounded-sm shadow-premium hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="inline-block px-3 py-1 bg-[#0A1F44] text-white text-xs font-semibold rounded-sm mb-4">
                    {similarJob.sectorLabel.split(' ')[1]}
                  </div>
                  <h3 className="text-xl font-bold text-[#0A1F44] mb-2">
                    {similarJob.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {similarJob.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin size={14} className="text-[#C1121F]" />
                    {similarJob.location}
                  </div>
                </a>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
