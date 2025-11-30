// EmailJS Configuration
const EMAILJS_PUBLIC_KEY = '1dL0ikBWR_O90uYSf';
const EMAILJS_SERVICE_ID = 'service_l7scwmd';
const EMAILJS_TEMPLATE_ID = 'template_wdm7m4l';

// Declare emailjs from CDN
declare const emailjs: any;

// Initialize EmailJS when the module loads
if (typeof emailjs !== 'undefined') {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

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

  // Send inquiry to recruitment team ONLY (no confirmation to user)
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
  cvFileName: string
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
CV attached to this email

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
  cvFile: File
) {
  try {
    console.log('[EmailJS] Starting job application submission...');
    console.log('[EmailJS] CV File:', { name: cvFile.name, size: cvFile.size, type: cvFile.type });
    
    // Convert file to base64
    console.log('[EmailJS] Converting CV to base64...');
    const fileBase64 = await fileToBase64(cvFile);
    console.log('[EmailJS] Base64 conversion complete, length:', fileBase64.length);

    // Build the complete message with all form fields
    const completeMessage = buildJobApplicationMessage(
      candidateName,
      candidateEmail,
      phone,
      jobTitle,
      sector,
      experience,
      coverLetter,
      cvFile.name
    );

    // Send email with ONLY the message field (no individual parameters)
    console.log('[EmailJS] Sending email with parameters:', {
      service: EMAILJS_SERVICE_ID,
      template: EMAILJS_TEMPLATE_ID,
      to_email: 'info@chelmark.co.uk',
      from_name: candidateName,
      cv_filename: cvFile.name,
      message_length: completeMessage.length,
      base64_length: fileBase64.length
    });
    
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
    console.log('[EmailJS] Email sent successfully!', response);
    return { success: true, data: response };
  } catch (error) {
    console.error('[EmailJS] ERROR sending job application:', error);
    console.error('[EmailJS] Error details:', JSON.stringify(error, null, 2));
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
  coverLetter?: string
) {
  // Send application with CV to recruitment team ONLY (no candidate confirmation)
  if (cvFile) {
    return sendJobApplicationWithCV(
      candidateName,
      candidateEmail,
      phone,
      jobTitle,
      sector,
      experience,
      coverLetter || '',
      cvFile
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
    'No CV file'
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
