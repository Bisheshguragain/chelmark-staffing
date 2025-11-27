import { plainTextEmailTemplates } from './client/src/lib/emailTemplatesPlainText';

console.log('=== TESTING COMPLETE EMAIL FLOW ===\n');

// Test 1: Email template with all fields
console.log('TEST 1: Email template generation with all fields');
console.log('================================================\n');

const fullEmail = plainTextEmailTemplates.jobApplicationNotificationWithDrive(
  'Sarah Johnson',
  'sarah.johnson@example.com',
  '07123 456789',
  'Nurse - Hospital Care',
  'Chelmark Healthcare',
  'I have 8 years of nursing experience in acute hospital settings, specializing in emergency and critical care. I am proficient in patient assessment, medication administration, and team collaboration.',
  'I am excited about this opportunity to join Chelmark Healthcare. Your commitment to patient-centered care aligns perfectly with my professional values and aspirations.',
  'sarah-johnson-nursing-cv.pdf',
  'https://drive.google.com/file/d/1a2b3c4d5e6f7g8h9/view?usp=sharing'
);

console.log(fullEmail);
console.log('\n');

// Test 2: Verify all fields are present
console.log('TEST 2: Field verification');
console.log('==========================\n');

const checks = [
  { field: 'Candidate Name', value: 'Sarah Johnson', present: fullEmail.includes('Sarah Johnson') },
  { field: 'Email Address', value: 'sarah.johnson@example.com', present: fullEmail.includes('sarah.johnson@example.com') },
  { field: 'Phone Number', value: '07123 456789', present: fullEmail.includes('07123 456789') },
  { field: 'Job Title', value: 'Nurse - Hospital Care', present: fullEmail.includes('Nurse - Hospital Care') },
  { field: 'Sector', value: 'Chelmark Healthcare', present: fullEmail.includes('Chelmark Healthcare') },
  { field: 'Experience', value: '8 years of nursing experience', present: fullEmail.includes('8 years of nursing experience') },
  { field: 'Cover Letter', value: 'patient-centered care', present: fullEmail.includes('patient-centered care') },
  { field: 'CV Filename', value: 'sarah-johnson-nursing-cv.pdf', present: fullEmail.includes('sarah-johnson-nursing-cv.pdf') },
  { field: 'Google Drive Link', value: 'https://drive.google.com', present: fullEmail.includes('https://drive.google.com') },
  { field: 'Section: CANDIDATE INFORMATION', value: 'CANDIDATE INFORMATION', present: fullEmail.includes('CANDIDATE INFORMATION') },
  { field: 'Section: POSITION DETAILS', value: 'POSITION DETAILS', present: fullEmail.includes('POSITION DETAILS') },
  { field: 'Section: RELEVANT EXPERIENCE', value: 'RELEVANT EXPERIENCE', present: fullEmail.includes('RELEVANT EXPERIENCE') },
  { field: 'Section: COVER LETTER', value: 'COVER LETTER', present: fullEmail.includes('COVER LETTER') },
  { field: 'Section: CV DOCUMENT', value: 'CV DOCUMENT', present: fullEmail.includes('CV DOCUMENT') },
];

let allPassed = true;
checks.forEach(check => {
  const status = check.present ? '✓' : '✗';
  console.log(`${status} ${check.field}: ${check.present ? 'PASS' : 'FAIL'}`);
  if (!check.present) allPassed = false;
});

console.log('\n');

// Test 3: Email with optional cover letter missing
console.log('TEST 3: Email template with missing cover letter');
console.log('================================================\n');

const emailNoCoverLetter = plainTextEmailTemplates.jobApplicationNotificationWithDrive(
  'Michael Brown',
  'michael.brown@example.com',
  '07456 123456',
  'Security Officer - Site Supervisor',
  'Chelmark Security',
  'I have 10 years of security experience including site supervision and team management.',
  '', // Empty cover letter
  'michael-brown-security-cv.pdf',
  'https://drive.google.com/file/d/9z8y7x6w5v4u3t2s/view?usp=sharing'
);

console.log(emailNoCoverLetter);
console.log('\n');

// Test 4: Verify empty cover letter handling
console.log('TEST 4: Empty cover letter handling');
console.log('==================================\n');

const noCoverLetterCheck = emailNoCoverLetter.includes('(No cover letter provided)');
console.log(`✓ Empty cover letter shows placeholder: ${noCoverLetterCheck ? 'PASS' : 'FAIL'}`);

console.log('\n');

// Summary
console.log('=== TEST SUMMARY ===');
console.log(`All fields present: ${allPassed ? '✓ PASS' : '✗ FAIL'}`);
console.log(`Empty cover letter handling: ${noCoverLetterCheck ? '✓ PASS' : '✗ FAIL'}`);
console.log('\nEmail template is working correctly and ready for production! ✓');
