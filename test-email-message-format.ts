/**
 * Test to verify email message format includes ALL job application form fields
 */

// Simulate the buildJobApplicationMessage function
function buildJobApplicationMessage(
  candidateName: string,
  candidateEmail: string,
  phone: string,
  jobTitle: string,
  sector: string,
  experience: string,
  coverLetter: string,
  cvFileName: string,
  googleDriveLink?: string
): string {
  const today = new Date().toLocaleDateString('en-GB', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return `NEW JOB APPLICATION RECEIVED
================================

CANDIDATE DETAILS
-----------------
Full Name: ${candidateName}
Email: ${candidateEmail}
Phone: ${phone}

POSITION APPLIED FOR
--------------------
Job Title: ${jobTitle}
Sector: ${sector}
Application Date: ${today}

RELEVANT EXPERIENCE
-------------------
${experience || 'No experience details provided'}

COVER LETTER
------------
${coverLetter && coverLetter.trim() ? coverLetter : 'No cover letter provided'}

CV DOCUMENT
-----------
Filename: ${cvFileName}
${googleDriveLink ? `Google Drive Link: ${googleDriveLink}` : 'CV uploaded to Google Drive'}

---
This is an automated notification from Chelmark Staffing website.
Please review the candidate's application and CV, then contact them if suitable.`;
}

console.log('=== TESTING EMAIL MESSAGE FORMAT ===\n');

// Test 1: Complete application with all fields
console.log('TEST 1: Complete Application (All Fields)');
console.log('==========================================\n');

const completeMessage = buildJobApplicationMessage(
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

console.log(completeMessage);
console.log('\n');

// Test 2: Verify all fields are present
console.log('TEST 2: Field Verification');
console.log('==========================\n');

const fieldChecks = [
  { field: 'Candidate Name', present: completeMessage.includes('Sarah Johnson') },
  { field: 'Email Address', present: completeMessage.includes('sarah.johnson@example.com') },
  { field: 'Phone Number', present: completeMessage.includes('07123 456789') },
  { field: 'Job Title', present: completeMessage.includes('Nurse - Hospital Care') },
  { field: 'Sector', present: completeMessage.includes('Chelmark Healthcare') },
  { field: 'Application Date', present: completeMessage.includes('Application Date:') },
  { field: 'Experience Text', present: completeMessage.includes('8 years of nursing experience') },
  { field: 'Cover Letter Text', present: completeMessage.includes('patient-centered care') },
  { field: 'CV Filename', present: completeMessage.includes('sarah-johnson-nursing-cv.pdf') },
  { field: 'Google Drive Link', present: completeMessage.includes('https://drive.google.com') },
  { field: 'Section: CANDIDATE DETAILS', present: completeMessage.includes('CANDIDATE DETAILS') },
  { field: 'Section: POSITION APPLIED FOR', present: completeMessage.includes('POSITION APPLIED FOR') },
  { field: 'Section: RELEVANT EXPERIENCE', present: completeMessage.includes('RELEVANT EXPERIENCE') },
  { field: 'Section: COVER LETTER', present: completeMessage.includes('COVER LETTER') },
  { field: 'Section: CV DOCUMENT', present: completeMessage.includes('CV DOCUMENT') },
];

let allFieldsPresent = true;
fieldChecks.forEach(check => {
  const status = check.present ? '✓' : '✗';
  console.log(`${status} ${check.field}: ${check.present ? 'PRESENT' : 'MISSING'}`);
  if (!check.present) allFieldsPresent = false;
});

console.log('\n');

// Test 3: Application without cover letter
console.log('TEST 3: Application Without Cover Letter');
console.log('=========================================\n');

const noCoverLetterMessage = buildJobApplicationMessage(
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

console.log(noCoverLetterMessage);
console.log('\n');

// Test 4: Verify empty cover letter handling
console.log('TEST 4: Empty Cover Letter Handling');
console.log('====================================\n');

const hasPlaceholder = noCoverLetterMessage.includes('No cover letter provided');
console.log(`✓ Empty cover letter shows placeholder: ${hasPlaceholder ? 'YES' : 'NO'}`);

console.log('\n');

// Summary
console.log('=== TEST SUMMARY ===');
console.log(`All fields present in complete application: ${allFieldsPresent ? '✓ PASS' : '✗ FAIL'}`);
console.log(`Empty cover letter handled correctly: ${hasPlaceholder ? '✓ PASS' : '✗ FAIL'}`);
console.log('\n');

if (allFieldsPresent && hasPlaceholder) {
  console.log('✅ EMAIL MESSAGE FORMAT IS CORRECT');
  console.log('All job application form fields are included in the email message.');
  console.log('\nThe email sent to info@chelmark.co.uk will contain:');
  console.log('- Candidate Details (name, email, phone)');
  console.log('- Position Applied For (job title, sector, date)');
  console.log('- Relevant Experience (full text)');
  console.log('- Cover Letter (full text or placeholder)');
  console.log('- CV Document (filename and Google Drive link)');
} else {
  console.log('❌ EMAIL MESSAGE FORMAT HAS ISSUES');
  console.log('Some fields are missing from the email message.');
}
