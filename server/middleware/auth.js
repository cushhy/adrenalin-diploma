import jwt from 'jsonwebtoken';

// Пропускает дальше, только если в запросе есть правильный токен
export function checkAuth(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.replace('Bearer ', '');

    if (!token) return res.status(401).json({ error: 'Нужно войти' });

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET); // { id, role }
        next();
    } catch {
        res.status(401).json({ error: 'Сессия истекла, войдите заново' });
    }
}

// Пропускает дальше, только если пользователь админ
export function checkAdmin(req, res, next) {
    if (req.user?.role !== 'admin') {
        return res.status(403).json({ error: 'Только для администратора' });
    }
    next();
}