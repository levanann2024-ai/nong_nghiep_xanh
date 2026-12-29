import rateLimit from 'express-rate-limit';

export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Quá nhiều lần thử đăng nhập/đăng ký. Vui lòng chờ rồi thử lại.' },
});

export const chatRateLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: 15,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Bạn gửi câu hỏi quá nhanh. Vui lòng chờ một chút rồi thử lại.' },
});

export const challengeRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skip: (req) => req.app.get('env') === 'development',
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Bạn đã dùng hết lượt thử thách tạm thời. Vui lòng thử lại sau.' },
});
