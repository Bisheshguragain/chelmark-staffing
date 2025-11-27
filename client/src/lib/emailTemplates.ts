/**
 * Email Templates with Chelmark Branding
 * Professional HTML email templates for job applications and inquiries
 */

export const emailTemplates = {
  /**
   * Job Application Confirmation Email - Sent to Candidate
   */
  jobApplicationConfirmation: (candidateName: string, jobTitle: string, sector: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; background: #f9f9f9; }
        .header { background: linear-gradient(135deg, #0A1F44 0%, #1A1A1A 100%); padding: 30px 20px; text-align: center; }
        .logo { color: white; font-size: 24px; font-weight: bold; margin-bottom: 10px; }
        .logo-accent { color: #C1121F; }
        .content { background: white; padding: 30px 20px; }
        .greeting { font-size: 18px; font-weight: 600; color: #0A1F44; margin-bottom: 15px; }
        .message { color: #555; margin-bottom: 20px; }
        .highlight-box { background: #f0f0f0; border-left: 4px solid #C1121F; padding: 15px; margin: 20px 0; }
        .highlight-box strong { color: #0A1F44; }
        .cta-button { display: inline-block; background: #C1121F; color: white; padding: 12px 30px; text-decoration: none; border-radius: 4px; margin: 20px 0; font-weight: 600; }
        .footer { background: #0A1F44; color: white; padding: 20px; text-align: center; font-size: 12px; }
        .footer a { color: #C1121F; text-decoration: none; }
        .divider { border-top: 1px solid #ddd; margin: 20px 0; }
        .contact-info { color: #666; font-size: 13px; margin-top: 15px; }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <div class="logo">
                <span style="color: white;">C</span><span class="logo-accent">▶</span> <span style="color: white;">CHELMARK STAFFING</span>
            </div>
            <p style="color: #ccc; margin: 10px 0 0 0; font-size: 14px;">UK's Premier Recruitment Agency</p>
        </div>

        <!-- Content -->
        <div class="content">
            <div class="greeting">Hello ${candidateName},</div>
            
            <div class="message">
                Thank you for applying for the <strong>${jobTitle}</strong> position at Chelmark Staffing! We're excited to have received your application and appreciate your interest in joining our team.
            </div>

            <div class="highlight-box">
                <strong>Application Received</strong><br>
                <strong>Position:</strong> ${jobTitle}<br>
                <strong>Sector:</strong> ${sector}<br>
                <strong>Date:</strong> ${new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>

            <div class="message">
                Our recruitment team will carefully review your application and qualifications. We typically respond to shortlisted candidates within 24-48 hours. If your profile matches our requirements and the role, we'll be in touch to discuss the next steps.
            </div>

            <div class="message">
                In the meantime, feel free to explore other opportunities on our website or reach out if you have any questions about the role or our services.
            </div>

            <a href="https://chelmark.co.uk/jobs" class="cta-button">View More Opportunities</a>

            <div class="divider"></div>

            <div class="message" style="font-size: 14px; color: #666;">
                <strong>Why Choose Chelmark Staffing?</strong><br>
                We specialize in recruiting qualified professionals across six key sectors: Care, Education, Facilities Management, Security, Hospitality, and Technology. Our commitment to matching the right talent with the right opportunities ensures success for both candidates and employers.
            </div>

            <div class="contact-info">
                <strong>Contact Us</strong><br>
                Phone: 0121 269 0130<br>
                Email: info@chelmark.co.uk<br>
                Office: Suite 20, Neals Corner, 2 Bath Road, Hounslow, TW3 3HJ
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p style="margin: 0 0 10px 0;">© 2025 Chelmark Staffing Ltd. All rights reserved.</p>
            <p style="margin: 0;">
                <a href="https://chelmark.co.uk/privacy-policy">Privacy Policy</a> | 
                <a href="https://chelmark.co.uk/terms">Terms of Business</a>
            </p>
            <p style="margin: 10px 0 0 0; color: #999;">Serving the UK with professional staffing solutions</p>
        </div>
    </div>
</body>
</html>
  `,

  /**
   * Job Application Notification Email - Sent to Recruitment Team
   */
  jobApplicationNotification: (candidateName: string, candidateEmail: string, phone: string, jobTitle: string, sector: string, experience: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; background: #f9f9f9; }
        .header { background: linear-gradient(135deg, #0A1F44 0%, #1A1A1A 100%); padding: 30px 20px; text-align: center; }
        .logo { color: white; font-size: 24px; font-weight: bold; margin-bottom: 10px; }
        .logo-accent { color: #C1121F; }
        .alert { background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; }
        .content { background: white; padding: 30px 20px; }
        .section-title { background: #0A1F44; color: white; padding: 10px 15px; margin: 20px 0 15px 0; font-weight: 600; }
        .info-row { display: flex; margin-bottom: 12px; }
        .info-label { width: 120px; font-weight: 600; color: #0A1F44; }
        .info-value { flex: 1; color: #555; }
        .experience-box { background: #f5f5f5; padding: 15px; border-radius: 4px; margin: 15px 0; }
        .cta-button { display: inline-block; background: #C1121F; color: white; padding: 12px 30px; text-decoration: none; border-radius: 4px; margin: 20px 0; font-weight: 600; }
        .footer { background: #0A1F44; color: white; padding: 20px; text-align: center; font-size: 12px; }
        .footer a { color: #C1121F; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <div class="logo">
                <span style="color: white;">C</span><span class="logo-accent">▶</span> <span style="color: white;">CHELMARK STAFFING</span>
            </div>
            <p style="color: #ccc; margin: 10px 0 0 0; font-size: 14px;">Recruitment Team Notification</p>
        </div>

        <!-- Content -->
        <div class="content">
            <div class="alert">
                <strong>New Job Application Received</strong><br>
                A new candidate has applied for the ${jobTitle} position. Please review and take appropriate action.
            </div>

            <div class="section-title">Candidate Information</div>
            <div class="info-row">
                <div class="info-label">Name:</div>
                <div class="info-value"><strong>${candidateName}</strong></div>
            </div>
            <div class="info-row">
                <div class="info-label">Email:</div>
                <div class="info-value"><a href="mailto:${candidateEmail}">${candidateEmail}</a></div>
            </div>
            <div class="info-row">
                <div class="info-label">Phone:</div>
                <div class="info-value"><a href="tel:${phone}">${phone}</a></div>
            </div>

            <div class="section-title">Position Details</div>
            <div class="info-row">
                <div class="info-label">Job Title:</div>
                <div class="info-value"><strong>${jobTitle}</strong></div>
            </div>
            <div class="info-row">
                <div class="info-label">Sector:</div>
                <div class="info-value"><strong>${sector}</strong></div>
            </div>
            <div class="info-row">
                <div class="info-label">Applied Date:</div>
                <div class="info-value">${new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
            </div>

            <div class="section-title">Candidate Experience</div>
            <div class="experience-box">
                ${experience || 'No experience details provided'}
            </div>

            <div style="margin: 30px 0;">
                <a href="mailto:${candidateEmail}?subject=Re: Your Application for ${jobTitle}" class="cta-button">Contact Candidate</a>
            </div>

            <div style="background: #f0f0f0; padding: 15px; border-radius: 4px; font-size: 13px; color: #666;">
                <strong>Next Steps:</strong><br>
                1. Review candidate qualifications and experience<br>
                2. Check CV and cover letter attachments<br>
                3. Contact candidate if profile matches requirements<br>
                4. Update application status in tracking system
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p style="margin: 0;">© 2025 Chelmark Staffing Ltd. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
  `,

  /**
   * Contact Inquiry Confirmation - Sent to Candidate
   */
  contactInquiryConfirmation: (name: string, contactType: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; background: #f9f9f9; }
        .header { background: linear-gradient(135deg, #0A1F44 0%, #1A1A1A 100%); padding: 30px 20px; text-align: center; }
        .logo { color: white; font-size: 24px; font-weight: bold; margin-bottom: 10px; }
        .logo-accent { color: #C1121F; }
        .content { background: white; padding: 30px 20px; }
        .greeting { font-size: 18px; font-weight: 600; color: #0A1F44; margin-bottom: 15px; }
        .message { color: #555; margin-bottom: 20px; }
        .highlight-box { background: #f0f0f0; border-left: 4px solid #C1121F; padding: 15px; margin: 20px 0; }
        .cta-button { display: inline-block; background: #C1121F; color: white; padding: 12px 30px; text-decoration: none; border-radius: 4px; margin: 20px 0; font-weight: 600; }
        .footer { background: #0A1F44; color: white; padding: 20px; text-align: center; font-size: 12px; }
        .footer a { color: #C1121F; text-decoration: none; }
        .contact-info { color: #666; font-size: 13px; margin-top: 15px; }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <div class="logo">
                <span style="color: white;">C</span><span class="logo-accent">▶</span> <span style="color: white;">CHELMARK STAFFING</span>
            </div>
            <p style="color: #ccc; margin: 10px 0 0 0; font-size: 14px;">We've Received Your Inquiry</p>
        </div>

        <!-- Content -->
        <div class="content">
            <div class="greeting">Hello ${name},</div>
            
            <div class="message">
                Thank you for reaching out to Chelmark Staffing! We've received your inquiry and appreciate your interest in our services.
            </div>

            <div class="highlight-box">
                <strong>Inquiry Type:</strong> ${contactType === 'candidate' ? 'Candidate Inquiry' : 'Employer Inquiry'}<br>
                <strong>Date Received:</strong> ${new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>

            <div class="message">
                Our team will review your message and get back to you as soon as possible, typically within 24 business hours. We're committed to providing prompt and professional responses to all inquiries.
            </div>

            ${contactType === 'candidate' ? `
            <div class="message">
                In the meantime, explore our current job opportunities or learn more about the sectors we serve. We're confident we can help match you with the right role.
            </div>
            <a href="https://chelmark.co.uk/jobs" class="cta-button">Browse Job Opportunities</a>
            ` : `
            <div class="message">
                We look forward to discussing how Chelmark Staffing can support your recruitment needs. Our team specializes in finding qualified professionals across multiple sectors.
            </div>
            <a href="https://chelmark.co.uk/about" class="cta-button">Learn About Our Services</a>
            `}

            <div class="contact-info" style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
                <strong>Contact Information</strong><br>
                Phone: 0121 269 0130<br>
                Email: info@chelmark.co.uk<br>
                Office: Suite 20, Neals Corner, 2 Bath Road, Hounslow, TW3 3HJ
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p style="margin: 0 0 10px 0;">© 2025 Chelmark Staffing Ltd. All rights reserved.</p>
            <p style="margin: 0;">
                <a href="https://chelmark.co.uk/privacy-policy">Privacy Policy</a> | 
                <a href="https://chelmark.co.uk/terms">Terms of Business</a>
            </p>
        </div>
    </div>
</body>
</html>
  `,
};

/**
 * Helper function to generate plain text version for email clients that don't support HTML
 */
export const generatePlainText = (htmlContent: string): string => {
  return htmlContent
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();
};
