import { generateStudyAnswer } from '../services/geminiService.js';

const MAX_CHALLENGE_MESSAGE_LENGTH = 2048;

export async function reviewChallenge(req, res, next) {
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  if (!message || message.length > MAX_CHALLENGE_MESSAGE_LENGTH) {
    return res.status(400).json({
      error: `Nội dung thử thách phải có từ 1 đến ${MAX_CHALLENGE_MESSAGE_LENGTH} ký tự.`,
    });
  }

  try {
    const feedback = await generateStudyAnswer({
      message,
      history: [],
      maxOutputTokens: 2048,
    });
    res.json({ feedback });
  } catch (error) {
    next(error);
  }
}
