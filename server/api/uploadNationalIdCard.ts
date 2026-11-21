import { defineEventHandler, readMultipartFormData, sendError, setHeader } from 'h3';
import { writeFile, mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { existsSync } from 'fs';

export default defineEventHandler(async (event) => {
  try {
    // Check if it's a POST request
    if (event.method !== 'POST') {
      sendError(event, { statusCode: 405, statusMessage: 'Method not allowed' });
      return;
    }

    // Read the multipart form data
    const formData = await readMultipartFormData(event);
    if (!formData) {
      sendError(event, { statusCode: 400, statusMessage: 'No form data received' });
      return;
    }

    // Find the image file and type
    let imageFile: any = null;
    let fileType = '';

    for (const field of formData) {
      if (field.name === 'image' && field.filename) {
        imageFile = field;
      } else if (field.name === 'type') {
        fileType = field.data.toString();
      }
    }

    if (!imageFile || !fileType) {
      sendError(event, { statusCode: 400, statusMessage: 'Missing image file or type' });
      return;
    }

    // Validate file type
    if (fileType !== 'national_id_card') {
      sendError(event, { statusCode: 400, statusMessage: 'Invalid file type' });
      return;
    }

    // Validate file size (5MB limit)
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if (imageFile.data.length > maxSize) {
      sendError(event, { statusCode: 400, statusMessage: 'File size exceeds 5MB limit' });
      return;
    }

    // Validate file extension
    const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'];
    const fileExtension = imageFile.filename.toLowerCase().substring(imageFile.filename.lastIndexOf('.'));
    if (!allowedExtensions.includes(fileExtension)) {
      sendError(event, { statusCode: 400, statusMessage: 'Invalid file format. Only image files are allowed.' });
      return;
    }

    // Create upload directory if it doesn't exist
    const uploadDir = join(process.cwd(), 'public', 'uploads', 'national_id_cards');
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 15);
    const filename = `national_id_${timestamp}_${randomString}${fileExtension}`;
    const filePath = join(uploadDir, filename);

    // Write file to disk
    await writeFile(filePath, imageFile.data);

    // Return success response with file path
    return {
      status: 'success',
      message: 'National ID card uploaded successfully',
      filePath: `/uploads/national_id_cards/${filename}`,
      filename: filename
    };

  } catch (error) {
    console.error('Error uploading national ID card:', error);
    sendError(event, { statusCode: 500, statusMessage: 'Internal server error' });
  }
});
