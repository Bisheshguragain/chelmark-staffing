import emailjs from '@emailjs/browser';
import { plainTextEmailTemplates } from './emailTemplatesPlainText';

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

  // Send confirmation to user with plain text template
  const confirmationText = plainTextEmailTemplates.contactInquiryConfirmation(
    name,
    contactType
  );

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
 * Send job application with CV attachment to recruitment team
 */
async function sendJobApplicationWithCV(
  candidateName: string,
  candidateEmail: string,
  phone: string,
  jobTitle: string,
  sector: string,
  experience: string,
  cvFile: File
) {
  try {
    // Convert file to base64
    const fileBase64 = await fileToBase64(cvFile);

    // Upload CV to Google Drive via backend
    let googleDriveLink = '';
    try {
      // Use fetch to call the tRPC endpoint directly
      const uploadResponse = await fetch('/api/trpc/cv.upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileData: fileBase64,
          fileName: cvFile.name,
          mimeType: cvFile.type,
          candidateName,
          jobTitle,
        }),
      });

      if (uploadResponse.ok) {
        const result = await uploadResponse.json();
        if (result.result?.data?.success && result.result?.data?.fileLink) {
          googleDriveLink = result.result.data.fileLink;
          console.log('CV uploaded to Google Drive:', googleDriveLink);
        }
      }
    } catch (uploadError) {
      console.error('Error uploading CV to Google Drive:', uploadError);
      // Continue anyway - send email without Drive link
    }

    // Build message with Google Drive link if available
    let message = `New Job Application\n\nCandidate Name: ${candidateName}\nEmail: ${candidateEmail}\nPhone: ${phone}\nJob Title: ${jobTitle}\nSector: ${sector}\n\nExperience:\n${experience}\n\nCV File: ${cvFile.name}`;

    if (googleDriveLink) {
      message += `\n\nGoogle Drive Link:\n${googleDriveLink}`;
    }

    message += `\n\nPlease review the CV and contact the candidate if interested.`;

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_email: 'info@chelmark.co.uk',
        to_name: 'Chelmark Staffing',
        from_name: candidateName,
        subject: `[JOB APPLICATION] ${jobTitle} - ${candidateName}`,
        message,
        contact_type: 'job_application',
        job_title: jobTitle,
        sector,
        phone,
        experience,
        cv_filename: cvFile.name,
        cv_base64: fileBase64,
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
  cvFile?: File
) {
  // Send confirmation to candidate with plain text template
  const candidateTextMessage = plainTextEmailTemplates.jobApplicationConfirmation(
    candidateName,
    jobTitle,
    sector
  );

  await sendEmail({
    to_email: candidateEmail,
    to_name: candidateName,
    from_name: 'Chelmark Staffing',
    subject: `Application Received - ${jobTitle}`,
    message: candidateTextMessage,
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
      cvFile
    );
  }

  // Fallback if no CV (shouldn't happen)
  const teamTextMessage = plainTextEmailTemplates.jobApplicationNotificationWithDrive(
    candidateName,
    candidateEmail,
    phone,
    jobTitle,
    sector,
    experience
  );

  return sendEmail({
    to_email: 'info@chelmark.co.uk',
    to_name: 'Chelmark Staffing',
    from_name: candidateName,
    subject: `[JOB APPLICATION] ${jobTitle} - ${candidateName}`,
    message: teamTextMessage,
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
