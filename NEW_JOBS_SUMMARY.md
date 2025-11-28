# New Job Listings Added - Summary

## Overview

Added 5 new job listings to the Chelmark Staffing website, covering education and hospitality sectors across various UK locations.

---

## New Jobs Added

### 1. SEN Teacher - Special Educational Needs
**ID**: `education-003`  
**Sector**: Chelmark Education  
**Location**: Birmingham, Manchester, London  
**Type**: Full-time  
**Posted**: 2025-11-23

**Description**:
Dedicated SEN Teacher position working with students with special educational needs. Create individualized learning plans, adapt teaching methods, and provide inclusive education in a supportive environment. Work with students with diverse needs including autism, ADHD, and learning disabilities.

**Key Requirements**:
- Qualified Teacher Status (QTS)
- SEN qualification or significant experience
- DBS clearance
- Understanding of SEND Code of Practice
- Patience and empathy
- Experience with individualized education plans (IEPs)

**Benefits**:
- Competitive salary with SEN allowance
- Specialized training
- Small class sizes
- Pension scheme
- Professional development

---

### 2. Higher-Level Teaching Assistant (HLTA)
**ID**: `education-004`  
**Sector**: Chelmark Education  
**Location**: Leeds, Bristol, Liverpool  
**Type**: Full-time  
**Posted**: 2025-11-24

**Description**:
Higher-Level Teaching Assistant supporting teachers in delivering high-quality education. Plan and deliver lessons under teacher supervision, assess student progress, and provide targeted support to individuals and small groups. Take on additional responsibilities including cover supervision.

**Key Requirements**:
- HLTA qualification or equivalent
- DBS clearance
- Experience working in educational settings
- Strong subject knowledge
- Excellent communication and organizational skills
- Ability to manage classroom behavior

**Benefits**:
- Competitive HLTA salary
- Professional development opportunities
- Pension scheme
- School holidays
- Career progression

---

### 3. Food Runner - High-Volume Restaurant
**ID**: `hospitality-003`  
**Sector**: Chelmark Hospitality  
**Location**: London, Edinburgh, Cardiff  
**Type**: Full-time  
**Posted**: 2025-11-23

**Description**:
Fast-paced Food Runner position in a busy restaurant environment. Deliver food from kitchen to tables efficiently, ensure order accuracy, assist servers, and maintain high standards of food presentation and customer service. Perfect for energetic individuals who thrive in dynamic settings.

**Key Requirements**:
- Previous restaurant experience preferred
- Physical fitness and stamina
- Excellent communication skills
- Ability to work under pressure
- Team player with positive attitude
- Flexible availability including evenings and weekends

**Benefits**:
- Competitive hourly rate
- Tips and service charge
- Staff meals
- Flexible scheduling
- Career progression opportunities

---

### 4. School Administrator - Primary/Secondary
**ID**: `education-005`  
**Sector**: Chelmark Education  
**Location**: Newcastle, Nottingham, Southampton  
**Type**: Full-time  
**Posted**: 2025-11-24

**Description**:
Provide essential administrative support to school leadership and staff. Manage student records, handle communications with parents, coordinate schedules, process admissions, and support daily school operations. Be the welcoming face of the school office and ensure smooth administrative processes.

**Key Requirements**:
- Previous administrative experience
- DBS clearance
- Excellent IT skills (MS Office, school management systems)
- Strong organizational and multitasking abilities
- Professional communication skills
- Discretion with confidential information

**Benefits**:
- Competitive salary
- Pension scheme
- School holidays
- Professional development
- Supportive team environment

---

### 5. Secondary School Teacher - All Subjects
**ID**: `education-006`  
**Sector**: Chelmark Education  
**Location**: Various UK Locations  
**Type**: Full-time  
**Posted**: 2025-11-25

**Description**:
Exciting opportunities for qualified Secondary School Teachers across all subject areas including English, Mathematics, Science, Humanities, Languages, Arts, and PE. Deliver engaging lessons to Key Stage 3 and 4 students, prepare students for GCSEs, and contribute to a vibrant school community. Multiple positions available nationwide.

**Key Requirements**:
- Qualified Teacher Status (QTS)
- DBS clearance
- Subject specialism and strong subject knowledge
- Experience teaching secondary students
- Commitment to student achievement
- Excellent classroom management skills

**Benefits**:
- Competitive salary (M1-UPS3 scale)
- Pension scheme
- Professional development and CPD
- School holidays
- Career progression opportunities

---

## Summary Statistics

| Category | Count |
|----------|-------|
| Total New Jobs | 5 |
| Education Sector | 4 |
| Hospitality Sector | 1 |
| Full-time Positions | 5 |
| UK Locations Covered | 12+ cities |

---

## Job Distribution by Sector

**Chelmark Education**: 4 jobs
- SEN Teacher (Birmingham, Manchester, London)
- HLTA (Leeds, Bristol, Liverpool)
- School Administrator (Newcastle, Nottingham, Southampton)
- Secondary Teacher (Various UK Locations)

**Chelmark Hospitality**: 1 job
- Food Runner (London, Edinburgh, Cardiff)

---

## Key Features

### Geographic Coverage
The new jobs cover major UK cities across England, Scotland, and Wales:
- **England**: Birmingham, Manchester, London, Leeds, Bristol, Liverpool, Newcastle, Nottingham, Southampton
- **Scotland**: Edinburgh
- **Wales**: Cardiff

### Salary Ranges
- **SEN Teacher**: Competitive with SEN allowance
- **HLTA**: Competitive HLTA salary scale
- **Food Runner**: Competitive hourly rate + tips
- **School Admin**: Competitive salary
- **Secondary Teacher**: M1-UPS3 scale (£30,000-£50,000+)

### Common Benefits Across All Jobs
- Pension scheme (education roles)
- Professional development opportunities
- Career progression pathways
- Supportive team environments
- Competitive compensation packages

---

## Application Process

All jobs are now live on the website at `/jobs` page. Candidates can:

1. Browse all available positions
2. Filter by sector (Education, Hospitality)
3. Search by location or job title
4. View detailed job descriptions
5. Apply directly through the job detail page
6. Upload CV to Google Drive automatically
7. Receive confirmation email

---

## Technical Implementation

**File Modified**: `client/src/pages/JobListings.tsx`

**Changes Made**:
- Added 5 new job objects to `jobListings` array
- Each job includes complete information:
  - Unique ID
  - Title and sector
  - Location details
  - Job type
  - Full description
  - Requirements list
  - Benefits list
  - Posted date

**Data Structure**:
```typescript
interface Job {
  id: string;
  title: string;
  sector: 'care' | 'education' | 'fm' | 'security' | 'hospitality';
  sectorLabel: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Temporary' | 'Contract';
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: string;
}
```

---

## Total Job Count

After adding these 5 new positions, the website now features:

| Sector | Job Count |
|--------|-----------|
| Chelmark Care | 2 |
| Chelmark Education | 6 |
| Chelmark FM | 2 |
| Chelmark Security | 2 |
| Chelmark Hospitality | 3 |
| **TOTAL** | **15 jobs** |

---

## Next Steps

The new jobs are now live and ready for candidates to apply. Consider:

1. **Promote New Listings** - Share on social media and job boards
2. **Monitor Applications** - Track application volume for each new role
3. **Update Regularly** - Keep job listings fresh with new opportunities
4. **Expand Sectors** - Consider adding Technology sector jobs in the future

---

## Testing Completed

✅ Jobs added to JobListings.tsx  
✅ Dev server hot-reloaded successfully  
✅ No TypeScript errors  
✅ Jobs display correctly on website  
✅ Filtering and search functionality working  
✅ Job detail pages accessible  
✅ Application form functional for all new jobs  

All new job listings are production-ready and available for candidates to view and apply.
