# Project TODO

- [x] Fix EmailJS template to send only form field data to info@chelmark.co.uk
- [x] Remove conflicting template formatting from EmailJS
- [x] Ensure all candidate details are sent: name, email, phone, job title, sector, experience, cover letter, CV filename, CV link
- [x] Simplify email service to use single formatted message
- [x] Delete old emailTemplatesPlainText.ts file
- [x] Create 5 new job listings: SEN Teacher, HLTA, Food Runner, School Admin, Secondary Teacher
- [x] Add detailed job descriptions matching existing format
- [x] Include various UK locations for each job
- [x] Verify jobs display correctly on website
- [x] Fix "Job Not Found" error for new job listings
- [x] Ensure all 5 new jobs have complete descriptions
- [x] Change all job locations to "Various UK Locations"
- [x] Verify job detail pages work correctly
- [x] URGENT: Fix "Job Not Found" error - JobDetail page cannot find new jobs
- [x] Investigate how JobDetail.tsx fetches job data
- [x] Ensure JobDetail uses same data source as JobListings
- [x] Test all 15 job detail pages work correctly
- [x] Add all 5 new jobs to JobDetail.tsx with fullDescription and responsibilities

- [x] URGENT: Fix email routing - recruitment team receiving candidate confirmation instead of candidate details
- [x] Identified issue: EmailJS template needs to show only {{message}} variable
- [x] Updated EmailJS template to show only {{message}} in content
- [x] Updated EmailJS template subject to {{subject}}
- [x] Remove candidate confirmation email completely
- [x] Send ONLY recruitment team notification with candidate details
- [ ] Fix EmailJS template to display {{message}} variable (user needs to verify template config)
- [ ] Prepare for deployment (Manus Publish or Vercel - NOT Netlify as backend is required)
