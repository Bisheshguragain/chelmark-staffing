# EmailJS Template Configuration Guide

## Current Status

The EmailJS template `template_wdm7m4l` is being updated to display candidate details correctly.

---

## Required Configuration

### Subject Line
```
{{subject}}
```
✅ **COMPLETED** - Changed from "Contact Us: {{title}}" to "{{subject}}"

### Content Section
**Current (WRONG)**:
```
👤
{{name}}
{{time}}
{{message}}
```

**Required (CORRECT)**:
```
{{message}}
```

⚠️ **ACTION NEEDED**: Delete everything in content and replace with ONLY `{{message}}`

---

## Why This Works

The code in `emailService.ts` sends a complete formatted message in the `message` field:

```
NEW JOB APPLICATION RECEIVED
================================

CANDIDATE DETAILS
-----------------
Full Name: [name]
Email: [email]
Phone: [phone]

POSITION APPLIED FOR
--------------------
Job Title: [job title]
Sector: [sector]
Application Date: [date]

RELEVANT EXPERIENCE
-------------------
[experience text]

COVER LETTER
------------
[cover letter text or "No cover letter provided"]

CV DOCUMENT
-----------
Filename: [filename]
Google Drive Link: [link]

---
This is an automated notification from Chelmark Staffing website.
Please review the candidate's application and CV, then contact them if suitable.
```

By using only `{{message}}` in the template, the entire formatted message above will be displayed in the email.

---

## Testing

After updating the template:

1. Submit a test job application on the website
2. Check info@chelmark.co.uk inbox
3. Verify the email contains:
   - Candidate name, email, phone
   - Job title and sector
   - Relevant experience
   - Cover letter
   - CV filename and Google Drive link

---

## Troubleshooting

**If still receiving wrong email format:**
- Verify the template content shows ONLY `{{message}}`
- Check that you clicked "Save" after editing
- Try submitting another test application
- Clear browser cache if needed

**If candidate details are missing:**
- Contact support - the code is correctly sending all fields
- The issue would be with EmailJS template configuration

---

## Alternative Solution

If the template configuration doesn't work, we can:
1. Create a new EmailJS template specifically for job applications
2. Update the code to use different template IDs for different email types
3. Keep "Contact Us" template for general inquiries
4. Use new "Job Application" template for recruitment emails

This would require code changes in `emailService.ts`.
