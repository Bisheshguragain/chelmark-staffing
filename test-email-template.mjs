import { plainTextEmailTemplates } from './client/src/lib/emailTemplatesPlainText.ts';

// Test the email template with sample data
const testEmail = plainTextEmailTemplates.jobApplicationNotificationWithDrive(
  'John Smith',
  'john@example.com',
  '07700 123456',
  'Care Worker - Residential Home',
  'Chelmark Care',
  'I have 5 years of experience in residential care homes providing direct support to elderly residents.',
  'I am very interested in this role because I am passionate about providing compassionate care.',
  'john-smith-cv.pdf',
  'https://drive.google.com/file/d/abc123/view'
);

console.log('=== GENERATED EMAIL TEMPLATE ===\n');
console.log(testEmail);
console.log('\n=== VERIFICATION ===');
console.log('✓ Contains candidate name:', testEmail.includes('John Smith'));
console.log('✓ Contains email:', testEmail.includes('john@example.com'));
console.log('✓ Contains phone:', testEmail.includes('07700 123456'));
console.log('✓ Contains job title:', testEmail.includes('Care Worker - Residential Home'));
console.log('✓ Contains sector:', testEmail.includes('Chelmark Care'));
console.log('✓ Contains experience:', testEmail.includes('5 years of experience'));
console.log('✓ Contains cover letter:', testEmail.includes('passionate about providing compassionate care'));
console.log('✓ Contains CV filename:', testEmail.includes('john-smith-cv.pdf'));
console.log('✓ Contains Google Drive link:', testEmail.includes('https://drive.google.com'));
