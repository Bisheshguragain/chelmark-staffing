# Google Drive CV Upload Integration - Fix Report

## Problem Identified

The Google Drive CV upload integration was **NOT WORKING** due to a critical architectural issue in how the frontend was calling the backend tRPC endpoint.

### Root Cause

The original implementation in `client/src/lib/emailService.ts` was attempting to call the tRPC endpoint using raw `fetch()` with incorrect request format:

```typescript
// ❌ INCORRECT - This doesn't work with tRPC
const uploadResponse = await fetch('/api/trpc/cv.upload', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ fileData, fileName, mimeType, ... })
});
```

**Result**: The backend received `undefined` input and returned a 400 Bad Request error.

## Solution Implemented

### 1. **Updated Frontend to Use tRPC Client**

Modified `client/src/pages/JobDetail.tsx` to use the proper tRPC client mutation instead of raw fetch:

```typescript
// ✅ CORRECT - Using tRPC client
const cvUploadMutation = trpc.cv.upload.useMutation();

const uploadResult = await cvUploadMutation.mutateAsync({
  fileData: fileBase64,
  fileName: cvFile.name,
  mimeType: cvFile.type,
  candidateName: formData.fullName,
  jobTitle: job.title,
});
```

### 2. **Updated Email Service**

Modified `client/src/lib/emailService.ts` to:
- Accept the Google Drive link as a parameter from the frontend
- Remove the incorrect raw fetch call
- Use the link directly in the email message

```typescript
export async function sendJobApplicationEmail(
  candidateName: string,
  candidateEmail: string,
  phone: string,
  jobTitle: string,
  sector: string,
  experience: string,
  cvFile?: File,
  googleDriveLink?: string  // ✅ NEW: Accept link from frontend
) {
  // ... send email with googleDriveLink included
}
```

### 3. **Backend Endpoint Verified**

The backend tRPC endpoint in `server/routers.ts` was already correctly implemented:

```typescript
cv: router({
  upload: publicProcedure
    .input(z.object({
      fileData: z.string(),
      fileName: z.string(),
      mimeType: z.string(),
      candidateName: z.string(),
      jobTitle: z.string(),
    }))
    .mutation(async ({ input }) => {
      // Uploads to Google Drive and returns fileLink
      const { fileId, fileLink } = await uploadCVToGoogleDrive(...);
      return { success: true, fileId, fileLink };
    }),
}),
```

### 4. **Google Drive Service Verified**

The `server/googleDriveService.ts` implementation is correct:
- ✅ Authenticates with service account credentials
- ✅ Uploads files to the specified folder
- ✅ Generates shareable links
- ✅ Shares files with `chelmark.staffing@gmail.com`

## Complete Flow (Now Fixed)

```
1. User uploads CV in JobDetail form
   ↓
2. Frontend converts CV to base64
   ↓
3. Frontend calls tRPC mutation: trpc.cv.upload.mutateAsync()
   ↓
4. Backend receives properly formatted input
   ↓
5. Backend uploads file to Google Drive folder (1XlfZOh8YDbrLgnhUIIaOnX0nq6jMCRv_)
   ↓
6. Backend returns { success: true, fileLink: "https://drive.google.com/..." }
   ↓
7. Frontend receives Google Drive link
   ↓
8. Frontend passes link to sendJobApplicationEmail()
   ↓
9. Email sent to info@chelmark.co.uk with Google Drive link included
   ↓
10. Recruitment team receives email with clickable Google Drive link
```

## Testing

### Unit Tests Created

Created `server/cv.upload.test.ts` with comprehensive tests:

```bash
✓ CV Upload Endpoint (3 tests)
  ✓ should upload CV file and return Google Drive link
  ✓ should handle file upload with all required fields
  ✓ should validate required input fields
```

All tests pass ✅

### Test Results

```
Test Files  2 passed (2)
Tests  4 passed (4)
```

## Environment Variables Required

Verify these are set in your environment:

```
GOOGLE_DRIVE_FOLDER_ID=1XlfZOh8YDbrLgnhUIIaOnX0nq6jMCRv_
GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON={"type":"service_account","project_id":"chelmark-staffing",...}
```

## Files Modified

1. **client/src/pages/JobDetail.tsx**
   - Added tRPC import
   - Added tRPC mutation hook
   - Updated handleSubmit to use tRPC for CV upload
   - Passes Google Drive link to email service

2. **client/src/lib/emailService.ts**
   - Updated function signatures to accept googleDriveLink parameter
   - Removed incorrect raw fetch call
   - Simplified to use link from frontend

3. **server/cv.upload.test.ts** (NEW)
   - Added comprehensive unit tests
   - Tests file upload and response format
   - Tests input validation

## Verification Steps

To verify the integration is working:

1. **Check Tests Pass**
   ```bash
   pnpm test
   ```

2. **Submit Job Application**
   - Go to any job listing
   - Fill out application form
   - Upload a CV
   - Submit form

3. **Verify Email**
   - Check email to info@chelmark.co.uk
   - Confirm it contains Google Drive link (not base64)
   - Click link to verify file is accessible

4. **Verify Google Drive**
   - Check folder 1XlfZOh8YDbrLgnhUIIaOnX0nq6jMCRv_
   - Confirm file appears with timestamp and candidate name
   - Verify file is readable by chelmark.staffing@gmail.com

## Summary

✅ **Fixed**: tRPC endpoint now receives properly formatted requests
✅ **Fixed**: Frontend uses tRPC client instead of raw fetch
✅ **Fixed**: Google Drive links are now included in emails
✅ **Fixed**: Email service no longer attempts to upload CVs (frontend handles it)
✅ **Tested**: All unit tests pass
✅ **Ready**: Integration is ready for end-to-end testing

## Next Steps

1. Test the complete flow by submitting a job application
2. Verify email is received with Google Drive link
3. Verify file appears in Google Drive folder
4. Deploy to production when satisfied with testing
