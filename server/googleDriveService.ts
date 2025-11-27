/**
 * Google Drive Service
 * Handles uploading CV files to Google Drive and generating shareable links
 */

import { google } from 'googleapis';
import { ENV } from './_core/env';

let driveClient: ReturnType<typeof google.drive> | null = null;

/**
 * Initialize Google Drive client with service account credentials
 */
function getGoogleDriveClient() {
  if (driveClient) return driveClient;

  try {
    const credentials = JSON.parse(ENV.googleDriveServiceAccountJson);

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/drive.file'],
    });

    driveClient = google.drive({ version: 'v3', auth });
    return driveClient;
  } catch (error) {
    console.error('Failed to initialize Google Drive client:', error);
    throw new Error('Google Drive service not available');
  }
}

/**
 * Upload a file to Google Drive
 * @param fileBuffer The file content as Buffer
 * @param fileName Name for the file in Google Drive
 * @param mimeType MIME type of the file
 * @returns Promise with file link
 */
export async function uploadCVToGoogleDrive(
  fileBuffer: Buffer,
  fileName: string,
  mimeType: string
): Promise<{ fileId: string; fileLink: string }> {
  try {
    const drive = getGoogleDriveClient();
    const folderId = ENV.googleDriveFolderId;

    if (!folderId) {
      throw new Error('Google Drive folder ID not configured');
    }

    // Upload file to Google Drive
    const response = await drive.files.create({
      requestBody: {
        name: fileName,
        mimeType: mimeType,
        parents: [folderId],
      },
      media: {
        mimeType: mimeType,
        body: fileBuffer,
      },
      fields: 'id, webViewLink',
    });

    const fileId = response.data.id;
    const fileLink = response.data.webViewLink;

    if (!fileId || !fileLink) {
      throw new Error('Failed to get file ID or link from Google Drive');
    }

    // Make file readable by the shared email
    try {
      await drive.permissions.create({
        fileId: fileId,
        requestBody: {
          role: 'reader',
          type: 'user',
          emailAddress: 'chelmark.staffing@gmail.com',
        },
      });
    } catch (permError) {
      console.warn('Failed to share file with chelmark.staffing@gmail.com:', permError);
      // Continue anyway - file is still uploaded
    }

    return {
      fileId,
      fileLink,
    };
  } catch (error) {
    console.error('Error uploading CV to Google Drive:', error);
    throw error;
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
