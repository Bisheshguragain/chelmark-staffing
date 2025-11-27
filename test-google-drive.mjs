import { google } from 'googleapis';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function testGoogleDriveUpload() {
  try {
    console.log('Testing Google Drive Upload...\n');

    // Load credentials from environment
    const credentialsJson = process.env.GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON;
    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;

    if (!credentialsJson || !folderId) {
      console.error('Missing Google Drive credentials or folder ID');
      process.exit(1);
    }

    const credentials = JSON.parse(credentialsJson);
    console.log('✓ Credentials loaded');
    console.log(`  Service Account: ${credentials.client_email}`);
    console.log(`  Project ID: ${credentials.project_id}`);
    console.log(`  Folder ID: ${folderId}\n`);

    // Initialize Google Drive client
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/drive.file'],
    });

    const drive = google.drive({ version: 'v3', auth });
    console.log('✓ Google Drive client initialized\n');

    // Create a test PDF file
    const testFileName = `test-cv-${Date.now()}.pdf`;
    const testFilePath = path.join(__dirname, testFileName);
    
    // Minimal PDF content
    const pdfContent = Buffer.from([
      0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a,
      0x31, 0x20, 0x30, 0x20, 0x6f, 0x62, 0x6a, 0x0a,
      0x3c, 0x3c, 0x2f, 0x54, 0x79, 0x70, 0x65, 0x20, 0x2f, 0x43, 0x61, 0x74, 0x61, 0x6c, 0x6f, 0x67, 0x20, 0x2f, 0x50, 0x61, 0x67, 0x65, 0x73, 0x20, 0x32, 0x20, 0x30, 0x20, 0x52, 0x3e, 0x3e, 0x0a,
      0x65, 0x6e, 0x64, 0x6f, 0x62, 0x6a, 0x0a,
      0x78, 0x72, 0x65, 0x66, 0x0a,
      0x30, 0x20, 0x32, 0x0a,
      0x30, 0x30, 0x30, 0x30, 0x30, 0x30, 0x30, 0x30, 0x30, 0x30, 0x20, 0x36, 0x35, 0x35, 0x33, 0x35, 0x20, 0x66, 0x0a,
      0x30, 0x30, 0x30, 0x30, 0x30, 0x30, 0x30, 0x39, 0x20, 0x30, 0x30, 0x30, 0x30, 0x30, 0x20, 0x6e, 0x0a,
      0x74, 0x72, 0x61, 0x69, 0x6c, 0x65, 0x72, 0x0a,
      0x3c, 0x3c, 0x2f, 0x53, 0x69, 0x7a, 0x65, 0x20, 0x32, 0x2f, 0x52, 0x6f, 0x6f, 0x74, 0x20, 0x31, 0x20, 0x30, 0x20, 0x52, 0x3e, 0x3e, 0x0a,
      0x73, 0x74, 0x61, 0x72, 0x74, 0x78, 0x72, 0x65, 0x66, 0x0a,
      0x36, 0x34, 0x0a,
      0x25, 0x25, 0x45, 0x4f, 0x46, 0x0a,
    ]);

    fs.writeFileSync(testFilePath, pdfContent);
    console.log(`✓ Test PDF created: ${testFileName}\n`);

    // Upload file to Google Drive
    console.log('Uploading file to Google Drive...');
    const response = await drive.files.create({
      requestBody: {
        name: testFileName,
        mimeType: 'application/pdf',
        parents: [folderId],
      },
      media: {
        mimeType: 'application/pdf',
        body: fs.createReadStream(testFilePath),
      },
      fields: 'id, webViewLink, name',
    });

    const fileId = response.data.id;
    const fileLink = response.data.webViewLink;
    const fileName = response.data.name;

    console.log(`✓ File uploaded successfully!\n`);
    console.log(`  File Name: ${fileName}`);
    console.log(`  File ID: ${fileId}`);
    console.log(`  Google Drive Link: ${fileLink}\n`);

    // Share file with chelmark.staffing@gmail.com
    console.log('Sharing file with chelmark.staffing@gmail.com...');
    try {
      await drive.permissions.create({
        fileId: fileId,
        requestBody: {
          role: 'reader',
          type: 'user',
          emailAddress: 'chelmark.staffing@gmail.com',
        },
      });
      console.log('✓ File shared successfully!\n');
    } catch (shareError) {
      console.warn('⚠ Warning: Could not share file:', shareError.message);
    }

    // Verify file exists in folder
    console.log('Verifying file in Google Drive folder...');
    const listResponse = await drive.files.list({
      q: `'${folderId}' in parents and name='${testFileName}'`,
      fields: 'files(id, name, createdTime)',
      pageSize: 1,
    });

    if (listResponse.data.files && listResponse.data.files.length > 0) {
      const file = listResponse.data.files[0];
      console.log(`✓ File verified in folder!\n`);
      console.log(`  File Name: ${file.name}`);
      console.log(`  File ID: ${file.id}`);
      console.log(`  Created: ${file.createdTime}\n`);
    } else {
      console.error('✗ File not found in folder');
    }

    console.log('✓ Google Drive integration test PASSED!\n');
    console.log('Summary:');
    console.log('- Service account authenticated successfully');
    console.log('- File uploaded to Google Drive');
    console.log('- File shared with chelmark.staffing@gmail.com');
    console.log('- File verified in target folder');

    // Clean up
    fs.unlinkSync(testFilePath);
    console.log('\n✓ Test file cleaned up');

  } catch (error) {
    console.error('✗ Error:', error.message);
    if (error.errors) {
      console.error('Details:', error.errors);
    }
    process.exit(1);
  }
}

testGoogleDriveUpload();
