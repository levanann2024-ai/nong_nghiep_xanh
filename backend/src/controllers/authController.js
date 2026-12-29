import bcrypt from 'bcryptjs';
import { createUser, findPublicUserById, findUserByEmail } from '../models/authModel.js';
import { signAccessToken } from '../utils/jwt.js';

function publicUser(user) {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    created_at: user.created_at,
  };
}

function normalizedEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function isValidBirthDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime())
    && date.toISOString().slice(0, 10) === value
    && date <= new Date();
}

export async function register(req, res, next) {
  const body = req.body || {};
  const username = typeof body.username === 'string' ? body.username.trim() : '';
  const email = normalizedEmail(body.email);
  const password = typeof body.password === 'string' ? body.password : '';
  const birthDate = body.birthDate || null;

  if (username.length < 2 || username.length > 40) {
    return res.status(400).json({ error: 'Tên biệt danh phải có từ 2 đến 40 ký tự.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return res.status(400).json({ error: 'Địa chỉ email không hợp lệ.' });
  }
  if (password.length < 8 || password.length > 128) {
    return res.status(400).json({ error: 'Mật khẩu phải có từ 8 đến 128 ký tự.' });
  }
  if (birthDate && !isValidBirthDate(birthDate)) {
    return res.status(400).json({ error: 'Ngày sinh không hợp lệ.' });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await createUser({ username, email, passwordHash, birthDate });
    const token = signAccessToken(user);
    res.status(201).json({ token, user: publicUser(user) });
  } catch (error) {
    if (error.code === '23505') return res.status(409).json({ error: 'Email này đã được đăng ký.' });
    next(error);
  }
}

export async function login(req, res, next) {
  const body = req.body || {};
  const email = normalizedEmail(body.email);
  const password = typeof body.password === 'string' ? body.password : '';
  if (!email || !password) {
    return res.status(400).json({ error: 'Vui lòng nhập email và mật khẩu.' });
  }

  try {
    const user = await findUserByEmail(email);
    if (!user || !await bcrypt.compare(password, user.password_hash)) {
      return res.status(401).json({ error: 'Email hoặc mật khẩu không chính xác.' });
    }
    if (!user.is_active) {
      return res.status(403).json({ error: 'Tài khoản hiện đã bị khóa. Vui lòng liên hệ quản trị viên.' });
    }
    res.json({ token: signAccessToken(user), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function getCurrentUser(req, res, next) {
  try {
    const user = await findPublicUserById(req.user.id);
    if (!user || !user.is_active) return res.status(401).json({ error: 'Tài khoản không còn hoạt động.' });
    res.json({ user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}
