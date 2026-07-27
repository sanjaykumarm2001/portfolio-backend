import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  return res.status(200).json({
    status: 'online',
    message: 'Xublix Portfolio API Backend is running',
    endpoints: {
      submitInquiry: 'POST /api/submitInquiry',
    },
  });
}
