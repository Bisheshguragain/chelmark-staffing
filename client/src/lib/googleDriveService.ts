/**
 * Google Drive Service
 * Handles uploading CV files to Google Drive and generating shareable links
 */

/**
 * Upload a file to Google Drive
 * @param file The file to upload
 * @param fileName Name for the file in Google Drive
 * @returns Promise with file link or error
 */
export async function uploadCVToGoogleDrive(
  file: File,
  fileName: string
): Promise<{ success: boolean; fileLink?: string; error?: string }> {
  try {
    // Create FormData for the file
    const formData = new FormData();
    formData.append('file', file);
    formData.append('fileName', fileName);

    // Call the backend API to upload to Google Drive
    const response = await fetch('/api/upload-cv', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      return {
        success: false,
        error: error.message || 'Failed to upload CV to Google Drive',
      };
    }

    const data = await response.json();
    return {
      success: true,
      fileLink: data.fileLink,
    };
  } catch (error) {
    console.error('Error uploading CV to Google Drive:', error);
    return {
      success: false,
      error: 'Error uploading CV to Google Drive',
    };
  }
}

/**
 * Generate a unique file name for the CV
 * @param candidateName Name of the candidate
 * @param jobTitle Title of the job
 * @param originalFileName Original file name
 * @returns Formatted file name
 */
export function generateCVFileName(
  candidateName: string,
  jobTitle: string,
  originalFileName: string
): string {
  const timestamp = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  const extension = originalFileName.split('.').pop() || 'pdf';
  const sanitizedName = candidateName.replace(/[^a-zA-Z0-9]/g, '_');
  const sanitizedJob = jobTitle.replace(/[^a-zA-Z0-9]/g, '_');

  return `${timestamp}_${sanitizedName}_${sanitizedJob}.${extension}`;
}
