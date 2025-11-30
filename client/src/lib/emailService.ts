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
  message: string,
  sector?: string,
  company?: string,
  cvFile?: File
) {
  try {
    const subject = `${contactType === 'candidate' ? '[CANDIDATE INQUIRY]' : '[EMPLOYER INQUIRY]'} - New Contact from ${name}`;

    // Upload CV if provided
    let cvDownloadUrl = '';
    if (cvFile) {
      cvDownloadUrl = await uploadCVToStorage(cvFile);
      console.log('[EmailJS] CV uploaded for contact form, URL:', cvDownloadUrl);
    }

    // Build message with all fields
    let emailMessage = `Contact Type: ${contactType === 'candidate' ? 'Candidate' : 'Employer'}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}`;
    
    if (contactType === 'employer' && company) {
      emailMessage += `\nCompany: ${company}`;
    }
    
    if (sector) {
      emailMessage += `\nInterested Sector: ${sector}`;
    }
    
    if (cvDownloadUrl) {
      emailMessage += `\n\nCV/Resume: ${cvDownloadUrl}`;
    }
    
    emailMessage += `\n\nMessage:\n${message}`;

    // Send inquiry to recruitment team ONLY (no confirmation to user)
    return sendEmail({
      to_email: 'info@chelmark.co.uk',
      to_name: 'Chelmark Staffing',
      from_name: name,
      subject,
      message: emailMessage,
      contact_type: contactType,
      phone,
    });
  } catch (error) {
    console.error('[EmailJS] Error in sendContactEmail:', error);
    return { success: false, error };
  }
}

/**
 * Upload CV file to cloud storage and get public URL
 */
async function uploadCVToStorage(file: File): Promise<string> {
  try {
    const formData = new FormData();
    formData.append('file', file);
    
    // Upload to server endpoint that uses manus-upload-file
    const response = await fetch('/api/upload-cv', {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Failed to upload CV');
    }
    
    const data = await response.json();
    return data.url; // Returns public S3 URL
  } catch (error) {
    console.error('Error uploading CV:', error);
    throw error;
  }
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
  cvDownloadUrl: string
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
Download CV: ${cvDownloadUrl}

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
    
    // Upload CV to cloud storage instead of base64 encoding
    console.log('[EmailJS] Uploading CV to cloud storage...');
    const cvDownloadUrl = await uploadCVToStorage(cvFile);
    console.log('[EmailJS] CV uploaded successfully, URL:', cvDownloadUrl);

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
      cvDownloadUrl
    );

    // Send email with ONLY the message field (no individual parameters)
    console.log('[EmailJS] Sending email with parameters:', {
      service: EMAILJS_SERVICE_ID,
      template: EMAILJS_TEMPLATE_ID,
      to_email: 'info@chelmark.co.uk',
      from_name: candidateName,
      cv_filename: cvFile.name,
      cv_url: cvDownloadUrl,
      message_length: completeMessage.length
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
        cv_url: cvDownloadUrl,
        cv_filename: cvFile.name,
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
    'No CV file',
    'No CV URL'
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
