import * as pdfjsLib from 'pdfjs-dist';

// Set up the worker for PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

interface ExtractedCVData {
  fullName?: string;
  email?: string;
  phone?: string;
  experience?: string;
}

/**
 * Extract text from a PDF file
 */
export async function extractTextFromPDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  
  let fullText = '';
  
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item: any) => item.str)
      .join(' ');
    fullText += pageText + '\n';
  }
  
  return fullText;
}

/**
 * Extract text from a Word document (DOCX)
 */
export async function extractTextFromDOCX(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    
    // Simple DOCX text extraction using regex
    // DOCX files are ZIP archives containing XML
    const view = new Uint8Array(arrayBuffer);
    let text = '';
    
    // Convert to string to search for text content
    const decoder = new TextDecoder('utf-8');
    const xmlContent = decoder.decode(view);
    
    // Extract text between XML tags (simplified approach)
    const textMatches = xmlContent.match(/<w:t[^>]*>([^<]*)<\/w:t>/g);
    if (textMatches) {
      text = textMatches
        .map(match => match.replace(/<[^>]*>/g, ''))
        .join(' ');
    }
    
    return text;
  } catch (error) {
    console.error('Error extracting DOCX:', error);
    return '';
  }
}

/**
 * Extract text from a plain text file
 */
export async function extractTextFromTXT(file: File): Promise<string> {
  return await file.text();
}

/**
 * Extract text from any supported file type
 */
export async function extractTextFromFile(file: File): Promise<string> {
  const fileType = file.type;
  
  if (fileType === 'application/pdf') {
    return await extractTextFromPDF(file);
  } else if (fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return await extractTextFromDOCX(file);
  } else if (fileType === 'application/msword') {
    return await extractTextFromDOCX(file);
  } else if (fileType === 'text/plain') {
    return await extractTextFromTXT(file);
  }
  
  return '';
}

/**
 * Extract email from text using regex
 */
function extractEmail(text: string): string | undefined {
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi;
  const matches = text.match(emailRegex);
  return matches ? matches[0] : undefined;
}

/**
 * Extract phone number from text using regex
 */
function extractPhone(text: string): string | undefined {
  // Match various phone formats
  const phoneRegex = /(?:\+44|0)(?:\d{3,4})?[\s.-]?\d{3,4}[\s.-]?\d{3,4}|(?:\+\d{1,3})?[\s.-]?\(?\d{1,4}\)?[\s.-]?\d{1,4}[\s.-]?\d{1,9}/g;
  const matches = text.match(phoneRegex);
  return matches ? matches[0].trim() : undefined;
}

/**
 * Extract name from text (usually appears at the beginning)
 */
function extractName(text: string): string | undefined {
  // Get the first line which often contains the name
  const lines = text.split('\n').filter(line => line.trim().length > 0);
  
  if (lines.length === 0) return undefined;
  
  // First non-empty line is often the name
  const firstLine = lines[0].trim();
  
  // Filter out common header words
  const commonWords = ['curriculum', 'vitae', 'cv', 'resume', 'professional'];
  if (!commonWords.some(word => firstLine.toLowerCase().includes(word))) {
    // Clean up the name (remove extra spaces, special characters)
    return firstLine.replace(/[^a-zA-Z\s'-]/g, '').trim();
  }
  
  // Try the second line if first is a header
  if (lines.length > 1) {
    return lines[1].trim().replace(/[^a-zA-Z\s'-]/g, '').trim();
  }
  
  return undefined;
}

/**
 * Extract work experience summary from CV text
 */
function extractExperience(text: string): string | undefined {
  // Look for common experience section headers
  const experiencePatterns = [
    /(?:work\s+experience|professional\s+experience|employment|career\s+history)([\s\S]*?)(?=education|skills|certifications|$)/i,
    /(?:experience)([\s\S]*?)(?=education|skills|certifications|$)/i,
  ];
  
  for (const pattern of experiencePatterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      // Extract first 300 characters of experience section
      const experience = match[1].trim().substring(0, 300);
      return experience.length > 50 ? experience : undefined;
    }
  }
  
  return undefined;
}

/**
 * Parse CV and extract key information
 */
export async function parseCVData(file: File): Promise<ExtractedCVData> {
  try {
    const text = await extractTextFromFile(file);
    
    if (!text) {
      return {};
    }
    
    const extractedData: ExtractedCVData = {
      fullName: extractName(text),
      email: extractEmail(text),
      phone: extractPhone(text),
      experience: extractExperience(text),
    };
    
    return extractedData;
  } catch (error) {
    console.error('Error parsing CV:', error);
    return {};
  }
}
