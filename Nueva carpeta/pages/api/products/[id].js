
import prisma from '../../../lib/prisma';
import { requireAdmin } from '../../../lib/auth';

export default async function handler(req, res) {
  const { id } = req.query;
  if (req.method === 'PUT') {
    const admin = await requireAdmin(req, res); if (!admin) return;
    const data = req.body;
    const updated = await prisma.product.update({ where: { id: Number(id) }, data });
    return res.json(updated);
  }
  if (req.method === 'DELETE') {
    const admin = await requireAdmin(req, res); if (!admin) return;
    await prisma.product.delete({ where: { id: Number(id) } });
    return res.json({ ok: true });
  }
  if (req.method === 'GET') {
    const product = await prisma.product.findUnique({ where: { id: Number(id) } });
    return res.json(product);
  }
  res.status(405).end();
}
