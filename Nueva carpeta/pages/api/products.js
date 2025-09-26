
import prisma from '../../lib/prisma';
import { requireAdmin } from '../../lib/auth';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } });
    return res.json(products);
  }
  if (req.method === 'POST') {
    const admin = await requireAdmin(req, res);
    if (!admin) return;
    const { title, description, price, quantity, colors, sizes, imageUrl } = req.body;
    const p = await prisma.product.create({ data: { title, description, price: Number(price), quantity: Number(quantity) || 0, colors: colors || null, sizes: sizes || null, imageUrl: imageUrl || null } });
    return res.status(201).json(p);
  }
  res.status(405).end();
}
