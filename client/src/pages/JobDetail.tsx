import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { MapPin, Briefcase, Clock, CheckCircle, ArrowLeft, Share2, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';

import { trpc } from "@/lib/trpc";
import { sendJobApplicationEmail } from '@/lib/emailService';
import { toast } from 'sonner';

/**
 * Job Detail Page - Chelmark Staffing
 * Design: Corporate Minimalism with Strategic Boldness
 * Detailed job information with application form
 * Enhanced with CV extraction and auto-fill functionality
 */

interface Job {
  id: string;
  title: string;
  sector: 'care' | 'education' | 'fm' | 'security' | 'hospitality' | 'technology';
  sectorLabel: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Temporary' | 'Contract';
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
    location: 'Various UK Locations',
    type: 'Full-time',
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
    location: 'Various UK Locations',
    type: 'Full-time',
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
      'Assess patient needs and develop care plans',
      'Provide direct patient care and monitoring',
      'Administer medications and treatments',
      'Communicate with multidisciplinary teams',
      'Maintain accurate patient records',
      'Support patient education and discharge planning',
      'Maintain infection control and safety standards',
      'Contribute to ward operations and team meetings',
    ],
    benefits: [
      'Competitive NHS salary with annual increments',
      'Comprehensive training and professional development',
      'Pension scheme',
      'Staff wellbeing programs',
      'Flexible working arrangements',
      'Career progression opportunities',
      'Access to study leave',
      'Supportive team environment',
    ],
    postedDate: '2025-11-19',
  },
  'education-001': {
    id: 'education-001',
    title: 'Primary School Teacher',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Inspire young minds as a Primary School Teacher. Lead engaging lessons, support student development, and create a positive learning environment.',
    fullDescription: `We are seeking an enthusiastic Primary School Teacher for a well-regarded primary school in Manchester. This is an excellent opportunity to make a real impact on children's education and development.

You will deliver engaging lessons across the curriculum, support student progress, and create a positive, inclusive learning environment. Working with a supportive team, you'll contribute to the school's mission of nurturing confident, curious learners.

This role is ideal for a passionate educator looking to advance their career in a dynamic school setting.`,
    requirements: [
      'Qualified Teacher Status (QTS)',
      'Experience teaching primary age children',
      'Strong subject knowledge across the curriculum',
      'Excellent classroom management skills',
      'Ability to differentiate teaching for diverse learners',
      'Commitment to safeguarding and child protection',
      'Strong communication and teamwork abilities',
      'DBS clearance',
    ],
    responsibilities: [
      'Plan and deliver engaging lessons',
      'Assess student progress and provide feedback',
      'Maintain accurate records of student achievement',
      'Communicate with parents and carers',
      'Contribute to school events and activities',
      'Support school policies and procedures',
      'Participate in professional development',
      'Collaborate with colleagues on curriculum planning',
    ],
    benefits: [
      'Competitive salary on main pay scale',
      'Pension scheme',
      'Professional development opportunities',
      'Supportive school community',
      'Access to training and resources',
      'Career progression pathways',
      'Staff wellbeing support',
      'Flexible working where possible',
    ],
    postedDate: '2025-11-21',
  },
  'education-002': {
    id: 'education-002',
    title: 'Teaching Assistant',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Support student learning and development as a Teaching Assistant. Work with teachers to create inclusive, engaging classroom experiences.',
    fullDescription: `We are recruiting Teaching Assistants for a progressive secondary school in London. This is a rewarding opportunity to support student learning and make a positive difference in young people's lives.

You will work alongside teachers to deliver lessons, support individual and small group learning, and help create an inclusive classroom environment. Your role will involve assisting with lesson preparation, managing classroom resources, and providing pastoral support to students.

This position is ideal for someone passionate about education and committed to supporting student success.`,
    requirements: [
      'Level 2 qualification or equivalent experience',
      'Experience working with young people',
      'Strong communication and interpersonal skills',
      'Ability to work collaboratively with teachers',
      'Patience and empathy with diverse learners',
      'Commitment to safeguarding',
      'Good organizational skills',
      'DBS clearance',
    ],
    responsibilities: [
      'Support lesson delivery and classroom management',
      'Work with individual and small groups of students',
      'Prepare classroom materials and resources',
      'Assist with student assessments and record-keeping',
      'Provide pastoral support and guidance',
      'Help create an inclusive learning environment',
      'Communicate with parents and teachers',
      'Contribute to school events and activities',
    ],
    benefits: [
      'Competitive hourly rate',
      'Pension scheme eligibility',
      'Professional development opportunities',
      'Supportive school environment',
      'Training and induction provided',
      'Career progression to higher-level roles',
      'Staff wellbeing programs',
      'Flexible scheduling where possible',
    ],
    postedDate: '2025-11-20',
  },
  'fm-001': {
    id: 'fm-001',
    title: 'Facilities Manager',
    sector: 'fm',
    sectorLabel: 'Chelmark FM',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Manage facilities operations for a large corporate building. Oversee maintenance, health and safety, and vendor management.',
    fullDescription: `We are seeking an experienced Facilities Manager for a large corporate office in Birmingham. This is an excellent opportunity to lead facilities operations and ensure a safe, efficient working environment.

You will be responsible for managing building maintenance, health and safety compliance, vendor relationships, and budget management. Working with a small team, you'll ensure the facility meets the highest standards of cleanliness, safety, and functionality.

This role is ideal for a proactive professional with strong leadership and organizational skills.`,
    requirements: [
      'Facilities management qualification or equivalent experience',
      'Minimum 5 years in facilities management role',
      'Knowledge of health and safety regulations',
      'Experience with building maintenance systems',
      'Budget management experience',
      'Strong communication and leadership skills',
      'Problem-solving and decision-making abilities',
      'Computer literacy and systems knowledge',
    ],
    responsibilities: [
      'Oversee daily facilities operations',
      'Manage maintenance contracts and vendors',
      'Ensure health and safety compliance',
      'Manage facilities budget and costs',
      'Supervise facilities team members',
      'Respond to maintenance issues and emergencies',
      'Implement improvements and efficiency measures',
      'Maintain accurate records and documentation',
    ],
    benefits: [
      'Competitive salary with performance bonuses',
      'Pension scheme',
      'Professional development opportunities',
      'Health and wellbeing programs',
      'Career progression pathways',
      'Flexible working arrangements',
      'Staff discounts and benefits',
      'Supportive management team',
    ],
    postedDate: '2025-11-22',
  },
  'fm-002': {
    id: 'fm-002',
    title: 'Commercial Cleaner',
    sector: 'fm',
    sectorLabel: 'Chelmark FM',
    location: 'Various UK Locations',
    type: 'Part-time',
    description: 'Maintain cleanliness and hygiene standards in commercial buildings. Work as part of a professional cleaning team.',
    fullDescription: `We are recruiting Commercial Cleaners for various office buildings across London. This is a flexible opportunity to work with a professional cleaning team and maintain high standards of cleanliness.

You will be responsible for cleaning and maintaining commercial spaces including offices, restrooms, and common areas. Working flexibly, you'll ensure all areas meet our high standards of cleanliness and hygiene.

This role is ideal for reliable, detail-oriented individuals seeking flexible work.`,
    requirements: [
      'Experience in commercial cleaning',
      'Attention to detail and high standards',
      'Ability to work independently and as part of a team',
      'Physical fitness and stamina',
      'Reliability and punctuality',
      'Health and safety awareness',
      'Good communication skills',
      'Flexibility with working hours',
    ],
    responsibilities: [
      'Clean and maintain commercial spaces',
      'Use cleaning equipment and chemicals safely',
      'Empty waste and recycling bins',
      'Report maintenance issues',
      'Maintain cleaning schedules',
      'Follow health and safety procedures',
      'Communicate with team members',
      'Ensure high standards of cleanliness',
    ],
    benefits: [
      'Competitive hourly rate',
      'Flexible working hours',
      'Uniform and equipment provided',
      'Training and support',
      'Pension scheme eligibility',
      'Opportunities for additional shifts',
      'Team environment',
      'Potential for permanent positions',
    ],
    postedDate: '2025-11-20',
  },
  'security-001': {
    id: 'security-001',
    title: 'Security Guard - Corporate Building',
    sector: 'security',
    sectorLabel: 'Chelmark Security',
    location: 'Various UK Locations',
    type: 'Full-time',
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
    location: 'Various UK Locations',
    type: 'Full-time',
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
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Maintain high standards of cleanliness and guest comfort in a luxury hotel. Ensure guest rooms and common areas are immaculate.',
    fullDescription: `We are recruiting Hotel Housekeepers for a luxury hotel in Edinburgh. This is an excellent opportunity to work in a professional hospitality environment where attention to detail and guest service are paramount.

You will maintain the highest standards of cleanliness and comfort in guest rooms and common areas. Working as part of a dedicated housekeeping team, you'll ensure every guest enjoys a comfortable, welcoming stay.

This role is ideal for detail-oriented individuals committed to providing exceptional service.`,
    requirements: [
      'Experience in hotel housekeeping or similar role',
      'Excellent attention to detail',
      'Physical fitness and stamina',
      'Ability to work independently and as part of a team',
      'Reliability and punctuality',
      'Good communication skills',
      'Flexibility with working hours',
      'Commitment to guest satisfaction',
    ],
    responsibilities: [
      'Clean and maintain guest rooms to high standards',
      'Change linens and replenish supplies',
      'Clean bathrooms and common areas',
      'Report maintenance issues',
      'Respond to guest requests promptly',
      'Follow health and safety procedures',
      'Maintain cleaning schedules',
      'Communicate with management and team',
    ],
    benefits: [
      'Competitive salary with annual reviews',
      'Uniform and equipment provided',
      'Training and development programs',
      'Pension scheme',
      'Staff discounts and benefits',
      'Flexible shift patterns',
      'Career progression opportunities',
      'Supportive team environment',
    ],
    postedDate: '2025-11-20',
  },
  'education-003': {
    id: 'education-003',
    title: 'SEN Teacher - Special Educational Needs',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'We are seeking a dedicated SEN Teacher to work with students with special educational needs. You will create individualized learning plans, adapt teaching methods, and provide inclusive education in a supportive environment.',
    fullDescription: `We are recruiting a passionate SEN Teacher to join our inclusive education team across various UK locations. This is an exceptional opportunity to make a meaningful impact in the lives of students with special educational needs.

You will work with students with diverse needs including autism, ADHD, learning disabilities, and behavioral challenges. Your role will involve creating and implementing individualized education plans (IEPs), adapting curriculum materials, and employing specialized teaching strategies to ensure every student can access quality education.

Working in small class sizes with dedicated support staff, you'll have the resources and professional development opportunities to excel in this rewarding role. We're looking for someone who combines strong pedagogical skills with empathy, patience, and a genuine commitment to inclusive education.`,
    requirements: [
      'Qualified Teacher Status (QTS)',
      'SEN qualification or significant experience working with SEN students',
      'DBS clearance',
      'Understanding of SEND Code of Practice',
      'Patience and empathy in working with diverse learners',
      'Experience with individualized education plans (IEPs)',
      'Strong behavior management skills',
      'Commitment to inclusive education principles',
    ],
    responsibilities: [
      'Create and implement individualized education plans for SEN students',
      'Adapt teaching methods and materials to meet diverse learning needs',
      'Assess student progress and adjust interventions accordingly',
      'Collaborate with parents, therapists, and support staff',
      'Maintain detailed records of student development',
      'Implement positive behavior support strategies',
      'Participate in EHCP reviews and multi-agency meetings',
      'Contribute to whole-school SEN initiatives',
    ],
    benefits: [
      'Competitive salary with SEN allowance',
      'Specialized SEN training and CPD opportunities',
      'Small class sizes with dedicated support staff',
      'Teachers\' pension scheme',
      'Professional development budget',
      'School holidays',
      'Supportive leadership team',
      'Career progression opportunities',
    ],
    postedDate: '2025-11-23',
  },
  'education-004': {
    id: 'education-004',
    title: 'Higher-Level Teaching Assistant (HLTA)',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Join our team as a Higher-Level Teaching Assistant supporting teachers in delivering high-quality education. Plan and deliver lessons under teacher supervision, assess student progress, and provide targeted support.',
    fullDescription: `We are seeking an experienced Higher-Level Teaching Assistant to join our education team across various UK locations. This role offers the opportunity to take on additional responsibilities beyond traditional teaching assistant duties.

As an HLTA, you'll plan and deliver lessons under teacher supervision, assess student progress, provide targeted support to individuals and small groups, and take on cover supervision responsibilities. You'll work closely with qualified teachers to ensure high-quality education delivery and positive student outcomes.

This position is ideal for someone who wants to develop their career in education, potentially working towards qualified teacher status, or who enjoys the variety and responsibility that comes with the HLTA role.`,
    requirements: [
      'HLTA qualification or equivalent Level 4 qualification',
      'DBS clearance',
      'Significant experience working in educational settings',
      'Strong subject knowledge across curriculum areas',
      'Excellent communication and organizational skills',
      'Ability to manage classroom behavior effectively',
      'Confidence in planning and delivering lessons',
      'Commitment to student achievement and wellbeing',
    ],
    responsibilities: [
      'Plan and deliver lessons under teacher direction',
      'Assess and monitor student progress',
      'Provide targeted support to individuals and small groups',
      'Cover classes during teacher absence',
      'Maintain accurate records of student work and behavior',
      'Contribute to curriculum planning and development',
      'Support students with additional learning needs',
      'Communicate with parents and carers as required',
    ],
    benefits: [
      'Competitive HLTA salary scale',
      'Professional development and training opportunities',
      'Local government pension scheme',
      'School holidays (term-time only)',
      'Career progression pathways',
      'Supportive working environment',
      'Access to employee assistance programs',
      'Opportunities to work towards QTS',
    ],
    postedDate: '2025-11-24',
  },
  'hospitality-003': {
    id: 'hospitality-003',
    title: 'Food Runner - High-Volume Restaurant',
    sector: 'hospitality',
    sectorLabel: 'Chelmark Hospitality',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Fast-paced Food Runner position in a busy restaurant environment. Deliver food from kitchen to tables efficiently, ensure order accuracy, and maintain high standards of food presentation and customer service.',
    fullDescription: `We are recruiting energetic Food Runners for high-volume restaurants across various UK locations. This is an excellent entry point into the hospitality industry or a great role for someone who thrives in fast-paced environments.

As a Food Runner, you'll be the crucial link between the kitchen and front-of-house teams, ensuring food reaches guests quickly and at the perfect temperature. You'll work in a dynamic environment where attention to detail, speed, and excellent customer service are essential.

This role offers flexible scheduling, the opportunity to earn tips on top of your hourly rate, and the chance to develop your hospitality career with a growing restaurant group. Perfect for energetic individuals who enjoy working as part of a team.`,
    requirements: [
      'Previous restaurant experience preferred but not essential',
      'Physical fitness and stamina for fast-paced environment',
      'Excellent communication and interpersonal skills',
      'Ability to work under pressure during busy service',
      'Team player with positive, can-do attitude',
      'Flexible availability including evenings and weekends',
      'Attention to detail and food safety awareness',
      'Professional appearance and demeanor',
    ],
    responsibilities: [
      'Deliver food from kitchen to tables efficiently and accurately',
      'Ensure food presentation meets restaurant standards',
      'Verify order accuracy before delivery to guests',
      'Assist servers with table service as needed',
      'Maintain cleanliness in service areas',
      'Communicate with kitchen and front-of-house teams',
      'Handle guest inquiries and special requests',
      'Follow food safety and hygiene procedures',
    ],
    benefits: [
      'Competitive hourly rate',
      'Tips and service charge distribution',
      'Staff meals during shifts',
      'Flexible scheduling options',
      'Career progression opportunities within the group',
      'Training and development programs',
      'Staff discounts at group restaurants',
      'Supportive team environment',
    ],
    postedDate: '2025-11-23',
  },
  'education-005': {
    id: 'education-005',
    title: 'School Administrator - Primary/Secondary',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Provide essential administrative support to school leadership and staff. Manage student records, handle communications with parents, coordinate schedules, and support daily school operations.',
    fullDescription: `We are seeking a professional and organized School Administrator to join our education team across various UK locations. This role is the backbone of school operations, ensuring smooth administrative processes and excellent service to students, parents, and staff.

As School Administrator, you'll be the welcoming face of the school office, managing a diverse range of administrative tasks from student records and admissions to parent communications and schedule coordination. You'll work closely with school leadership, teachers, and support staff to ensure the school runs efficiently.

This position offers the satisfaction of contributing to a positive educational environment, school holiday benefits, and the opportunity to develop your career in education administration. We're looking for someone with excellent organizational skills, discretion with confidential information, and a genuine commitment to supporting student success.`,
    requirements: [
      'Previous administrative experience, preferably in education',
      'DBS clearance',
      'Excellent IT skills including MS Office and school management systems',
      'Strong organizational and multitasking abilities',
      'Professional communication skills (written and verbal)',
      'Discretion with confidential information',
      'Attention to detail and accuracy',
      'Customer service orientation',
    ],
    responsibilities: [
      'Manage student records and admissions processes',
      'Handle communications with parents, carers, and external agencies',
      'Coordinate schedules, meetings, and school events',
      'Process attendance records and safeguarding reports',
      'Support school leadership with administrative tasks',
      'Maintain filing systems and databases',
      'Answer phone calls and greet visitors professionally',
      'Assist with financial administration and purchasing',
    ],
    benefits: [
      'Competitive salary',
      'Local government pension scheme',
      'School holidays (term-time working)',
      'Professional development opportunities',
      'Supportive team environment',
      'Access to employee assistance programs',
      'Career progression pathways',
      'Friendly and inclusive workplace culture',
    ],
    postedDate: '2025-11-24',
  },
  'education-006': {
    id: 'education-006',
    title: 'Secondary School Teacher - All Subjects',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Exciting opportunities for qualified Secondary School Teachers across all subject areas. Deliver engaging lessons to Key Stage 3 and 4 students, prepare students for GCSEs, and contribute to a vibrant school community.',
    fullDescription: `We are recruiting qualified Secondary School Teachers across all subject areas for schools throughout the UK. Whether you specialize in English, Mathematics, Science, Humanities, Languages, Arts, or PE, we have exciting opportunities available.

As a Secondary School Teacher, you'll deliver engaging lessons to Key Stage 3 and 4 students, prepare them for GCSE examinations, and contribute to a vibrant school community. You'll have the opportunity to develop innovative teaching approaches, participate in extracurricular activities, and make a lasting impact on young people's lives.

Our schools offer supportive leadership, excellent resources, and a commitment to teacher development. With multiple positions available nationwide, you can find a role that matches your subject specialism and career aspirations. This is an excellent opportunity for both experienced teachers and ECTs looking to develop their careers.`,
    requirements: [
      'Qualified Teacher Status (QTS)',
      'DBS clearance',
      'Subject specialism and strong subject knowledge',
      'Experience teaching secondary students (KS3-4)',
      'Commitment to student achievement and wellbeing',
      'Excellent classroom management skills',
      'Ability to differentiate teaching for diverse learners',
      'Strong communication and interpersonal skills',
    ],
    responsibilities: [
      'Plan and deliver engaging lessons across Key Stages 3 and 4',
      'Prepare students for GCSE examinations',
      'Assess and monitor student progress',
      'Provide feedback and support to students',
      'Maintain accurate records and reports',
      'Contribute to curriculum development',
      'Participate in extracurricular activities',
      'Communicate with parents and carers',
    ],
    benefits: [
      'Competitive salary on M1-UPS3 scale (£30,000-£50,000+)',
      'Teachers\' pension scheme',
      'Comprehensive professional development and CPD',
      'School holidays',
      'Career progression opportunities',
      'Supportive leadership and mentoring',
      'Access to excellent teaching resources',
      'Opportunities for TLR (Teaching and Learning Responsibility) payments',
    ],
    postedDate: '2025-11-25',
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
  const [isLoading, setIsLoading] = useState(false);

  const [captchaToken, setCaptchaToken] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Update Open Graph meta tags dynamically for job sharing
  useEffect(() => {    if (job) {
      // Update OG title
      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute('content', `${job.title} - Chelmark Staffing`);
      }

      // Update OG description
      let ogDescription = document.querySelector('meta[property="og:description"]');
      if (ogDescription) {
        ogDescription.setAttribute('content', job.description);
      }

      // Update Twitter title
      let twitterTitle = document.querySelector('meta[name="twitter:title"]');
      if (twitterTitle) {
        twitterTitle.setAttribute('content', `${job.title} - Chelmark Staffing`);
      }

      // Update Twitter description
      let twitterDescription = document.querySelector('meta[name="twitter:description"]');
      if (twitterDescription) {
        twitterDescription.setAttribute('content', job.description);
      }

      // Update page title
      document.title = `${job.title} - Chelmark Staffing`;
    }

    // Cleanup: restore default meta tags when component unmounts
    return () => {
      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute('content', 'Chelmark Staffing - UK Recruitment Agency');
      }

      let ogDescription = document.querySelector('meta[property="og:description"]');
      if (ogDescription) {
        ogDescription.setAttribute('content', 'Premier UK recruitment agency specializing in Care, Education, FM, Security, Hospitality, and Technology staffing solutions.');
      }

      let twitterTitle = document.querySelector('meta[name="twitter:title"]');
      if (twitterTitle) {
        twitterTitle.setAttribute('content', 'Chelmark Staffing - UK Recruitment Agency');
      }

      let twitterDescription = document.querySelector('meta[name="twitter:description"]');
      if (twitterDescription) {
        twitterDescription.setAttribute('content', 'Premier UK recruitment agency specializing in Care, Education, FM, Security, Hospitality, and Technology staffing solutions.');
      }

      document.title = 'Chelmark Staffing - Recruitment Agency | Care, Education, FM, Security, Hospitality';
    };
  }, [job]);

  if (!job) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <section className="pt-40 pb-16 md:pt-48 md:pb-24 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white">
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

    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (!allowedTypes.includes(file.type)) {
      setCvError('Please upload a PDF, Word document, or text file');
      setCvFile(null);
      setCvFileName('');
      return;
    }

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!captchaToken) {
      setError('Please complete the CAPTCHA verification');
      return;
    }

    if (!cvFile) {
      setError('Please upload your CV');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Send application with CV attachment via EmailJS only
      const result = await sendJobApplicationEmail(
        formData.fullName,
        formData.email,
        formData.phone,
        job.title,
        job.sectorLabel,
        formData.experience,
        cvFile,
        formData.coverLetter
      );

      if (!result.success) {
        throw new Error('Email sending failed: ' + JSON.stringify(result.error));
      }

      setSubmitted(true);
      toast.success('Application submitted successfully! We will review your CV and contact you soon.');
      
      setTimeout(() => {
        setFormData({ fullName: '', email: '', phone: '', resume: '', coverLetter: '', experience: '' });
        setCvFile(null);
        setCvFileName('');
        setCvError('');
        setCaptchaToken('');
        setSubmitted(false);
      }, 3000);
    } catch (err) {
      console.error('Error submitting application:', err);
      setError('Failed to submit application. Please try again.');
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title={`${job.title} | ${job.sectorLabel} Jobs UK`}
        description={`${job.title} vacancy in ${job.location}. ${job.type} role in ${job.sectorLabel}. ${job.description.slice(0, 100)}... Apply now with Chelmark Staffing.`}
        canonical={`/job/${job.id}`}
        keywords={`UK recruitment agency, staffing agency UK, Chelmark Staffing, ${job.title} job UK, ${job.sectorLabel.toLowerCase()} jobs, ${job.location} jobs, Chelmark Staffing vacancies`}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Job Opportunities', url: '/jobs' },
          { name: job.title, url: `/job/${job.id}` },
        ]}
        jsonLd={[{
          '@context': 'https://schema.org',
          '@type': 'JobPosting',
          title: job.title,
          description: job.description,
          hiringOrganization: {
            '@type': 'Organization',
            name: 'Chelmark Staffing Ltd',
            sameAs: 'https://www.chelmark.co.uk',
          },
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressLocality: job.location,
              addressCountry: 'GB',
            },
          },
          employmentType: job.type.toUpperCase().replace('-', '_'),
          datePosted: '2026-01-06',
          validThrough: '2026-12-31',
          url: `https://www.chelmark.co.uk/job/${job.id}`,
        }]}
      />
      <Header />

      <div className="bg-[#F2F3F5] border-b border-gray-200 pt-32 md:pt-36">
        <div className="container py-4">
          <a href="/jobs" className="flex items-center gap-2 text-[#0A1F44] hover:text-[#C1121F] font-semibold transition-colors">
            <ArrowLeft size={18} />
            Back to Job Listings
          </a>
        </div>
      </div>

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
                  <Clock size={18} className="text-[#C1121F]" />
                  Posted {new Date(job.postedDate).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              </div>
            </div>
            <button 
              onClick={async () => {
                const jobUrl = window.location.href;
                const jobTitle = job.title;
                const jobDescription = `${job.sectorLabel} - ${job.location}`;

                // Try Web Share API first (works on modern mobile and desktop browsers)
                if (navigator.share) {
                  try {
                    await navigator.share({
                      title: jobTitle,
                      text: jobDescription,
                      url: jobUrl,
                    });
                    // Don't show success toast - native share dialog is enough feedback
                  } catch (error: any) {
                    // User cancelled - don't show error
                    if (error?.name === 'AbortError') {
                      console.log('User cancelled share');
                    } else {
                      // Real error - fall back to clipboard
                      console.log('Web Share failed, falling back to clipboard:', error);
                      try {
                        await navigator.clipboard.writeText(jobUrl);
                        toast.success('Job link copied to clipboard!');
                      } catch (clipboardError) {
                        console.error('Clipboard also failed:', clipboardError);
                        toast.error('Unable to share. Please copy the URL manually.');
                      }
                    }
                  }
                } else {
                  // Fallback: Copy link to clipboard
                  try {
                    await navigator.clipboard.writeText(jobUrl);
                    toast.success('Job link copied to clipboard!');
                  } catch (error) {
                    console.error('Error copying to clipboard:', error);
                    toast.error('Unable to copy link. Please copy the URL manually.');
                  }
                }
              }}
              className="flex items-center gap-2 px-4 py-2 border border-[#0A1F44] text-[#0A1F44] font-semibold rounded-sm hover:bg-[#0A1F44] hover:text-white transition-colors text-sm md:text-base"
            >
              <Share2 size={18} />
              Share
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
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

              <div className="mb-12">
                <h2 className="text-3xl font-bold text-[#0A1F44] mb-6">What We Offer</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {job.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-gray-50 rounded-sm">
                      <CheckCircle size={20} className="text-[#C1121F] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-gray-50 p-8 rounded-sm border border-gray-200">
                <h3 className="text-2xl font-bold text-[#0A1F44] mb-6">Apply Now</h3>
                {submitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-sm p-6 text-center">
                    <CheckCircle size={48} className="text-green-600 mx-auto mb-4" />
                    <p className="text-green-700 font-semibold">
                      Thank you for your interest. We'll review your application and contact you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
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
                        <label htmlFor="cvUpload" className="flex items-center justify-center w-full px-4 py-8 border-2 border-dashed rounded-sm transition-colors border-gray-300 bg-gray-50 cursor-pointer hover:bg-gray-100 hover:border-[#C1121F]">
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
                            <div className="flex-1">
                              <span className="text-sm text-green-700 font-semibold block">{cvFileName}</span>
                              <span className="text-xs text-green-600">CV ready to submit</span>
                            </div>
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
                      <p className="text-xs text-gray-500 mt-2">
                        This site is protected by reCAPTCHA and the Google <a href="#" className="text-[#C1121F] hover:underline">Privacy Policy</a> and <a href="#" className="text-[#C1121F] hover:underline">Terms of Service</a> apply.
                      </p>
                    </div>

                    {error && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-sm">
                        <p className="text-sm text-red-700">{error}</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-[#C1121F] text-white font-bold py-3 px-4 rounded-sm hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        'Submit Application'
                      )}
                    </button>

                    <p className="text-xs text-gray-600 text-center">
                      By applying, you agree to our <a href="/terms" className="text-[#C1121F] hover:underline">terms and conditions</a>.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <h2 className="text-3xl font-bold text-[#0A1F44] mb-12 text-center">Similar Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.values(jobListings)
              .filter(j => j.sector === job.sector && j.id !== job.id)
              .slice(0, 3)
              .map(similarJob => (
                <a key={similarJob.id} href={`/job/${similarJob.id}`} className="bg-white p-6 rounded-sm border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-block px-2 py-1 bg-[#0A1F44] text-white text-xs font-semibold rounded-sm">
                      {similarJob.sectorLabel.split(' ')[1]}
                    </span>
                    <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-sm">
                      {similarJob.type}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0A1F44] mb-2">{similarJob.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{similarJob.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{similarJob.location}</span>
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
