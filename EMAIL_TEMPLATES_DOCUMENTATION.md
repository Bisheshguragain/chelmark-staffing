# Chelmark Staffing Email Templates Documentation

## Overview

The Chelmark Staffing website now features professionally branded HTML email templates that enhance the candidate experience. All emails sent through the application and contact forms are now formatted with the company's branding, colors, and professional design.

## Email Templates

### 1. Job Application Confirmation Email

**Recipient:** Candidate  
**Trigger:** When a candidate submits a job application  
**Subject:** Application Received - [Job Title]

**Features:**
- Branded header with Chelmark Staffing logo and tagline
- Personalized greeting with candidate name
- Application details box showing job title, sector, and date
- Clear next steps and timeline expectations
- Call-to-action button linking to more job opportunities
- Company information section highlighting Chelmark's specialties
- Professional footer with contact information and links

**Design Elements:**
- Navy (#0A1F44) and Crimson Red (#C1121F) brand colors
- Gradient header background
- Professional sans-serif typography
- Responsive design for all email clients

### 2. Job Application Notification Email

**Recipient:** Recruitment Team (info@chelmark.co.uk)  
**Trigger:** When a candidate submits a job application  
**Subject:** [JOB APPLICATION] [Job Title] - [Candidate Name]

**Features:**
- Alert banner highlighting new application
- Organized candidate information section
- Position details clearly displayed
- Candidate experience/qualifications section
- Direct contact link to reach out to candidate
- Next steps checklist for recruitment team
- Professional formatting for easy scanning

**Design Elements:**
- Warning banner for visibility
- Color-coded sections for easy navigation
- Structured layout for quick information retrieval
- Action-oriented design

### 3. Contact Inquiry Confirmation Email

**Recipient:** Candidate or Employer  
**Trigger:** When a contact form is submitted  
**Subject:** We've Received Your Inquiry

**Features:**
- Branded header with company logo
- Personalized greeting with visitor name
- Inquiry type and date received
- Response time expectation (24 business hours)
- Dynamic content based on inquiry type:
  - **For Candidates:** Link to browse job opportunities
  - **For Employers:** Link to learn about services
- Contact information for direct reach-out
- Professional footer with privacy and terms links

**Design Elements:**
- Consistent branding across all templates
- Responsive layout for mobile and desktop
- Clear call-to-action buttons
- Professional color scheme

## Technical Implementation

### File Structure

```
client/src/lib/
├── emailTemplates.ts      # Template definitions
└── emailService.ts        # Email sending logic
```

### Email Template Functions

#### jobApplicationConfirmation()
```typescript
jobApplicationConfirmation(
  candidateName: string,
  jobTitle: string,
  sector: string
): string
```
Generates HTML email for job application confirmation sent to candidate.

#### jobApplicationNotification()
```typescript
jobApplicationNotification(
  candidateName: string,
  candidateEmail: string,
  phone: string,
  jobTitle: string,
  sector: string,
  experience: string
): string
```
Generates HTML email for job application notification sent to recruitment team.

#### contactInquiryConfirmation()
```typescript
contactInquiryConfirmation(
  name: string,
  contactType: string
): string
```
Generates HTML email for contact inquiry confirmation sent to visitor.

### Integration with EmailJS

All templates are integrated with EmailJS for reliable email delivery:

- **Service ID:** service_l7scwmd
- **Template ID:** template_wdm7m4l
- **Public Key:** 1dL0ikBWR_O90uYSf

The email service automatically:
1. Generates the appropriate HTML template based on email type
2. Sends the email through EmailJS
3. Includes proper subject line tagging for email organization
4. Routes emails to the correct recipients

## Branding Guidelines

### Colors Used

| Element | Color | Hex Code |
|---------|-------|----------|
| Primary Background | Navy | #0A1F44 |
| Secondary Background | Dark Gray | #1A1A1A |
| Accent Color | Crimson Red | #C1121F |
| Text Primary | Dark Gray | #333333 |
| Text Secondary | Medium Gray | #555555 |
| Borders | Light Gray | #DDDDDD |
| Light Background | Off-White | #F9F9F9 |

### Typography

- **Font Family:** -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
- **Line Height:** 1.6 (for readability)
- **Heading Size:** 18px (greeting), 24px (logo)
- **Body Size:** 14px (standard), 13px (secondary)

### Logo Representation

The email templates use a text-based logo representation:
```
C▶ CHELMARK STAFFING
```
- "C" in white
- "▶" (chevron) in Crimson Red
- "CHELMARK STAFFING" in white

## Email Sending Flow

### Job Application Process

1. **Candidate submits application** → Form validation
2. **Email service triggered** → `sendJobApplicationEmail()`
3. **Candidate receives confirmation** → HTML template with application details
4. **Recruitment team receives notification** → HTML template with candidate info
5. **Both emails include** → Branding, contact info, and next steps

### Contact Form Process

1. **Visitor submits inquiry** → Form validation
2. **Email service triggered** → `sendContactEmail()`
3. **Visitor receives confirmation** → HTML template with inquiry details
4. **Recruitment team receives inquiry** → Plain text email with message
5. **Confirmation includes** → Appropriate CTA based on inquiry type

## Customization Options

### Modifying Templates

To customize email templates:

1. **Edit `/client/src/lib/emailTemplates.ts`**
2. **Update the HTML content** within the template functions
3. **Maintain the template structure** for consistency
4. **Test changes** by submitting forms on the website

### Updating Contact Information

Email templates include hardcoded contact details:
- Phone: 0121 269 0130
- Email: info@chelmark.co.uk
- Address: Suite 20, Neals Corner, 2 Bath Road, Hounslow, TW3 3HJ

To update these, modify the contact information in the template files.

### Changing Brand Colors

To update brand colors throughout templates:

1. Find color hex codes in the `<style>` sections
2. Replace with new colors (e.g., #0A1F44 → new color)
3. Update all references for consistency
4. Test in multiple email clients

## Email Client Compatibility

The templates are designed to work across major email clients:

- ✅ Gmail
- ✅ Outlook
- ✅ Apple Mail
- ✅ Yahoo Mail
- ✅ Mobile clients (iOS Mail, Android Gmail)
- ✅ Web-based email clients

**Note:** Some email clients may render inline styles differently. The templates include fallback styles for compatibility.

## Best Practices

### For Candidates

- **Clear confirmation:** Candidates immediately know their application was received
- **Next steps:** Explicit timeline for response (24-48 hours)
- **Engagement:** CTA button encourages exploring other opportunities
- **Professional tone:** Reinforces company credibility

### For Recruitment Team

- **Quick scanning:** Organized layout allows fast information retrieval
- **Action items:** Clear next steps checklist
- **Direct contact:** Easy-to-click email and phone links
- **Complete information:** All candidate details in one email

### For Company

- **Brand consistency:** All emails reflect Chelmark's professional image
- **Improved engagement:** HTML formatting increases email open rates
- **Organized workflow:** Subject line tagging helps with email management
- **Scalability:** Templates work for all job types and sectors

## Troubleshooting

### Emails not being sent

1. Verify EmailJS credentials in `emailService.ts`
2. Check that CAPTCHA is completed on forms
3. Ensure internet connection is active
4. Check browser console for error messages

### Emails displaying incorrectly

1. Test in different email clients
2. Check for inline style conflicts
3. Verify HTML structure is intact
4. Ensure images/links are properly formatted

### Missing personalization

1. Verify form fields are being captured correctly
2. Check template function parameters
3. Ensure data is being passed to email service
4. Test with sample data

## Future Enhancements

Potential improvements for email templates:

1. **Email template builder UI** - Allow non-technical users to customize templates
2. **A/B testing** - Test different subject lines and CTAs
3. **Email analytics** - Track open rates and click-through rates
4. **Automated follow-ups** - Send reminder emails to candidates
5. **Multi-language support** - Translate templates for international candidates
6. **Dynamic content blocks** - Customize based on job sector or location
7. **Attachment handling** - Include CV or job description in emails

## Support

For issues or questions about email templates:

1. Check this documentation
2. Review template code in `/client/src/lib/emailTemplates.ts`
3. Test forms on the website
4. Check browser console for errors
5. Contact development team for technical support

---

**Last Updated:** November 27, 2025  
**Version:** 1.0  
**Status:** Active
