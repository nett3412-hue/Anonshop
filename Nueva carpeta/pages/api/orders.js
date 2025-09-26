
import prisma from '../../lib/prisma';
import { sendAdminNotification } from '../../lib/mailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { userId, items, total } = req.body;
  if (!items || items.length === 0) return res.status(400).json({ error: 'Pedido vacío' });
  try {
    const result = await prisma.$transaction(async (tx) => {
      for (const it of items) {
        const prod = await tx.product.findUnique({ where: { id: Number(it.productId) } });
        if (!prod) throw new Error(`Producto ${it.productId} no existe`);
        if (prod.quantity < it.qty) throw new Error(`Stock insuficiente para ${prod.title}`);
        await tx.product.update({ where: { id: prod.id }, data: { quantity: prod.quantity - it.qty } });
      }
      const order = await tx.order.create({ data: { userId: userId || null, total: Number(total), items: JSON.stringify(items) } });
      return order;
    });
    await sendAdminNotification('Nuevo pedido', `Pedido ID: ${result.id}\nTotal: ${result.total}`);
    res.status(201).json({ ok: true, order: result });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
