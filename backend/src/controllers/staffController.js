import { listUsers, setUserActive } from '../models/staffModel.js';

export async function getUsers(req, res, next) {
  const page = Number.parseInt(req.query.page, 10) || 1;
  const perPage = Math.min(Math.max(Number.parseInt(req.query.perPage, 10) || 20, 1), 100);
  const query = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 120) : '';
  if (page < 1) return res.status(400).json({ error: 'Số trang phải lớn hơn 0.' });

  try {
    res.json(await listUsers({ page, perPage, query }));
  } catch (error) {
    next(error);
  }
}

export async function updateUserStatus(req, res, next) {
  const { banned } = req.body || {};
  if (typeof banned !== 'boolean') {
    return res.status(400).json({ error: 'Trạng thái banned phải là true hoặc false.' });
  }
  if (req.params.id === req.user.id) {
    return res.status(400).json({ error: 'Bạn không thể tự khóa tài khoản của mình.' });
  }

  try {
    const user = await setUserActive(req.params.id, !banned);
    if (!user) return res.status(404).json({ error: 'Không tìm thấy người dùng hoặc không được phép thay đổi tài khoản admin.' });
    res.json({ user });
  } catch (error) {
    next(error);
  }
}
