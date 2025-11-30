import { Router, Request, Response } from 'express';
import multer from 'multer';
import { storagePut } from '../storage.js';

// Extend Express Request type for multer
interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

const router = Router();

// Configure multer for file uploads (memory storage)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (_req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    // Accept PDF, Word, and TXT files
    const allowedMimes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
    ];
    
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, Word, and TXT files are allowed.'));
    }
  },
});

/**
 * POST /api/upload-cv
 * Upload CV file to S3 and return public URL
 */
router.post('/upload-cv', upload.single('file'), async (req: MulterRequest, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const file = req.file;
    const timestamp = Date.now();
    const sanitizedFilename = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    const key = `cv-uploads/${timestamp}-${sanitizedFilename}`;

    // Upload to S3 using built-in storage helper
    const result = await storagePut(key, file.buffer, file.mimetype);

    console.log('[CV Upload] File uploaded successfully:', {
      originalName: file.originalname,
      key: result.key,
      url: result.url,
      size: file.size,
    });

    return res.json({
      success: true,
      url: result.url,
      key: result.key,
      filename: file.originalname,
    });
  } catch (error) {
    console.error('[CV Upload] Error:', error);
    return res.status(500).json({
      error: 'Failed to upload CV',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
