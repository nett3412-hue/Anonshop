
import prisma from '../../lib/prisma';
import { sendAdminNotification } from '../../lib/mailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { userId, type, message } = req.body;
  if (!message) return res.status(400).json({ error: 'Mensaje vacío' });
  const fb = await prisma.feedback.create({ data: { userId: userId || null, type: type || 'otro', message } });
  await sendAdminNotification('Nueva retroalimentación', `Tipo: ${type}\nMensaje: ${message}`);
  res.status(201).json({ ok: true, fb });
}
