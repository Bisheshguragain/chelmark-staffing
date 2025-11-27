import { describe, it, expect, vi } from 'vitest';
import { appRouter } from './routers';
import type { TrpcContext } from './_core/context';

// Mock the Google Drive service
vi.mock('./googleDriveService', () => ({
  uploadCVToGoogleDrive: vi.fn(async (fileBuffer, fileName, mimeType) => {
    console.log(`Mock: Uploading ${fileName} (${mimeType}) to Google Drive`);
    return {
      fileId: 'mock-file-id-12345',
      fileLink: 'https://drive.google.com/file/d/mock-file-id-12345/view?usp=sharing',
    };
  }),
  generateCVFileName: vi.fn((candidateName, jobTitle, originalFileName) => {
    const timestamp = new Date().toISOString().split('T')[0];
    const extension = originalFileName.split('.').pop() || 'pdf';
    const sanitizedName = candidateName.replace(/[^a-zA-Z0-9]/g, '_');
    const sanitizedJob = jobTitle.replace(/[^a-zA-Z0-9]/g, '_');
    return `${timestamp}_${sanitizedName}_${sanitizedJob}.${extension}`;
  }),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: 'https',
      headers: {},
    } as TrpcContext['req'],
    res: {} as TrpcContext['res'],
  };
}

describe('CV Upload Endpoint', () => {
  it('should upload CV file and return Google Drive link', async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    // Create a simple PDF-like base64 string (minimal valid PDF)
    const pdfBase64 = 'JVBERi0xLjQKJeLjz9MNCjEgMCBvYmo8PC9UeXBlL0NhdGFsb2cvUGFnZXMgMiAwIFI+PmVuZG9iagoyIDAgb2JqPDwvVHlwZS9QYWdlcy9LaWRzWzMgMCBSXS9Db3VudCAxPj5lbmRvYmoKMyAwIG9iajw8L1R5cGUvUGFnZS9QYXJlbnQgMiAwIFIvUmVzb3VyY2VzPDwvRm9udDw8L0YxIDQgMCBSPj4+Pj4vTWVkaWFCb3hbMCAwIDYxMiA3OTJdL0NvbnRlbnRzIDUgMCBSPj5lbmRvYmoKNCA0IG9iajw8L1R5cGUvRm9udC9TdWJ0eXBlL1R5cGUxL0Jhc2VGb250L0hlbHZldGljYT4+ZW5kb2JqCjUgMCBvYmo8PC9MZW5ndGggNDQvPj5zdHJlYW0KQlQgL0YxIDEyIFRmIDEwMCA3NTAgVGQgKEhlbGxvIFdvcmxkKSBUaiAvRVQKZW5kc3RyZWFtCmVuZG9iagp4cmVmCjAgNgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMDkgMDAwMDAgbiAKMDAwMDAwMDA1OCAwMDAwMCBuIAowMDAwMDAwMTE1IDAwMDAwIG4gCjAwMDAwMDAyNjkgMDAwMDAgbiAKMDAwMDAwMDM3MCAwMDAwMCBuIAp0cmFpbGVyPDwvU2l6ZSA2L1Jvb3QgMSAwIFI+PgpzdGFydHhyZWYKNDY0CiUlRU9GCg==';

    const result = await caller.cv.upload({
      fileData: pdfBase64,
      fileName: 'test-cv.pdf',
      mimeType: 'application/pdf',
      candidateName: 'John Doe',
      jobTitle: 'Care Worker',
    });

    console.log('Upload result:', result);

    expect(result.success).toBe(true);
    expect(result.fileId).toBe('mock-file-id-12345');
    expect(result.fileLink).toContain('drive.google.com');
    expect(result.fileLink).toContain('mock-file-id-12345');
  });

  it('should handle file upload with all required fields', async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.cv.upload({
      fileData: 'JVBERi0xLjQK',
      fileName: 'test-cv.pdf',
      mimeType: 'application/pdf',
      candidateName: 'Jane Smith',
      jobTitle: 'Nurse',
    });

    console.log('Upload result with all fields:', result);
    expect(result.success).toBe(true);
    expect(result.fileId).toBeDefined();
    expect(result.fileLink).toBeDefined();
  });

  it('should validate required input fields', async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      // @ts-ignore - intentionally passing invalid data
      await caller.cv.upload({
        fileData: 'base64data',
        fileName: 'test.pdf',
      });
      expect.fail('Should have thrown validation error');
    } catch (error) {
      expect(error).toBeDefined();
    }
  });
});
