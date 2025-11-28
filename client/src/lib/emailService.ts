import emailjs from '@emailjs/browser';

// EmailJS Configuration
const EMAILJS_PUBLIC_KEY = '1dL0ikBWR_O90uYSf';
const EMAILJS_SERVICE_ID = 'service_l7scwmd';
const EMAILJS_TEMPLATE_ID = 'template_wdm7m4l';

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

export interface EmailParams {
  to_email: string;
  to_name: string;
  from_name: string;
  subject: string;
  message: string;
  contact_type?: string;
  job_title?: string;
  company_name?: string;
  phone?: string;
  sector?: string;
  experience?: string;
}

/**
 * Send email using EmailJS
 * @param params Email parameters
 * @returns Promise with result
 */
export async function sendEmail(params: EmailParams) {
  try {
    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_email: params.to_email,
        to_name: params.to_name,
        from_name: params.from_name,
        subject: params.subject,
        message: params.message,
        contact_type: params.contact_type || '',
        job_title: params.job_title || '',
        company_name: params.company_name || '',
        phone: params.phone || '',
        sector: params.sector || '',
        experience: params.experience || '',
      }
    );
    return { success: true, data: response };
  } catch (error) {
    console.error('EmailJS Error:', error);
    return { success: false, error };
  }
}

/**
 * Send contact form email
 */
export async function sendContactEmail(
  name: string,
  email: string,
  phone: string,
  contactType: string,
  message: string
) {
  const subject = `${contactType === 'candidate' ? '[CANDIDATE INQUIRY]' : '[EMPLOYER INQUIRY]'} - New Contact from ${name}`;

  // Send confirmation to user
  const confirmationText = `Hello ${name},

Thank you for reaching out to Chelmark Staffing! We've received your inquiry and appreciate your interest in our services.

Our team will review your message and get back to you as soon as possible, typically within 24 business hours.

CONTACT US DIRECTLY
Phone: 0121 269 0130
Email: info@chelmark.co.uk

Best regards,
Chelmark Staffing Team`;

  await sendEmail({
    to_email: email,
    to_name: name,
    from_name: 'Chelmark Staffing',
    subject: 'We Received Your Inquiry',
    message: confirmationText,
    contact_type: contactType,
  });

  // Send inquiry to recruitment team
  return sendEmail({
    to_email: 'info@chelmark.co.uk',
    to_name: 'Chelmark Staffing',
    from_name: name,
    subject,
    message: `Contact Type: ${contactType === 'candidate' ? 'Candidate' : 'Employer'}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`,
    contact_type: contactType,
    phone,
  });
}

/**
 * Convert File to Base64 string
 */
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Extract base64 part after the comma
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
}

/**
 * Build job application email message with ALL form fields
 */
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

/**
 * Send job application with CV attachment to recruitment team
 */
async function sendJobApplicationWithCV(
  candidateName: string,
  candidateEmail: string,
  phone: string,
  jobTitle: string,
  sector: string,
  experience: string,
  coverLetter: string,
  cvFile: File,
  googleDriveLink?: string
) {
  try {
    // Convert file to base64
    const fileBase64 = await fileToBase64(cvFile);

    // Build the complete message with all form fields
    const completeMessage = buildJobApplicationMessage(
      candidateName,
      candidateEmail,
      phone,
      jobTitle,
      sector,
      experience,
      coverLetter,
      cvFile.name,
      googleDriveLink
    );

    // Send email with ONLY the message field (no individual parameters)
    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_email: 'info@chelmark.co.uk',
        to_name: 'Chelmark Staffing',
        from_name: candidateName,
        subject: `[JOB APPLICATION] ${jobTitle} - ${candidateName}`,
        message: completeMessage,
        cv_base64: fileBase64,
        cv_filename: cvFile.name,
        cv_type: cvFile.type,
      }
    );
    return { success: true, data: response };
  } catch (error) {
    console.error('Error sending job application with CV:', error);
    return { success: false, error };
  }
}

/**
 * Send job application email with CV attachment
 */
export async function sendJobApplicationEmail(
  candidateName: string,
  candidateEmail: string,
  phone: string,
  jobTitle: string,
  sector: string,
  experience: string,
  cvFile?: File,
  googleDriveLink?: string,
  coverLetter?: string
) {
  // Send confirmation to candidate
  const candidateConfirmation = `Hello ${candidateName},

Thank you for applying for the ${jobTitle} position at Chelmark Staffing!

We have received your application and CV. Our recruitment team will carefully review your qualifications and experience. If your profile matches our requirements, we will contact you within 24-48 hours to discuss the next steps.

Position Applied For: ${jobTitle}
Sector: ${sector}
Application Date: ${new Date().toLocaleDateString('en-GB')}

In the meantime, feel free to explore other opportunities on our website or contact us if you have any questions.

Contact Information:
Phone: 0121 269 0130
Email: info@chelmark.co.uk

Best regards,
Chelmark Staffing Recruitment Team`;

  await sendEmail({
    to_email: candidateEmail,
    to_name: candidateName,
    from_name: 'Chelmark Staffing',
    subject: `Application Received - ${jobTitle}`,
    message: candidateConfirmation,
    job_title: jobTitle,
    sector,
  });

  // Send application with CV to recruitment team
  if (cvFile) {
    return sendJobApplicationWithCV(
      candidateName,
      candidateEmail,
      phone,
      jobTitle,
      sector,
      experience,
      coverLetter || '',
      cvFile,
      googleDriveLink
    );
  }

  // Fallback if no CV (shouldn't happen)
  const fallbackMessage = buildJobApplicationMessage(
    candidateName,
    candidateEmail,
    phone,
    jobTitle,
    sector,
    experience,
    coverLetter || '',
    'No CV file',
    googleDriveLink
  );

  return sendEmail({
    to_email: 'info@chelmark.co.uk',
    to_name: 'Chelmark Staffing',
    from_name: candidateName,
    subject: `[JOB APPLICATION] ${jobTitle} - ${candidateName}`,
    message: fallbackMessage,
    job_title: jobTitle,
    sector,
    phone,
  });
}

/**
 * Send compliance inquiry email
 */
export async function sendComplianceInquiryEmail(
  name: string,
  email: string,
  phone: string,
  sector: string,
  message: string
) {
  return sendEmail({
    to_email: 'info@chelmark.co.uk',
    to_name: 'Chelmark Staffing',
    from_name: name,
    subject: `[COMPLIANCE INQUIRY] ${sector} - ${name}`,
    message: `
Compliance Inquiry

Name: ${name}
Email: ${email}
Phone: ${phone}
Sector: ${sector}

Message:
${message}
    `,
    sector,
    phone,
  });
}
