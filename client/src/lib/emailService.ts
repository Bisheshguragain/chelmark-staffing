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

  return sendEmail({
    to_email: 'info@chelmark.co.uk',
    to_name: 'Chelmark Staffing',
    from_name: name,
    subject,
    message: `
Contact Type: ${contactType === 'candidate' ? 'Candidate' : 'Employer'}
Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}
    `,
    contact_type: contactType,
    phone,
  });
}

/**
 * Send job application email
 */
export async function sendJobApplicationEmail(
  candidateName: string,
  candidateEmail: string,
  phone: string,
  jobTitle: string,
  sector: string,
  experience: string
) {
  // Send confirmation to candidate
  await sendEmail({
    to_email: candidateEmail,
    to_name: candidateName,
    from_name: 'Chelmark Staffing',
    subject: `Application Received - ${jobTitle}`,
    message: `
Dear ${candidateName},

Thank you for applying for the ${jobTitle} position at Chelmark Staffing!

We have received your application and will review it carefully. Our team will contact you within 24-48 hours if your profile matches our requirements.

Position: ${jobTitle}
Sector: ${sector}

Best regards,
Chelmark Staffing Team
    `,
    job_title: jobTitle,
    sector,
  });

  // Send notification to recruitment team
  return sendEmail({
    to_email: 'info@chelmark.co.uk',
    to_name: 'Chelmark Staffing',
    from_name: candidateName,
    subject: `[JOB APPLICATION] ${jobTitle} - ${candidateName}`,
    message: `
New Job Application Received

Candidate Name: ${candidateName}
Email: ${candidateEmail}
Phone: ${phone}
Job Title: ${jobTitle}
Sector: ${sector}
Experience: ${experience}

Please review the application and contact the candidate if interested.
    `,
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
