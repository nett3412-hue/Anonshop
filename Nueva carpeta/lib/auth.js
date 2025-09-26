
import jwt from 'jsonwebtoken';
import prisma from './prisma';

export async function requireAdmin(req, res) {
  try {
    const auth = req.headers.authorization;
    if (!auth) { res.status(401).json({ error: 'No autorizado' }); return null; }
    const token = auth.split(' ')[1];
    const payload = jwt.verify(token, process.env.ADMIN_JWT_SECRET);
    const admin = await prisma.admin.findUnique({ where: { id: payload.adminId } });
    if (!admin) { res.status(401).json({ error: 'No autorizado' }); return null; }
    return admin;
  } catch (e) {
    console.error('[auth] ', e);
    res.status(401).json({ error: 'No autorizado' });
    return null;
  }
}
