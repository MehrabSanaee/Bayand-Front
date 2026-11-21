import { defineEventHandler, getQuery, sendError, setHeader } from 'h3';

export default defineEventHandler(async (event) => {
  const { url } = getQuery(event);
  if (!url || typeof url !== 'string' || !url.endsWith('.pdf')) {
    sendError(event, { statusCode: 400, statusMessage: 'Invalid or missing url' });
    return;
  }
  try {
    const response = await fetch(url);
    if (!response.ok) {
      sendError(event, { statusCode: 502, statusMessage: 'Failed to fetch file' });
      return;
    }
    setHeader(event, 'Content-Type', 'application/pdf');
    setHeader(event, 'Content-Disposition', 'attachment; filename="contract.pdf"'); // اگر می‌خواهید دانلود شود
    return response.body;
  } catch (e) {
    sendError(event, { statusCode: 500, statusMessage: 'Proxy error' });
  }
}); 