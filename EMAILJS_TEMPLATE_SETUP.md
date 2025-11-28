# EmailJS Template Configuration Guide

## Overview

This guide explains how to configure the EmailJS template `template_wdm7m4l` to properly display all job application form fields.

## Current Issue

The EmailJS template on the EmailJS platform may have custom formatting that's overriding the form data. We need to ensure the template uses ONLY the `{{message}}` variable to display all candidate details.

## Solution: Simplified Email Service

The email service has been updated to send ALL form data as a single formatted message. No individual field parameters are used anymore.

### What Changed

**Before (❌ Complex):**
```typescript
// Sent many individual parameters
{
  candidate_name: "John Smith",
  candidate_email: "john@example.com",
  job_title: "Care Worker",
  sector: "Chelmark Care",
  phone: "07123456789",
  experience: "5 years experience...",
  cover_letter: "I am interested...",
  cv_filename: "john-cv.pdf",
  cv_link: "https://drive.google.com/...",
  message: "Formatted template..."
}
```

**After (✅ Simple):**
```typescript
// Send only the formatted message
{
  to_email: "info@chelmark.co.uk",
  to_name: "Chelmark Staffing",
  from_name: "John Smith",
  subject: "[JOB APPLICATION] Care Worker - John Smith",
  message: "Complete formatted message with ALL fields",
  cv_base64: "...",
  cv_filename: "john-cv.pdf",
  cv_type: "application/pdf"
}
```

## EmailJS Template Configuration

### Required Template on EmailJS Platform

Login to EmailJS dashboard and ensure template `template_wdm7m4l` has this structure:

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>{{subject}}</title>
</head>
<body>
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2>{{subject}}</h2>
        <div style="white-space: pre-wrap; line-height: 1.6;">{{message}}</div>
    </div>
</body>
</html>
```

### Plain Text Version

```
{{subject}}

{{message}}
```

### Template Variables Used

| Variable | Purpose | Example |
|----------|---------|---------|
| `{{to_email}}` | Recipient email | info@chelmark.co.uk |
| `{{to_name}}` | Recipient name | Chelmark Staffing |
| `{{from_name}}` | Sender name | John Smith |
| `{{subject}}` | Email subject | [JOB APPLICATION] Care Worker - John Smith |
| `{{message}}` | **Complete formatted message with ALL form fields** | See below |

## Message Format

The `{{message}}` variable contains ALL candidate details in this format:

```
NEW JOB APPLICATION RECEIVED
================================

CANDIDATE DETAILS
-----------------
Full Name: John Smith
Email: john.smith@example.com
Phone: 07123 456789

POSITION APPLIED FOR
--------------------
Job Title: Care Worker - Residential Home
Sector: Chelmark Care
Application Date: 27 November 2025

RELEVANT EXPERIENCE
-------------------
I have 5 years of experience working in residential care homes, 
providing direct support to elderly residents. I am skilled in 
personal care, medication management, and creating inclusive 
environments.

COVER LETTER
------------
I am passionate about providing compassionate care and making 
a positive impact on residents' lives. Your organization's 
commitment to quality care aligns perfectly with my values.

CV DOCUMENT
-----------
Filename: john-smith-cv.pdf
Google Drive Link: https://drive.google.com/file/d/abc123/view

---
This is an automated notification from Chelmark Staffing website.
Please review the candidate's application and CV, then contact them if suitable.
```

## Form Fields Included

All job application form fields are included in the message:

| Field | Source | Included in Email |
|-------|--------|-------------------|
| Full Name | `formData.fullName` | ✅ Yes |
| Email | `formData.email` | ✅ Yes |
| Phone | `formData.phone` | ✅ Yes |
| Job Title | `job.title` | ✅ Yes |
| Sector | `job.sectorLabel` | ✅ Yes |
| Application Date | Auto-generated | ✅ Yes |
| Relevant Experience | `formData.experience` | ✅ Yes |
| Cover Letter | `formData.coverLetter` | ✅ Yes (or "not provided") |
| CV Filename | `cvFile.name` | ✅ Yes |
| Google Drive Link | From backend | ✅ Yes |

## Testing the Template

### 1. Check EmailJS Template

1. Login to [EmailJS Dashboard](https://dashboard.emailjs.com/)
2. Navigate to **Email Templates**
3. Find template `template_wdm7m4l`
4. Verify it uses `{{message}}` variable
5. Ensure no conflicting custom formatting

### 2. Test Email Flow

1. Navigate to any job listing on the website
2. Fill out the complete application form:
   - Full Name: "Test Candidate"
   - Email: Your test email
   - Phone: "07123 456789"
   - Relevant Experience: "Test experience details"
   - Cover Letter: "Test cover letter"
   - Upload a test CV file
3. Submit the application
4. Check email received at `info@chelmark.co.uk`
5. Verify ALL fields are present in the email

### 3. Expected Email Content

You should receive an email with:

```
Subject: [JOB APPLICATION] [Job Title] - [Candidate Name]

Body:
NEW JOB APPLICATION RECEIVED
================================

CANDIDATE DETAILS
-----------------
Full Name: [Name from form]
Email: [Email from form]
Phone: [Phone from form]

POSITION APPLIED FOR
--------------------
Job Title: [Job title]
Sector: [Sector]
Application Date: [Today's date]

RELEVANT EXPERIENCE
-------------------
[Experience text from form]

COVER LETTER
------------
[Cover letter text from form OR "No cover letter provided"]

CV DOCUMENT
-----------
Filename: [CV filename]
Google Drive Link: [Google Drive shareable link]

---
This is an automated notification from Chelmark Staffing website.
```

## Troubleshooting

### Issue: Email doesn't show all fields

**Solution**: Check the EmailJS template on the platform. It should use `{{message}}` variable without any custom field formatting.

### Issue: Email formatting looks wrong

**Solution**: The EmailJS template should use `white-space: pre-wrap` CSS to preserve line breaks and formatting.

### Issue: Cover letter not showing

**Solution**: Verify the form is passing `formData.coverLetter` to the email service. If empty, it should show "No cover letter provided".

### Issue: Google Drive link missing

**Solution**: Check that the CV upload to Google Drive is successful and the link is being passed to the email service.

## Code Changes Summary

### Files Modified

1. **client/src/lib/emailService.ts**
   - Removed individual field parameters
   - Created `buildJobApplicationMessage()` function
   - Simplified EmailJS send to use only `message` parameter
   - All form data formatted into single clean message

2. **client/src/lib/emailTemplatesPlainText.ts**
   - ❌ **DELETED** - No longer needed

### Files Unchanged

- `client/src/pages/JobDetail.tsx` - Form submission unchanged
- `server/routes/cv.ts` - Google Drive upload unchanged

## EmailJS Template Recommendation

To ensure the email displays correctly, the EmailJS template should be as simple as possible:

**HTML Body:**
```html
<div style="font-family: monospace; white-space: pre-wrap; padding: 20px;">
{{message}}
</div>
```

**Plain Text Body:**
```
{{message}}
```

This ensures that the formatted message from our code is displayed exactly as intended, with all candidate details properly formatted and easy to read.

## Next Steps

1. ✅ Email service updated to send formatted message
2. ✅ Old template file deleted
3. ⚠️ **ACTION REQUIRED**: Verify EmailJS template on platform uses `{{message}}` variable
4. ⚠️ **ACTION REQUIRED**: Test email flow to ensure all fields are received

## Support

If you continue to have issues with the email template:

1. Check the EmailJS template configuration on their platform
2. Verify the template uses `{{message}}` variable
3. Test with a sample application to see what's being received
4. Check EmailJS logs for any errors or warnings

The email service code is now simplified and sends ALL form data in a single formatted message. The EmailJS template just needs to display that message without any modifications.
