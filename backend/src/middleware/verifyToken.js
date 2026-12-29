import { findPublicUserById } from '../models/authModel.js';
import { verifyAccessToken } from '../utils/jwt.js';

export async function verifyToken(req, res, next) {
  const authorization = req.get('authorization') || '';
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  if (!match) return res.status(401).json({ error: 'Vui lòng đăng nhập để tiếp tục.' });

  try {
    const claims = verifyAccessToken(match[1]);
    if (typeof claims.sub !== 'string') {
      return res.status(401).json({ error: 'JWT không chứa mã người dùng hợp lệ.' });
    }

    const user = await findPublicUserById(claims.sub);
    if (!user || !user.is_active) {
      return res.status(401).json({ error: 'Tài khoản không tồn tại hoặc đã bị khóa.' });
    }
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError' || error.name === 'NotBeforeError') {
      return res.status(401).json({ error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' });
    }
    next(error);
  }
}

export function requireStaff(req, res, next) {
  if (req.user.role !== 'staff' && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Tài khoản không có quyền truy cập trang quản trị.' });
  }
  next();
}

export function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Chỉ quản trị viên mới được thực hiện thao tác này.' });
  }
  next();
}
