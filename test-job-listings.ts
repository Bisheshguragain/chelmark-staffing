/**
 * Test to verify all job listings have complete data
 */

interface Job {
  id: string;
  title: string;
  sector: string;
  sectorLabel: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: string;
}

// Simulated job listings (copy from JobListings.tsx)
const newJobs: Job[] = [
  {
    id: 'education-003',
    title: 'SEN Teacher - Special Educational Needs',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'We are seeking a dedicated SEN Teacher to work with students with special educational needs. You will create individualized learning plans, adapt teaching methods, and provide inclusive education in a supportive environment. Work with students with diverse needs including autism, ADHD, and learning disabilities.',
    requirements: [
      'Qualified Teacher Status (QTS)',
      'SEN qualification or significant experience',
      'DBS clearance',
      'Understanding of SEND Code of Practice',
      'Patience and empathy',
      'Experience with individualized education plans (IEPs)',
    ],
    benefits: ['Competitive salary with SEN allowance', 'Specialized training', 'Small class sizes', 'Pension scheme', 'Professional development'],
    postedDate: '2025-11-23',
  },
  {
    id: 'education-004',
    title: 'Higher-Level Teaching Assistant (HLTA)',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Join our team as a Higher-Level Teaching Assistant supporting teachers in delivering high-quality education. Plan and deliver lessons under teacher supervision, assess student progress, and provide targeted support to individuals and small groups. Take on additional responsibilities including cover supervision.',
    requirements: [
      'HLTA qualification or equivalent',
      'DBS clearance',
      'Experience working in educational settings',
      'Strong subject knowledge',
      'Excellent communication and organizational skills',
      'Ability to manage classroom behavior',
    ],
    benefits: ['Competitive HLTA salary', 'Professional development opportunities', 'Pension scheme', 'School holidays', 'Career progression'],
    postedDate: '2025-11-24',
  },
  {
    id: 'hospitality-003',
    title: 'Food Runner - High-Volume Restaurant',
    sector: 'hospitality',
    sectorLabel: 'Chelmark Hospitality',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Fast-paced Food Runner position in a busy restaurant environment. Deliver food from kitchen to tables efficiently, ensure order accuracy, assist servers, and maintain high standards of food presentation and customer service. Perfect for energetic individuals who thrive in dynamic settings.',
    requirements: [
      'Previous restaurant experience preferred',
      'Physical fitness and stamina',
      'Excellent communication skills',
      'Ability to work under pressure',
      'Team player with positive attitude',
      'Flexible availability including evenings and weekends',
    ],
    benefits: ['Competitive hourly rate', 'Tips and service charge', 'Staff meals', 'Flexible scheduling', 'Career progression opportunities'],
    postedDate: '2025-11-23',
  },
  {
    id: 'education-005',
    title: 'School Administrator - Primary/Secondary',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Provide essential administrative support to school leadership and staff. Manage student records, handle communications with parents, coordinate schedules, process admissions, and support daily school operations. Be the welcoming face of the school office and ensure smooth administrative processes.',
    requirements: [
      'Previous administrative experience',
      'DBS clearance',
      'Excellent IT skills (MS Office, school management systems)',
      'Strong organizational and multitasking abilities',
      'Professional communication skills',
      'Discretion with confidential information',
    ],
    benefits: ['Competitive salary', 'Pension scheme', 'School holidays', 'Professional development', 'Supportive team environment'],
    postedDate: '2025-11-24',
  },
  {
    id: 'education-006',
    title: 'Secondary School Teacher - All Subjects',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Exciting opportunities for qualified Secondary School Teachers across all subject areas including English, Mathematics, Science, Humanities, Languages, Arts, and PE. Deliver engaging lessons to Key Stage 3 and 4 students, prepare students for GCSEs, and contribute to a vibrant school community. Multiple positions available nationwide.',
    requirements: [
      'Qualified Teacher Status (QTS)',
      'DBS clearance',
      'Subject specialism and strong subject knowledge',
      'Experience teaching secondary students',
      'Commitment to student achievement',
      'Excellent classroom management skills',
    ],
    benefits: ['Competitive salary (M1-UPS3 scale)', 'Pension scheme', 'Professional development and CPD', 'School holidays', 'Career progression opportunities'],
    postedDate: '2025-11-25',
  },
];

console.log('=== JOB LISTINGS VERIFICATION ===\n');

let allValid = true;

newJobs.forEach((job, index) => {
  console.log(`Job ${index + 1}: ${job.title}`);
  console.log(`  ID: ${job.id}`);
  console.log(`  Location: ${job.location}`);
  console.log(`  Description length: ${job.description.length} chars`);
  console.log(`  Requirements: ${job.requirements.length} items`);
  console.log(`  Benefits: ${job.benefits.length} items`);
  
  // Validation
  const issues = [];
  if (!job.id) issues.push('Missing ID');
  if (!job.title) issues.push('Missing title');
  if (!job.description || job.description.length < 50) issues.push('Description too short');
  if (!job.requirements || job.requirements.length === 0) issues.push('No requirements');
  if (!job.benefits || job.benefits.length === 0) issues.push('No benefits');
  if (job.location !== 'Various UK Locations') issues.push(`Location should be "Various UK Locations", got "${job.location}"`);
  
  if (issues.length > 0) {
    console.log(`  ❌ ISSUES: ${issues.join(', ')}`);
    allValid = false;
  } else {
    console.log(`  ✅ Valid`);
  }
  console.log('');
});

console.log('=== SUMMARY ===');
console.log(`Total new jobs: ${newJobs.length}`);
console.log(`All jobs valid: ${allValid ? '✅ YES' : '❌ NO'}`);
console.log('');

if (allValid) {
  console.log('✅ All 5 new job listings are complete and ready!');
  console.log('All locations set to "Various UK Locations"');
  console.log('All jobs have descriptions, requirements, and benefits');
} else {
  console.log('❌ Some jobs have issues that need to be fixed');
}
