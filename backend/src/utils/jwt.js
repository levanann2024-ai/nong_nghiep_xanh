import 'dotenv/config';
import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET;

if (!secret || secret.length < 32 || secret.startsWith('CHANGE_ME_')) {
  throw new Error('JWT_SECRET must be set to a random secret of at least 32 characters.');
}

export function signAccessToken(user) {
  return jwt.sign(
    { role: user.role, username: user.username },
    secret,
    { subject: String(user.id), expiresIn: process.env.JWT_EXPIRES_IN || '7d', issuer: 'nong-nghiep-xanh-api' }, // Đã ép kiểu user.id thành string bằng String()
  );
}

export function verifyAccessToken(token) {
  return jwt.verify(token, secret, { issuer: 'nong-nghiep-xanh-api' });
}