import {
  NextApiRequest,
  NextApiResponse
} from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'POST') {
    const {
      message
    } = req.body;

    // Basic validation
    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        error: 'Message is required'
      });
    }

    // Simple check for MRCP-related keywords
    const isMRCPRelated = /mrcp|medicine|clinical|patient|diagnosis|treatment/i.test(message);

    if (isMRCPRelated) {
      // In a real application, you would call an AI service here.
      // For now, we'll return a mocked response.
      res.status(200).json({
        response: "This is a sample MRCP answer. In a real application, this would be a detailed explanation."
      });
    } else {
      res.status(200).json({
        response: "I can only answer questions related to MRCP."
      });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}