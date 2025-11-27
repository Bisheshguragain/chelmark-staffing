/**
 * Plain Text Email Templates for Chelmark Staffing
 * Professional plain text email templates for job applications and inquiries
 */

export const plainTextEmailTemplates = {
  /**
   * Job Application Confirmation Email - Sent to Candidate
   */
  jobApplicationConfirmation: (candidateName: string, jobTitle: string, sector: string) => `
CHELMARK STAFFING - UK's Premier Recruitment Agency
================================================

Hello ${candidateName},

Thank you for applying for the ${jobTitle} position at Chelmark Staffing! We're excited to have received your application and appreciate your interest in joining our team.

APPLICATION RECEIVED
====================
Position: ${jobTitle}
Sector: ${sector}
Date: ${new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}

Our recruitment team will carefully review your application and qualifications. We typically respond to shortlisted candidates within 24-48 hours. If your profile matches our requirements and the role, we'll be in touch to discuss the next steps.

In the meantime, feel free to explore other opportunities on our website or reach out if you have any questions about the role or our services.

WHY CHOOSE CHELMARK STAFFING?
=============================
We specialize in recruiting qualified professionals across six key sectors: Care, Education, Facilities Management, Security, Hospitality, and Technology. Our commitment to matching the right talent with the right opportunities ensures success for both candidates and employers.

CONTACT US
==========
Phone: 0121 269 0130
Email: info@chelmark.co.uk
Office: Suite 20, Neals Corner, 2 Bath Road, Hounslow, TW3 3HJ

© 2025 Chelmark Staffing Ltd. All rights reserved.
Serving the UK with professional staffing solutions
  `,

  /**
   * Job Application Notification Email - Sent to Recruitment Team
   * Now includes all form fields: experience, cover letter, and CV filename
   */
  jobApplicationNotificationWithDrive: (candidateName: string, candidateEmail: string, phone: string, jobTitle: string, sector: string, experience: string, coverLetter?: string, cvFileName?: string, cvLink?: string) => `
CHELMARK STAFFING - RECRUITMENT TEAM NOTIFICATION
==================================================

NEW JOB APPLICATION RECEIVED
============================
A new candidate has applied for the ${jobTitle} position. Please review and take appropriate action.

CANDIDATE INFORMATION
=====================
Name: ${candidateName}
Email: ${candidateEmail}
Phone: ${phone}

POSITION DETAILS
================
Job Title: ${jobTitle}
Sector: ${sector}
Applied Date: ${new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}

RELEVANT EXPERIENCE
===================
${experience || 'No experience details provided'}

COVER LETTER
============
${coverLetter && coverLetter.trim() ? coverLetter : '(No cover letter provided)'}

CV DOCUMENT
===========
Filename: ${cvFileName || 'Unknown'}
${cvLink ? `Google Drive Link: ${cvLink}` : 'CV file uploaded to Google Drive'}

NEXT STEPS
==========
1. Review candidate qualifications and experience
2. Check CV in Google Drive
3. Contact candidate if profile matches requirements
4. Update application status in tracking system

---
© 2025 Chelmark Staffing Ltd. All rights reserved.
  `,

  /**
   * Contact Inquiry Confirmation - Sent to Candidate/Employer
   */
  contactInquiryConfirmation: (name: string, contactType: string) => `
CHELMARK STAFFING - INQUIRY CONFIRMATION
=========================================

Hello ${name},

Thank you for reaching out to Chelmark Staffing! We've received your inquiry and appreciate your interest in our services.

INQUIRY RECEIVED
================
Type: ${contactType === 'candidate' ? 'Candidate Inquiry' : 'Employer Inquiry'}
Date: ${new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}

Our team will review your message and get back to you as soon as possible, typically within 24 business hours. If your inquiry is time-sensitive, please feel free to call us directly.

CONTACT US DIRECTLY
===================
Phone: 0121 269 0130
Email: info@chelmark.co.uk
Office: Suite 20, Neals Corner, 2 Bath Road, Hounslow, TW3 3HJ

WHY CHOOSE CHELMARK STAFFING?
=============================
We specialize in recruiting qualified professionals across six key sectors: Care, Education, Facilities Management, Security, Hospitality, and Technology. Our commitment to matching the right talent with the right opportunities ensures success for both candidates and employers.

---
© 2025 Chelmark Staffing Ltd. All rights reserved.
Serving the UK with professional staffing solutions
  `,

  /**
   * Compliance Inquiry Email - Sent to Recruitment Team
   */
  complianceInquiryNotification: (name: string, email: string, phone: string, sector: string, message: string) => `
CHELMARK STAFFING - COMPLIANCE INQUIRY
======================================

NEW COMPLIANCE INQUIRY RECEIVED
===============================

INQUIRY DETAILS
===============
Name: ${name}
Email: ${email}
Phone: ${phone}
Sector: ${sector}
Date: ${new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}

MESSAGE
=======
${message}

NEXT STEPS
==========
1. Review inquiry details
2. Determine compliance requirements for sector
3. Contact inquirer with relevant information
4. Update inquiry tracking system

---
© 2025 Chelmark Staffing Ltd. All rights reserved.
  `,
};
